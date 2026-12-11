import { test, expect } from '@playwright/test';
import { RadioButtonsPage } from '../pages/RadioButtonsPage';

test('selecting color and sport radio buttons', async ({ page }) => {
  const radioPage = new RadioButtonsPage(page);

  await radioPage.goto();
  await radioPage.selectColor('Black');
  await radioPage.selectSport('Basketball');

  await expect(radioPage.radio('Black')).toBeChecked();
  await expect(radioPage.radio('Basketball')).toBeChecked();
});