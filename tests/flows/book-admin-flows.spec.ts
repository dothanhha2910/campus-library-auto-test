import { SEED_ADMIN } from '../../src/config/env';
import { expect, test } from '../../src/fixtures';
import { currentYear, isbn10, isbn13, isbnOfLength, newBookData, repeat } from '../../src/support/data';

test.describe('Administrator book management', () => {
  test('FLOW-12 book lifecycle: add with a new category, member sees it, edit, cancel a delete, delete', async ({ app, arrange, seedAdmin, session, ui }) => {
    const member = await arrange.member();
    const data = newBookData({ copiesTotal: 3 });
    await session.signInAs(seedAdmin);
    await app.adminDashboard.open();
    const before = await app.adminDashboard.getStats();

    // add
    await app.books.open();
    const form = await app.books.openAddBookDialog();
    await form.fill(data);
    expect((await form.save())?.type).toBe('success');
    await app.books.search(data.title);
    const card = app.books.getBookCard(data.title);
    expect(await card.getAuthor()).toBe(data.author);
    expect(await card.getAvailability()).toEqual({ available: 3, total: 3 });
    expect(await card.getCategory()).toBe(data.category);

    // the dashboard counts the new book and its copies
    await app.adminDashboard.open();
    const added = await app.adminDashboard.getStats();
    expect(added.books).toBe(before.books + 1);
    expect(added.copiesOnShelf).toBe(before.copiesOnShelf + 3);

    // a member finds it, including the new category in the filter
    await ui.switchTo(member);
    expect(await app.books.getCategoryOptions()).toContain(data.category);
    await app.books.search(data.title);
    expect(await app.books.getBookTitles()).toEqual([data.title]);

    // edit (same ISBN kept): more copies, other year
    await ui.switchTo(SEED_ADMIN);
    await app.books.search(data.title);
    const edit = await app.books.openEditBookDialog(data.title);
    expect(await edit.getValues()).toMatchObject({ title: data.title, isbn: data.isbn });
    await edit.fill({ copiesTotal: 5, year: 1999 });
    expect((await edit.save())?.type).toBe('success');
    expect(await app.books.getBookCard(data.title).getAvailability()).toEqual({ available: 5, total: 5 });
    expect(await app.books.getBookCard(data.title).getYear()).toBe(1999);

    // cancelling the confirmation keeps the book; confirming removes it
    const cancelled = await app.books.openDeleteConfirmation(data.title);
    expect(await cancelled.getMessage()).toContain(data.title);
    await cancelled.cancel();
    expect(await app.books.getBookCard(data.title).exists()).toBe(true);
    const confirm = await app.books.openDeleteConfirmation(data.title);
    expect((await app.books.confirmDelete(confirm)).type).toBe('success');
    await app.books.search(data.title);
    expect(await app.books.hasNoResultsMessage()).toBe(true);
    await app.adminDashboard.open();
    expect((await app.adminDashboard.getStats()).books).toBe(before.books);
  });

  test('FLOW-13 book form validation: every field is checked, then the boundary values are accepted', async ({ app, arrange, seedAdmin, session }) => {
    const existing = await arrange.book();
    const base = () => newBookData();
    await session.signInAs(seedAdmin);
    await app.books.open();
    const form = await app.books.openAddBookDialog();

    // empty form: nothing is saved, every field complains
    expect(await form.save()).toBeNull();
    for (const field of ['title', 'author', 'category', 'isbn', 'year', 'copiesTotal']) {
      expect(await form.getFieldError(field), field).not.toBe('');
    }

    const invalid: [string, Record<string, string | number>][] = [
      ['title', { title: repeat('T', 151) }],
      ['author', { author: repeat('A', 101) }],
      ['category', { category: repeat('C', 51) }],
      ['isbn', { isbn: isbnOfLength(9) }],
      ['isbn', { isbn: '12345abc90' }],
      ['isbn', { isbn: isbnOfLength(14) }],
      ['isbn', { isbn: existing.isbn }],
      ['year', { year: 1899 }],
      ['year', { year: currentYear() + 1 }],
      ['copiesTotal', { copiesTotal: 0 }],
      ['copiesTotal', { copiesTotal: 101 }],
      ['copiesTotal', { copiesTotal: -3 }],
    ];
    for (const [field, override] of invalid) {
      await form.fill({ ...base(), ...override });
      expect(await form.save(), JSON.stringify(override)).toBeNull();
      expect(await form.getFieldError(field), JSON.stringify(override)).not.toBe('');
    }

    // upper/lower boundaries are valid
    const edge = base();
    edge.title = `${edge.title} ${repeat('t', 150)}`.slice(0, 150);
    await form.fill({ ...edge, author: repeat('a', 100), category: repeat('c', 50), isbn: isbn10(), year: 1900, copiesTotal: 100 });
    expect((await form.save())?.type).toBe('success');
    await app.books.search(edge.title.slice(0, 20));
    expect(await app.books.getBookTitles()).toContain(edge.title);

    // and the current year, one copy, a 13-digit ISBN
    const second = await app.books.openAddBookDialog();
    const data = base();
    await second.fill({ ...data, isbn: isbn13(), year: currentYear(), copiesTotal: 1 });
    expect((await second.save())?.type).toBe('success');
  });
});
