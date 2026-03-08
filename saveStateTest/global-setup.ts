import { Browser, chromium, expect, Page } from "@playwright/test";

async function globalSetup() {
  console.log("🚀 Starting Global Setup...");
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  // Use locator directly to avoid TestID config issues in setup
  await page.locator('[data-test="password"]').fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  
  // WAIT for the URL to change to the inventory page
  await page.waitForURL("**/inventory.html"); 
  
  await page.context().storageState({ path: "./LoginAuth.json" });
  console.log("✅ Storage State Saved!");
  
  await browser.close();
}

export default globalSetup;