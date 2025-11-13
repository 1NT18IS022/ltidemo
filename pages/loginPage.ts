import { Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly locators: any;

  constructor(page: Page) {
    this.page = page;

    this.locators = {
      signInLink: '//a[contains(@class, "HeaderMenu-link--sign-in")]',
      usernameInput: 'input[name="login"]',
      passwordInput: 'input[name="password"]',
      signInButton: 'input[data-signin-label="Sign in"]',
    };
  }

  async login(username: string, password: string, baseUrl: string) {
    await this.page.goto(baseUrl);

    await this.page.click(this.locators.signInLink);

    await this.page.waitForSelector(this.locators.usernameInput);
    await this.page.fill(this.locators.usernameInput, username);

    await this.page.waitForSelector(this.locators.passwordInput);
    await this.page.fill(this.locators.passwordInput, password);

    await this.page.click(this.locators.signInButton);
  }
}
