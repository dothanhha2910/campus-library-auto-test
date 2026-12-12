import { DEFAULT_PASSWORD } from '../../src/config/env';
import { expect, test } from '../../src/fixtures';
import { repeat } from '../../src/support/data';

test.describe('Profile flows', () => {
  test('FLOW-23 profile editing: validation of name and phone, then a saved change shows everywhere', async ({ app, arrange, session }) => {
    const member = await arrange.member();
    await session.signInAs(member);
    await app.profile.open();

    expect(await app.profile.getDisplayedName()).toBe(member.name);
    expect(await app.profile.getDisplayedEmail()).toBe(member.email);
    expect(await app.profile.getRoleBadge()).toMatch(/member/i);
    expect(await app.profile.isEmailEditable()).toBe(false);
    expect(await app.profile.getStats()).toEqual({ totalLoans: 0, activeLoans: 0, finesPaid: 0 });

    for (const [override, field] of [
      [{ name: '' }, 'name'],
      [{ name: 'A' }, 'name'],
      [{ name: repeat('N', 51) }, 'name'],
      [{ name: '   ' }, 'name'],
      [{ name: member.name, phone: '12345678' }, 'phone'],
      [{ name: member.name, phone: '1234567890123456' }, 'phone'],
      [{ name: member.name, phone: '0912abc789' }, 'phone'],
      [{ name: member.name, phone: '091-234-5678' }, 'phone'],
    ] as const) {
      expect(await app.profile.updateProfile(override), JSON.stringify(override)).toBeNull();
      expect(await app.profile.getInfoFieldError(field), JSON.stringify(override)).not.toBe('');
    }

    // boundaries are accepted: 2-character name, 9-digit phone; then 50 characters and "+" with 15 digits
    expect((await app.profile.updateProfile({ name: 'Al', phone: '123456789' }))?.type).toBe('success');
    expect((await app.profile.updateProfile({ name: repeat('M', 50), phone: '+123456789012345' }))?.type).toBe('success');
    const newName = `Renamed ${member.name}`.slice(0, 50);
    expect((await app.profile.updateProfile({ name: `  ${newName}  `, phone: '' }))?.type).toBe('success');

    // the new name is shown in the top bar, survives a reload, and the phone was cleared
    expect(await app.topBar.getUserName()).toBe(newName);
    await app.profile.reload();
    await app.profile.waitUntilLoaded();
    expect(await app.profile.getNameFieldValue()).toBe(newName);
    expect(await app.profile.getPhoneFieldValue()).toBe('');
    expect(await app.profile.getEmailFieldValue()).toBe(member.email);
  });
});
