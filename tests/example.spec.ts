import { test, expect } from '@playwright/test';
import { UserDetails } from '../pages/UserDetails';

test.only('has title', async ({ page }) => {
  const login = new UserDetails(page);
 await login.navigateUrl();
 await login.credentials();




  await expect(page).toHaveTitle("Automation Testing Practice");
});


