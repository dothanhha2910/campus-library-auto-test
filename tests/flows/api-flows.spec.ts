import { expect, test } from '../../src/fixtures';
import { newBookData, newUserData } from '../../src/support/data';

test.describe('REST contract flows', () => {
  test('FLOW-24 REST contract: protected endpoints refuse missing or forged tokens, members cannot use administrator endpoints, requests and loan rules are validated', async ({ backend, arrange, seedAdmin }) => {
    const member = await arrange.member();
    const book = await arrange.book();
    const loan = await arrange.loan(member, book);

    // no token and a tampered token -> 401 everywhere
    for (const token of [undefined, `${member.token}x`, 'not-a-token']) {
      const calls = [
        backend.auth.me(token),
        backend.books.list(token),
        backend.books.categories(token),
        backend.books.get(token, book.id),
        backend.loans.mine(token),
        backend.loans.borrow(token, book.id),
        backend.profile.get(token),
        backend.admin.stats(token),
        backend.admin.users(token),
        backend.books.create(token, newBookData()),
      ];
      for (const response of await Promise.all(calls)) expect(response.status, String(token)).toBe(401);
    }

    // a member is signed in but not an administrator -> 403
    const forbidden = [
      backend.admin.stats(member.token),
      backend.admin.users(member.token),
      backend.admin.setRole(member.token, member.id, 'admin'),
      backend.admin.setActive(member.token, member.id, false),
      backend.admin.unlock(member.token, member.id),
      backend.loans.all(member.token),
      backend.loans.setDueDate(member.token, loan.id, '2030-01-01'),
      backend.books.create(member.token, newBookData()),
      backend.books.update(member.token, book.id, newBookData()),
      backend.books.remove(member.token, book.id),
    ];
    for (const response of await Promise.all(forbidden)) expect(response.status).toBe(403);

    // the administrator token works on the same endpoints
    expect((await backend.admin.stats(seedAdmin.token)).status).toBe(200);
    expect((await backend.loans.all(seedAdmin.token)).status).toBe(200);
    expect((await backend.auth.me(member.token)).body.user.email).toBe(member.email);

    // registration and sign-in requests
    const user = newUserData();
    expect((await backend.auth.register({})).status).toBe(400);
    expect((await backend.auth.register({ name: 123, email: true, password: [] })).status).toBe(400);
    expect((await backend.auth.register(user)).status).toBe(201);
    expect((await backend.auth.register({ ...user, email: user.email.toUpperCase() })).status).toBe(409);
    expect((await backend.auth.login({ email: user.email })).status).toBe(400);
    expect((await backend.auth.login({ email: `${user.email}' OR '1'='1`, password: "' OR '1'='1" })).status).toBe(401);
    expect((await backend.auth.login({ email: `  ${user.email.toUpperCase()}  `, password: user.password })).status).toBe(200);

    // paging and filter parameters, unknown and malformed ids
    for (const query of [{ pageSize: 51 }, { pageSize: 0 }, { page: 0 }, { sort: 'colour' }, { order: 'sideways' }, { available: 'maybe' }]) {
      expect((await backend.books.list(member.token, query)).status, JSON.stringify(query)).toBe(400);
    }
    expect((await backend.books.list(member.token, { page: 9999 })).body.items).toEqual([]);
    expect((await backend.books.get(member.token, 999999999)).status).toBe(404);
    expect((await backend.books.get(member.token, 'abc')).status).toBe(400);
    expect((await backend.loans.borrow(member.token, 999999999)).status).toBe(404);
    expect((await backend.loans.borrow(member.token, 'abc')).status).toBe(400);
    expect((await backend.loans.mine(member.token, { status: 'sleeping' })).status).toBe(400);
    expect((await backend.admin.users(seedAdmin.token, { role: 'wizard' })).status).toBe(400);
    expect((await backend.books.remove(seedAdmin.token, 999999999)).status).toBe(404);

    // loan rules: duplicate borrow, exhausted stock, ownership, one renewal, returned loans
    const other = await arrange.member();
    const scarce = await arrange.book({ copiesTotal: 1 });
    const own = await arrange.loan(other, scarce);
    expect((await backend.loans.borrow(other.token, scarce.id)).status).toBe(409);
    expect((await backend.loans.borrow(member.token, scarce.id)).status).toBe(409);
    expect((await backend.loans.renew(member.token, own.id)).status).toBe(403);
    expect((await backend.loans.renew(other.token, own.id)).status).toBe(200);
    expect((await backend.loans.renew(other.token, own.id)).status).toBe(409);
    expect((await backend.loans.setDueDate(seedAdmin.token, own.id, 'not a date')).status).toBe(400);
    expect((await backend.loans.giveBack(other.token, own.id)).status).toBe(200);
    expect((await backend.books.get(other.token, scarce.id)).body.book.copiesAvailable).toBe(1);
    expect((await backend.loans.renew(other.token, own.id)).status).toBe(409);
    expect((await backend.loans.setDueDate(seedAdmin.token, own.id, '2030-01-01')).status).toBe(409);
    expect((await backend.loans.borrow(member.token, scarce.id)).status).toBe(201);
  });
});
