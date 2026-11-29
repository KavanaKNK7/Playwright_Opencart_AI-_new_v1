/**
 * Test Case: Login with Valid Credentials
 * 
 * Tags: @master @sanity @regression
 * 
 * Steps:
 * 1) Navigate to the application URL
 * 2) Navigate to Login page via Home page
 * 3) Enter valid credentials and log in
 * 4) Verify successful login by checking 'My Account' page presence
 */

import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { TestConfig } from '../../test.config';

test('User login test @master @sanity @regression', async ({ page }) => {
  const config = new TestConfig();
  await page.goto(config.appUrl);

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  await homePage.clickMyAccount();
  await homePage.clickLogin();
  await loginPage.login(config.email, config.password);

  await expect(page.getByRole('heading', { name: 'My Account' })).toBeVisible();
});
