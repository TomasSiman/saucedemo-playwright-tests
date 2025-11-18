import { BasePage } from "./basePage";
import { testData, users } from '../data/testData';

export class LoginPage extends BasePage{

  async goto() {
    await this.page.goto(testData.baseURL);
  }

  async login(user: { username: string; password: string }) {
    await this.page.locator('[data-test="username"]').fill(user.username);
    await this.page.locator('[data-test="password"]').fill(user.password);
    await this.page.locator('[data-test="login-button"]').click();
  }

  async loginRandomUser() {
  const randomUser = users[Math.floor(Math.random() * users.length)];
  await this.page.locator('[data-test="username"]').fill(randomUser.username);
  await this.page.locator('[data-test="password"]').fill(randomUser.password);
  await this.page.locator('[data-test="login-button"]').click();
}

 getErrorMessage() {
    return this.page.locator('[data-test="error"]');
  }

  async logout() {
      await this.page.getByRole('button', { name: 'Open Menu' }).click();
      await this.page.locator('[data-test="logout-sidebar-link"]').click();
  }

  async clearFields() {
  await this.page.locator('[data-test="username"]').fill('');
  await this.page.locator('[data-test="password"]').fill('');
}

}
