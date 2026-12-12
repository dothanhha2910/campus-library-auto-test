import { expect, test } from '../../src/fixtures';
import { newUserData } from '../../src/support/data';

test.describe('Member journeys', () => {
  test('FLOW-01 new member: register, find a book, borrow it, see the loan, check the profile, sign out and in', async ({ app, arrange, ui }) => {
    const user = newUserData();
    const book = await arrange.book({ copiesTotal: 2 });

    // register -> automatically signed in on the catalogue
    await app.register.open();
    const welcome = await app.register.register(user);
    await app.books.waitUntilLoaded();
    expect(welcome).toEqual({ type: 'success', text: 'Account created. Welcome!' });
    expect(await app.topBar.getUserName()).toBe(user.name);

    // find the book and borrow it
    await app.books.search(book.title);
    expect(await app.books.getBookTitles()).toEqual([book.title]);
    const borrowed = await app.books.borrow(book.title);
    expect(borrowed.type).toBe('success');
    expect(await app.books.getBookCard(book.title).getAvailability()).toEqual({ available: 1, total: 2 });

    // the loan shows up under My Loans
    await app.topBar.open('My Loans');
    await app.loans.waitUntilLoaded();
    expect((await app.loans.getLoan(book.title).getStatus()).label).toBe('Borrowed');

    // the profile statistics agree
    await app.topBar.open('Profile');
    await app.profile.waitUntilLoaded();
    expect(await app.profile.getStats()).toEqual({ totalLoans: 1, activeLoans: 1, finesPaid: 0 });

    // sign out and sign back in: the loan is still there
    await ui.switchTo(user);
    expect(await app.topBar.getUserName()).toBe(user.name);
    await app.topBar.open('My Loans');
    await app.loans.waitUntilLoaded();
    expect(await app.loans.getLoanTitles()).toEqual([book.title]);
  });

  test('FLOW-02 last copy: borrow it, a second member waits, the first returns it, the second borrows it', async ({ app, arrange, session, ui }) => {
    const first = await arrange.member();
    const second = await arrange.member();
    const book = await arrange.book({ copiesTotal: 1 });
    await session.signInAs(first);
    await app.books.open();
    await app.books.search(book.title);

    await app.books.borrow(book.title);
    expect(await app.books.getBookCard(book.title).getAvailability()).toEqual({ available: 0, total: 1 });
    expect(await app.books.getBookCard(book.title).isBorrowEnabled()).toBe(false);

    // the second member sees the book as unavailable
    await ui.switchTo(second);
    await app.books.search(book.title);
    expect(await app.books.getBookCard(book.title).isBorrowEnabled()).toBe(false);

    // the first member returns it
    await ui.switchTo(first);
    await app.topBar.open('My Loans');
    await app.loans.waitUntilLoaded();
    const returned = await app.loans.giveBack(book.title);
    expect(returned).toEqual({ type: 'success', text: 'Book returned' });

    // now the second member can borrow it
    await ui.switchTo(second);
    await app.books.search(book.title);
    expect(await app.books.getBookCard(book.title).getAvailability()).toEqual({ available: 1, total: 1 });
    const borrowed = await app.books.borrow(book.title);
    expect(borrowed.type).toBe('success');
    expect(await app.books.getBookCard(book.title).getAvailability()).toEqual({ available: 0, total: 1 });
  });

});
