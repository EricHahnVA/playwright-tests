import { Page, Locator } from '@playwright/test';

export class RadioButtonsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://practice.expandtesting.com/radio-buttons');
  }

  radio(name: string): Locator {
    return this.page.getByRole('radio', { name });
  }

  async selectColor(color: string) {
    await this.radio(color).check();
  }

  async selectSport(sport: string) {
    await this.radio(sport).check();
  }
}