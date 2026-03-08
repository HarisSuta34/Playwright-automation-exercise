import {expect, test} from '@playwright/test';

test("logout test", async ({page}) =>{
    await page.goto("https://www.saucedemo.com/inventory.html");
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByTestId("logout-sidebar-link").click();
})