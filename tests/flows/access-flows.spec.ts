import { SEED_ADMIN } from '../../src/config/env';
import { expect, test } from '../../src/fixtures';
import { newUserData } from '../../src/support/data';

test.describe('Access and account-management flows', () => {
  test('FLOW-06 registration and sign-in forms: errors are shown, a duplicate e-mail (any case) is refused, wrong credentials are rejected, the account works', async ({ app, ui }) => {
    const user = newUserData({ email: `Mixed.${newUserData().email}`.replace('example.com', 'Example.COM') });
    await app.register.open();

    // an empty form reports every field
    expect(await app.register.register({ name: '', email: '', password: '' })).toBeNull();
    for (const field of ['name', 'email', 'password'] as const) {
      expect(await app.register.getFieldError(field), `error for ${field}`).not.toBe('');
    }

    // a corrected form registers and signs in; the e-mail is kept in lower case
    expect(await app.register.register(user)).toEqual({ type: 'success', text: 'Account created. Welcome!' });
    await app.books.waitUntilLoaded();
    await app.profile.open();
    expect(await app.profile.getDisplayedEmail()).toBe(user.email.toLowerCase());

    // registering the same e-mail again, in another letter case, is refused
    await app.topBar.logout();
    await app.register.open();
    expect(await app.register.register({ ...newUserData(), email: user.email.toUpperCase() })).toBeNull();
    expect(await app.register.getFieldError('email')).toBe('Email is already registered');

    // the first account can sign in, typing its e-mail in any case
    await ui.signIn({ email: user.email.toUpperCase(), password: user.password });
    expect(await app.topBar.getUserName()).toBe(user.name);

    // sign-in form: empty form, unknown e-mail, wrong password, password letter case, demo buttons, Enter key
    await app.topBar.logout();
    await app.login.waitUntilDisplayed();
    expect(await app.login.isPasswordMasked()).toBe(true);
    expect(await app.login.signIn({ email: '', password: '' })).toBeNull();
    expect(await app.topBar.isVisible()).toBe(false);
    for (const credentials of [
      { email: `nobody.${user.email}`, password: user.password },
      { email: user.email, password: 'Wrong-pass-1' },
      { email: user.email, password: user.password.toLowerCase() },
    ]) {
      await app.login.signIn(credentials);
      expect(await app.login.getFormError()).toBe('Invalid email or password');
      expect(await app.topBar.isVisible()).toBe(false);
    }
    await app.login.useDemoAccount('Admin');
    expect(await app.login.getEmailValue()).toBe(SEED_ADMIN.email);
    expect((await app.login.signInWithEnter(user))?.type).toBe('success');
    await app.books.waitUntilLoaded();
    expect(await app.topBar.getUserRole()).toBe('member');
  });

  test('FLOW-07 access control: signed-out and member users cannot reach protected or admin pages', async ({ app, arrange, session, ui }) => {
    // signed out: a protected page and a forged token both lead to the sign-in screen
    await app.login.openProtectedRoute('#/loans');
    expect(await app.login.isDisplayed()).toBe(true);
    expect(await app.topBar.isVisible()).toBe(false);
    await session.seedToken('this-is-not-a-valid-token');
    await app.login.waitUntilDisplayed();
    expect(await app.topBar.isVisible()).toBe(false);

    // a member has no Admin link and is sent back to the catalogue from the Admin address
    await ui.signIn(await arrange.member());
    expect(await app.topBar.hasNavLink('Admin')).toBe(false);
    await app.books.openRoute('#/admin');
    expect(app.books.getRoute()).toBe('#/books');

    // an administrator reaches the Admin area
    await ui.switchTo(SEED_ADMIN);
    expect(await app.topBar.hasNavLink('Admin')).toBe(true);
    await app.adminDashboard.open();
    expect((await app.adminDashboard.getStats()).users).toBeGreaterThan(0);
  });
});
