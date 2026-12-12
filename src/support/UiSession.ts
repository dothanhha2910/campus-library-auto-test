import type { App } from '../pages/App';
import type { Credentials } from '../pages/LoginPage';

/**
 * Signs users in and out through the real UI (login form + top bar). Used by end-to-end flows in
 * which several people act one after another in the same browser. It only drives page objects and
 * asserts nothing; the flow itself checks the outcome.
 */
export class UiSession {
  constructor(private readonly app: App) {}

  async signIn(credentials: Credentials): Promise<void> {
    await this.app.login.open();
    await this.app.login.signIn(credentials);
    await this.app.books.waitUntilLoaded();
  }

  /** Signs the current user out and the given user in. */
  async switchTo(credentials: Credentials): Promise<void> {
    await this.app.topBar.logout();
    await this.app.login.waitUntilDisplayed();
    await this.app.login.signIn(credentials);
    await this.app.books.waitUntilLoaded();
  }
}
