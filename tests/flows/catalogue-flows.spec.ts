import { OUT_OF_STOCK_BOOK_TITLE } from '../../src/config/env';
import { expect, test } from '../../src/fixtures';
import { newBookData, uid } from '../../src/support/data';

test.describe('Catalogue flows', () => {
  test('FLOW-08 search: title, author, ISBN, case, spaces and special characters find the right book', async ({ app, arrange, session }) => {
    const { token, books } = await arrange.catalogue(3);
    const member = await arrange.member();
    await session.signInAs(member);
    await app.books.open();

    // by the shared word: all three, in title order
    await app.books.search(token);
    expect(await app.books.getBookTitles()).toEqual(books.map((b) => b.title));
    // case-insensitive and surrounding spaces ignored
    await app.books.search(`  ${token.toUpperCase()}  `);
    expect(await app.books.getBookTitles()).toEqual(books.map((b) => b.title));
    // by author, by full ISBN and by part of an ISBN
    await app.books.search(`${token} Author 02`);
    expect(await app.books.getBookTitles()).toEqual([books[1].title]);
    await app.books.search(books[2].isbn);
    expect(await app.books.getBookTitles()).toEqual([books[2].title]);
    await app.books.search(books[0].isbn.slice(3, 10));
    expect(await app.books.getBookTitles()).toContain(books[0].title);

    // nothing matches: friendly empty state; apostrophes and markup are plain text
    await app.books.search(`${token}-nothing`);
    expect(await app.books.hasNoResultsMessage()).toBe(true);
    await app.books.search("O'Brien's");
    expect(await app.books.getErrorMessage()).toBeNull();
    await app.books.search('<b>bold</b>');
    expect(await app.books.getErrorMessage()).toBeNull();

    // clearing the search brings the catalogue back
    await app.books.search('');
    expect(await app.books.hasNoResultsMessage()).toBe(false);
    expect(await app.books.getBookCount()).toBeGreaterThan(0);
  });

  test('FLOW-09 sorting: title, author, year and newest, ascending and descending', async ({ app, arrange, session }) => {
    const token = uid('Srt');
    const alpha = await arrange.book(newBookData({ title: `${token} Alpha`, author: `${token} Cara`, year: 2001 }));
    const bravo = await arrange.book(newBookData({ title: `${token} Bravo`, author: `${token} Bert`, year: 2020 }));
    const charlie = await arrange.book(newBookData({ title: `${token} Charlie`, author: `${token} Abe`, year: 2010 }));
    await session.signInAs(await arrange.member());
    await app.books.open();
    await app.books.search(token);

    expect(await app.books.getSelectedSort()).toBe('title');
    expect(await app.books.getBookTitles()).toEqual([alpha.title, bravo.title, charlie.title]);
    await app.books.setOrder('desc');
    expect(await app.books.getBookTitles()).toEqual([charlie.title, bravo.title, alpha.title]);

    await app.books.setOrder('asc');
    await app.books.sortBy('author');
    expect(await app.books.getBookTitles()).toEqual([charlie.title, bravo.title, alpha.title]);

    await app.books.sortBy('year');
    expect(await app.books.getBookTitles()).toEqual([alpha.title, charlie.title, bravo.title]);
    await app.books.setOrder('desc');
    expect(await app.books.getBookTitles()).toEqual([bravo.title, charlie.title, alpha.title]);

    await app.books.sortBy('newest');
    expect(await app.books.getBookTitles()).toEqual([charlie.title, bravo.title, alpha.title]);
  });

  test('FLOW-10 filters: category and "available only" combine, and a borrowed-out book leaves the available list', async ({ app, arrange, session }) => {
    const token = uid('Fil');
    const category = `${token} Cat`;
    const last = await arrange.book(newBookData({ title: `${token} A last copy`, category, copiesTotal: 1 }));
    const more = await arrange.book(newBookData({ title: `${token} B plenty`, category, copiesTotal: 2 }));
    const other = await arrange.book(newBookData({ title: `${token} C other`, category: `${token} Other`, copiesTotal: 2 }));
    await session.signInAs(await arrange.member());
    await app.books.open();

    expect(await app.books.getCategoryOptions()).toEqual(expect.arrayContaining([category, `${token} Other`]));
    await app.books.filterByCategory(category);
    expect(await app.books.getBookTitles()).toEqual([last.title, more.title]);
    await app.books.setAvailableOnly(true);
    expect(await app.books.getBookTitles()).toEqual([last.title, more.title]);

    // take the last copy: it shows 0 of 1 and disappears when the available filter is reapplied
    expect((await app.books.borrow(last.title)).type).toBe('success');
    expect(await app.books.getBookTitles()).toEqual([more.title]);
    await app.books.setAvailableOnly(false);
    expect(await app.books.getBookCard(last.title).getAvailability()).toEqual({ available: 0, total: 1 });

    // all categories + keyword: the other category is back
    await app.books.filterByCategory(null);
    await app.books.search(token);
    expect(await app.books.getBookTitles()).toEqual([last.title, more.title, other.title]);
  });

  test('FLOW-11 what each role sees: book cards, out-of-stock book, administrator controls, navigation and theme', async ({ app, arrange, seedAdmin, session, ui }) => {
    const book = await arrange.book({ copiesTotal: 2 });
    const member = await arrange.member();
    await session.signInAs(member);
    await app.books.open();

    // member: complete card, no admin controls, three menu entries
    await app.books.search(book.title);
    const card = app.books.getBookCard(book.title);
    expect(await card.getAuthor()).toBe(book.author);
    expect(await card.getCategory()).toBe(book.category);
    expect(await card.getYear()).toBe(book.year);
    expect(await card.getIsbn()).toContain(book.isbn);
    expect(await card.getAvailability()).toEqual({ available: 2, total: 2 });
    expect(await card.hasAdminActions()).toBe(false);
    expect(await app.books.isAddBookVisible()).toBe(false);
    expect(await app.topBar.getNavLabels()).toEqual(['Books', 'My Loans', 'Profile']);

    // the seeded out-of-stock book cannot be borrowed
    await app.books.search(OUT_OF_STOCK_BOOK_TITLE);
    const empty = app.books.getBookCard(OUT_OF_STOCK_BOOK_TITLE);
    expect(await empty.getAvailability()).toEqual({ available: 0, total: 0 });
    expect(await empty.isBorrowEnabled()).toBe(false);

    // theme can be toggled
    const theme = await app.topBar.getTheme();
    await app.topBar.toggleTheme();
    expect(await app.topBar.getTheme()).not.toBe(theme);

    // administrator: edit/delete on cards, Add book, extra menu entry
    await ui.switchTo({ ...seedAdmin });
    await app.books.search(book.title);
    expect(await app.books.getBookCard(book.title).hasAdminActions()).toBe(true);
    expect(await app.books.isAddBookVisible()).toBe(true);
    expect(await app.topBar.getNavLabels()).toEqual(['Books', 'My Loans', 'Profile', 'Admin']);
  });
});
