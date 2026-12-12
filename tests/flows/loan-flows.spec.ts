import { SEED_ADMIN } from '../../src/config/env';
import { expect, test } from '../../src/fixtures';
import { DAY, expectedFine, toDateInputValue } from '../../src/support/dates';

test.describe('Loan flows', () => {
  test('FLOW-04 loan history: filters follow a loan from overdue to returned and the profile agrees', async ({ app, arrange, session }) => {
    const member = await arrange.member();
    const returned = await arrange.book({ copiesTotal: 2 });
    const active = await arrange.book({ copiesTotal: 2 });
    const overdue = await arrange.book({ copiesTotal: 2 });
    // the overdue loan is created last: an overdue loan blocks further borrowing
    await arrange.returnedLoan(member, returned);
    await arrange.loan(member, active);
    await arrange.overdueLoan(member, overdue);
    await session.signInAs(member);
    await app.loans.open();

    expect((await app.loans.getLoanTitles()).sort()).toEqual([active.title, overdue.title, returned.title].sort());
    await app.loans.filterBy('active');
    expect(await app.loans.getLoanTitles()).toEqual([active.title]);
    await app.loans.filterBy('overdue');
    expect(await app.loans.getLoanTitles()).toEqual([overdue.title]);

    // returning the overdue loan moves it from Overdue to Returned and charges the fine
    const toast = await app.loans.giveBack(overdue.title);
    expect(toast.text).toContain(`Fine charged: $${expectedFine(3 * DAY + 12 * 3600 * 1000).toFixed(2)}`);
    await app.loans.filterBy('overdue');
    expect(await app.loans.hasEmptyMessage()).toBe(true);
    await app.loans.filterBy('returned');
    expect((await app.loans.getLoanTitles()).sort()).toEqual([overdue.title, returned.title].sort());

    await app.topBar.open('Profile');
    await app.profile.waitUntilLoaded();
    expect(await app.profile.getStats()).toEqual({ totalLoans: 3, activeLoans: 1, finesPaid: 2 });
  });
  test('FLOW-05 admin oversight: find a member\'s loan, move its due date, return it on their behalf', async ({ app, arrange, ui }) => {
    const member = await arrange.member();
    const book = await arrange.book({ copiesTotal: 2 });
    const newDue = toDateInputValue(new Date(Date.now() + 30 * DAY));

    await ui.signIn(member);
    await app.books.search(book.title);
    expect((await app.books.borrow(book.title)).type).toBe('success');

    // the admin finds the loan by the member's e-mail and moves the due date forward
    await ui.switchTo(SEED_ADMIN);
    await app.adminLoans.open();
    await app.adminLoans.search(member.email);
    expect(await app.adminLoans.getBookTitles()).toEqual([book.title]);
    const dialog = await app.adminLoans.getLoan(book.title).openDueDateDialog();
    await dialog.setDate(newDue);
    expect((await dialog.save())?.text).toBe('Due date updated');
    await dialog.waitUntilClosed();
    await app.adminLoans.search(member.email);
    expect(await app.adminLoans.getLoan(book.title).getDueDate()).toEqual(new Date(newDue));
    expect((await app.adminLoans.getLoan(book.title).getStatus()).label).toBe('Borrowed');

    // the member sees the new due date; the admin returns the book for them
    await ui.switchTo(member);
    await app.topBar.open('My Loans');
    await app.loans.waitUntilLoaded();
    expect(await app.loans.getLoan(book.title).getDueDate()).toEqual(new Date(newDue));
    await ui.switchTo(SEED_ADMIN);
    await app.adminLoans.open();
    await app.adminLoans.search(member.email);
    expect((await app.adminLoans.getLoan(book.title).giveBack()).text).toBe('Book returned');

    await ui.switchTo(member);
    await app.topBar.open('My Loans');
    await app.loans.waitUntilLoaded();
    expect((await app.loans.getLoan(book.title).getStatus()).label).toBe('Returned');
    await app.topBar.open('Books');
    await app.books.waitUntilLoaded();
    await app.books.search(book.title);
    expect(await app.books.getBookCard(book.title).getAvailability()).toEqual({ available: 2, total: 2 });
  });
});
