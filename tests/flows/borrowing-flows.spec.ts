import { RULES } from '../../src/config/env';
import { expect, test } from '../../src/fixtures';
import { DAY, utcDay } from '../../src/support/dates';

test.describe('Borrowing flows', () => {
  test('FLOW-14 on-time return: no fine, stock restored, loan moves to Returned, the book can be borrowed again', async ({ app, arrange, session }) => {
    const member = await arrange.member();
    const book = await arrange.book({ copiesTotal: 2 });
    await arrange.loan(member, book);
    await session.signInAs(member);
    await app.loans.open();

    // the loan period is 14 days
    const open = app.loans.getLoan(book.title);
    const dueIn = (utcDay((await open.getDueDate())!).getTime() - utcDay((await open.getBorrowedDate())!).getTime()) / DAY;
    expect(dueIn).toBe(RULES.loanDays);

    const returned = await app.loans.giveBack(book.title);
    expect(returned.type).toBe('success');
    expect(returned.text).not.toContain('Fine');
    const loan = app.loans.getLoan(book.title);
    expect((await loan.getStatus()).label).toBe('Returned');
    expect(await loan.canReturn()).toBe(false);
    expect(await loan.canRenew()).toBe(false);
    expect(await loan.getReturnedDate()).not.toBeNull();

    await app.loans.filterBy('active');
    expect(await app.loans.hasEmptyMessage()).toBe(true);
    await app.loans.filterBy('returned');
    expect(await app.loans.getLoanTitles()).toEqual([book.title]);

    await app.topBar.open('Books');
    await app.books.waitUntilLoaded();
    await app.books.search(book.title);
    expect(await app.books.getBookCard(book.title).getAvailability()).toEqual({ available: 2, total: 2 });
    expect((await app.books.borrow(book.title)).type).toBe('success');

    await app.topBar.open('Profile');
    await app.profile.waitUntilLoaded();
    expect(await app.profile.getStats()).toEqual({ totalLoans: 2, activeLoans: 1, finesPaid: 0 });
  });

  test('FLOW-15 loan history paging: six loans at a time, newest first, tabs keep their own paging', async ({ app, arrange, session }) => {
    const member = await arrange.member();
    const titles: string[] = [];
    for (let i = 0; i < 7; i += 1) {
      const book = await arrange.book({ copiesTotal: 2 });
      await arrange.returnedLoan(member, book);
      titles.push(book.title);
    }
    await session.signInAs(member);
    await app.loans.open();

    expect(await app.loans.pagination.getInfo()).toEqual({ page: 1, totalPages: 2, total: 7 });
    expect(await app.loans.pagination.isPreviousDisabled()).toBe(true);
    expect(await app.loans.getLoanTitles()).toEqual(titles.slice(1).reverse());

    await app.loans.pagination.next();
    expect(await app.loans.getLoanTitles()).toEqual([titles[0]]);
    expect(await app.loans.pagination.isNextDisabled()).toBe(true);
    await app.loans.pagination.previous();
    expect((await app.loans.getLoanTitles()).length).toBe(RULES.loansPageSize);

    await app.loans.filterBy('active');
    expect(await app.loans.hasEmptyMessage()).toBe(true);
    await app.loans.filterBy('returned');
    expect(await app.loans.pagination.getInfo()).toEqual({ page: 1, totalPages: 2, total: 7 });
  });
});
