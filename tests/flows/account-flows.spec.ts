import { expect, test } from '../../src/fixtures';
import { uid } from '../../src/support/data';

test.describe('Account flows', () => {
  test('FLOW-03 profile and account life: edit details, change password, sign in again, delete the account', async ({ app, arrange, session, ui }) => {
    const user = await arrange.member();
    const newName = `Renamed ${uid('N')}`;
    const newPassword = `New${uid('p')}1`;
    await session.signInAs(user);

    // update name and phone: the top bar and the profile follow
    await app.profile.open();
    const saved = await app.profile.updateProfile({ name: newName, phone: '+84901234567' });
    expect(saved).toEqual({ type: 'success', text: 'Profile updated' });
    expect(await app.topBar.getUserName()).toBe(newName);

    // every password rule is enforced before a change is accepted
    expect(await app.profile.changePassword('', 'NewPassw0rd1')).toBeNull();
    expect(await app.profile.getPasswordFieldError('currentPassword')).not.toBe('');
    for (const rejected of ['', 'Ab1cdef', 'a1'.repeat(33), user.password]) {
      expect(await app.profile.changePassword(user.password, rejected), `new password "${rejected}"`).toBeNull();
      expect(await app.profile.getPasswordFieldError('newPassword')).not.toBe('');
    }
    expect(await app.profile.changePassword('Wrong-current-1', 'NewPassw0rd1')).toBeNull();
    expect(await app.profile.getPasswordFieldError('currentPassword')).not.toBe('');

    // change the password
    expect(await app.profile.changePassword(user.password, newPassword)).toEqual({ type: 'success', text: 'Password updated' });

    // the old password no longer works, the new one does, and the new details persisted
    await app.topBar.logout();
    await app.login.waitUntilDisplayed();
    await app.login.signIn(user);
    expect(await app.login.getFormError()).toBe('Invalid email or password');
    await ui.signIn({ email: user.email, password: newPassword });
    expect(await app.topBar.getUserName()).toBe(newName);
    await app.profile.open();
    expect(await app.profile.getPhoneFieldValue()).toBe('+84901234567');

    // delete the account: back on the sign-in screen and the account is gone
    const dialog = await app.profile.openDeleteAccountDialog();
    expect(await dialog.confirm('')).toBeNull();
    expect(await dialog.confirm('delete me')).toBeNull();
    expect(await dialog.isOpen()).toBe(true);
    await dialog.cancel();
    expect(await app.topBar.isVisible()).toBe(true);
    const confirmation = await app.profile.openDeleteAccountDialog();
    expect(await confirmation.confirm('DELETE')).toEqual({ type: 'info', text: 'Your account has been deleted' });
    await app.login.waitUntilDisplayed();
    await app.login.signIn({ email: user.email, password: newPassword });
    expect(await app.login.getFormError()).toBe('Invalid email or password');
  });
});
