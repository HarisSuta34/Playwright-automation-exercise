import {expect, test} from '@playwright/test';

test("login test", async ({page}) => {
    await page.goto("https://www.saucedemo.com/inventory.html");
    await expect(page.getByRole("button", {name: "Open Menu"})).toBeVisible({timeout: 20000});
})