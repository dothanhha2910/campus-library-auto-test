import { SEED_ADMIN } from '../../src/config/env';
import { expect, test } from '../../src/fixtures';
import { DAY, expectedFine } from '../../src/support/dates';
import { uid } from '../../src/support/data';

test.describe('Administrator flows', () => {
  test('FLOW-16 all loans: search by member and book, filter by status', async ({ app, arrange, seedAdmin, session }) => {
    const [alice, bob] = [await arrange.member(), await arrange.member()];
    const [bookA, bookB, bookC] = [await arrange.book({ copiesTotal: 3 }), await arrange.book({ copiesTotal: 3 }), await arrange.book({ copiesTotal: 3 })];
    await arrange.loan(alice, bookA);
    await arrange.returnedLoan(alice, bookC);
    await arrange.overdueLoan(bob, bookB);
    await session.signInAs(seedAdmin);
    await app.adminLoans.open();

    await app.adminLoans.search(alice.email);
    expect((await app.adminLoans.getBookTitles()).sort()).toEqual([bookA.title, bookC.title].sort());
    await app.adminLoans.filterByStatus('active');
    expect(await app.adminLoans.getBookTitles()).toEqual([bookA.title]);
    await app.adminLoans.filterByStatus('returned');
    expect(await app.adminLoans.getBookTitles()).toEqual([bookC.title]);
    await app.adminLoans.filterByStatus('overdue');
    expect(await app.adminLoans.hasNoLoansMessage()).toBe(true);

    await app.adminLoans.search(bob.email);
    expect(await app.adminLoans.getBookTitles()).toEqual([bookB.title]);
    const row = app.adminLoans.getLoan(bookB.title, bob.email);
    expect(await row.getMemberName()).toBe(bob.name);
    expect((await row.getStatus()).label).toBe('Overdue');
    expect(await row.getFine()).toBe(expectedFine(3 * DAY + 12 * 3600 * 1000));
    expect(await row.canReturn()).toBe(true);

    // by book title, with every status
    await app.adminLoans.filterByStatus('all');
    await app.adminLoans.search(bookA.title);
    expect(await app.adminLoans.getBookTitles()).toEqual([bookA.title]);
  });

  test('FLOW-17 user list: search, status and role filters, paging', async ({ app, arrange, seedAdmin, session }) => {
    const token = uid('Usr');
    const members = [];
    for (let i = 1; i <= 10; i += 1) members.push(await arrange.member({ name: `${token} Person ${String(i).padStart(2, '0')}` }));
    await arrange.deactivate(members[3]);
    await session.signInAs(seedAdmin);
    await app.adminUsers.open();

    // 10 matches, 8 per page
    await app.adminUsers.search(token);
    expect(await app.adminUsers.pagination.getInfo()).toEqual({ page: 1, totalPages: 2, total: 10 });
    expect((await app.adminUsers.getUserEmails()).length).toBe(8);
    await app.adminUsers.pagination.next();
    expect((await app.adminUsers.getUserEmails()).length).toBe(2);

    // by e-mail, by name and with no match
    await app.adminUsers.search(members[5].email);
    expect(await app.adminUsers.getUserEmails()).toEqual([members[5].email]);
    const row = app.adminUsers.getUser(members[5].email);
    expect(await row.getDisplayName()).toBe(members[5].name);
    expect(await row.getRole()).toBe('member');
    expect(await row.getStatus()).toBe('Active');
    await app.adminUsers.search(`${token}-nobody`);
    expect(await app.adminUsers.hasNoUsersMessage()).toBe(true);

    // status filter with a search term
    await app.adminUsers.search(token);
    await app.adminUsers.filterByStatus('deactivated');
    expect(await app.adminUsers.getUserEmails()).toEqual([members[3].email]);
    expect(await app.adminUsers.getUser(members[3].email).getStatus()).toBe('Deactivated');
    await app.adminUsers.filterByStatus('active');
    expect((await app.adminUsers.getUserEmails()).length).toBe(8);

    // role filter on its own: administrators only
    await app.adminUsers.search('');
    await app.adminUsers.filterByStatus('any');
    await app.adminUsers.filterByRole('admin');
    const admins = await app.adminUsers.getUserEmails();
    expect(admins).toContain(SEED_ADMIN.email);
    expect(admins).not.toContain(members[0].email);
    expect(await app.adminUsers.getUser(SEED_ADMIN.email).isCurrentUser()).toBe(true);
    expect(await app.adminUsers.getUser(SEED_ADMIN.email).isRoleSelectDisabled()).toBe(true);
  });

  test('FLOW-18 account control: deactivate blocks sign-in, reactivate restores it; promote gives the Admin area, demote removes it', async ({ app, arrange, ui }) => {
    const member = await arrange.member();
    arrange.demoteAfterTest(member);
    await ui.signIn(SEED_ADMIN);
    await app.adminUsers.open();
    await app.adminUsers.search(member.email);
    const row = app.adminUsers.getUser(member.email);

    // deactivate: the member cannot sign in
    expect(await row.getToggleLabel()).toBe('Deactivate');
    expect((await row.toggleActive()).type).toBe('success');
    expect(await app.adminUsers.getUser(member.email).getStatus()).toBe('Deactivated');
    await app.topBar.logout();
    await app.login.waitUntilDisplayed();
    await app.login.signIn(member);
    expect(await app.login.getFormError()).toContain('deactivated');
    expect(await app.topBar.isVisible()).toBe(false);

    // reactivate: sign-in works again
    await app.login.signIn(SEED_ADMIN);
    await app.books.waitUntilLoaded();
    await app.adminUsers.open();
    await app.adminUsers.search(member.email);
    expect(await app.adminUsers.getUser(member.email).getToggleLabel()).toBe('Activate');
    expect((await app.adminUsers.getUser(member.email).toggleActive()).type).toBe('success');
    await ui.switchTo(member);
    expect(await app.topBar.getUserName()).toBe(member.name);
    expect(await app.topBar.hasNavLink('Admin')).toBe(false);

    // promote: the Admin area appears
    await ui.switchTo(SEED_ADMIN);
    await app.adminUsers.open();
    await app.adminUsers.search(member.email);
    expect((await app.adminUsers.getUser(member.email).changeRole('admin')).type).toBe('success');
    await ui.switchTo(member);
    expect(await app.topBar.hasNavLink('Admin')).toBe(true);
    expect(await app.topBar.getUserRole()).toBe('admin');

    // demote: it disappears again
    await ui.switchTo(SEED_ADMIN);
    await app.adminUsers.open();
    await app.adminUsers.search(member.email);
    expect((await app.adminUsers.getUser(member.email).changeRole('member')).type).toBe('success');
    await ui.switchTo(member);
    expect(await app.topBar.hasNavLink('Admin')).toBe(false);
  });

  test('FLOW-19 dashboard follows the library: new book, loans, a returned late loan, most borrowed list', async ({ app, arrange, seedAdmin, session }) => {
    await session.signInAs(seedAdmin);
    await app.adminDashboard.open();
    const before = await app.adminDashboard.getStats();

    const book = await arrange.book({ copiesTotal: 6 });
    const borrowers = [await arrange.member(), await arrange.member(), await arrange.member(), await arrange.member()];
    const late = 3 * DAY + 12 * 3600 * 1000;
    const lateLoan = await arrange.overdueLoan(borrowers[0], book, late);
    for (const member of borrowers.slice(1)) await arrange.loan(member, book);
    await arrange.giveBack(borrowers[0], lateLoan);

    await app.adminDashboard.refresh();
    const after = await app.adminDashboard.getStats();
    expect(after.books).toBe(before.books + 1);
    expect(after.users).toBe(before.users + 4);
    expect(after.activeLoans).toBe(before.activeLoans + 3);
    expect(after.copiesOnShelf).toBe(before.copiesOnShelf + 6 - 3);
    expect(after.finesCollected).toBeCloseTo(before.finesCollected + expectedFine(late), 2);
    const top = await app.adminDashboard.getTopBooks();
    expect(top.length).toBeLessThanOrEqual(5);
    expect(top).toContainEqual({ title: book.title, loans: 4 });
    expect(top[0].loans).toBeGreaterThanOrEqual(top[top.length - 1].loans);
  });
});
