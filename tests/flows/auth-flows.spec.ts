import { SEED_ADMIN, SEED_MEMBER } from '../../src/config/env';
import { expect, test } from '../../src/fixtures';
import { emailOfLength, newUserData, repeat } from '../../src/support/data';

test.describe('Authentication flows', () => {
  test('FLOW-20 registration form: field rules and boundaries, then a valid account with the Enter key', async ({ app }) => {
    const valid = newUserData();
    await app.register.open();
    expect(await app.register.isPasswordMasked()).toBe(true);

    expect(await app.register.register({ name: '', email: '', password: '' })).toBeNull();
    for (const field of ['name', 'email', 'password'] as const) expect(await app.register.getFieldError(field), field).not.toBe('');

    const invalid: ['name' | 'email' | 'password', Partial<typeof valid>][] = [
      ['name', { name: 'A' }],
      ['name', { name: repeat('N', 51) }],
      ['name', { name: '     ' }],
      ['email', { email: 'no-at-sign.example.com' }],
      ['email', { email: 'user@nodomain' }],
      ['email', { email: 'user@example.c' }],
      ['email', { email: 'us er@example.com' }],
      ['email', { email: emailOfLength(101) }],
      ['password', { password: repeat('a1', 33) }],
      ['password', { password: 'OnlyLetters' }],
      ['password', { password: '1234567890' }],
    ];
    for (const [field, override] of invalid) {
      expect(await app.register.register({ ...valid, ...override }), JSON.stringify(override)).toBeNull();
      expect(await app.register.getFieldError(field), JSON.stringify(override)).not.toBe('');
    }

    // boundaries: 50-character name, 100-character e-mail, 8-character password with a space and a symbol
    const edge = { name: repeat('N', 50), email: emailOfLength(100), password: 'Pa ss#1w8' };
    expect((await app.register.registerWithEnter(edge))?.type).toBe('success');
    await app.books.waitUntilLoaded();
    expect(await app.topBar.getUserName()).toBe(edge.name);
    expect(await app.topBar.getUserRole()).toBe('member');
    await app.topBar.open('Profile');
    await app.profile.waitUntilLoaded();
    expect(await app.profile.getDisplayedEmail()).toBe(edge.email);
  });

  test('FLOW-21 lockout: the fifth wrong password locks the account, the administrator unlocks it, the counter starts again', async ({ app, arrange, ui }) => {
    const member = await arrange.member();
    await app.login.open();

    // four wrong passwords are still ordinary errors
    for (let i = 0; i < 4; i += 1) {
      await app.login.signIn({ email: member.email, password: 'Wrong-pass-1' });
      expect(await app.login.getFormError()).toBe('Invalid email or password');
    }
    await app.login.signIn({ email: member.email, password: 'Wrong-pass-1' });
    expect(await app.login.getFormError()).toContain('locked');

    // the administrator unlocks the account
    await app.login.signIn(SEED_ADMIN);
    await app.books.waitUntilLoaded();
    await app.adminUsers.open();
    await app.adminUsers.search(member.email);
    expect((await app.adminUsers.getUser(member.email).unlock()).type).toBe('success');

    // the member signs in; a later wrong password is an ordinary error again
    await ui.switchTo(member);
    expect(await app.topBar.getUserName()).toBe(member.name);
    await app.topBar.logout();
    await app.login.waitUntilDisplayed();
    await app.login.signIn({ email: member.email, password: 'Wrong-pass-1' });
    expect(await app.login.getFormError()).toBe('Invalid email or password');
  });

  test('FLOW-22 Google sign-in: closing the dialog does nothing, an existing account is linked, a Google-only account has no password', async ({ app, arrange, ui }) => {
    const existing = await arrange.member();
    const googleOnly = newUserData();

    await app.login.open();
    expect(await app.login.isGoogleButtonEnabled()).toBe(true);
    const closed = await app.login.openGoogleDialog();
    await closed.cancel();
    expect(await app.topBar.isVisible()).toBe(false);

    // a person with a password account signs in with Google using the same e-mail: one account, both methods
    const link = await app.login.openGoogleDialog();
    await link.fill(existing.email.toUpperCase(), 'Linked Person');
    expect((await link.continue()).type).toBe('success');
    await app.books.waitUntilLoaded();
    await app.topBar.open('Profile');
    await app.profile.waitUntilLoaded();
    expect(await app.profile.isGoogleLinked()).toBe(true);
    expect(await app.profile.getDisplayedEmail()).toBe(existing.email);
    expect(await app.profile.isPasswordFormEnabled()).toBe(true);

    // a brand-new Google account has no password to change
    await app.topBar.logout();
    await app.login.waitUntilDisplayed();
    const fresh = await app.login.openGoogleDialog();
    await fresh.fill(googleOnly.email, 'Only Google');
    expect((await fresh.continue()).type).toBe('success');
    await app.books.waitUntilLoaded();
    await app.topBar.open('Profile');
    await app.profile.waitUntilLoaded();
    expect(await app.profile.isPasswordFormEnabled()).toBe(false);
    expect(await app.profile.getPasswordHint()).not.toBe('');

    // the administrator sees both accounts once, with their sign-in methods
    await ui.switchTo(SEED_ADMIN);
    await app.adminUsers.open();
    await app.adminUsers.search(existing.email);
    expect(await app.adminUsers.getUserEmails()).toEqual([existing.email]);
    expect(await app.adminUsers.getUser(existing.email).getSignInMethods()).toHaveLength(2);
    await app.adminUsers.search(googleOnly.email);
    expect(await app.adminUsers.getUser(googleOnly.email).getSignInMethods()).toHaveLength(1);
  });
});
