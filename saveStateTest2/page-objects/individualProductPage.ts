import { Locator, Page, expect } from "@playwright/test";

class IndividualProductPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async addToCart(){
      this.page.once('dialog', async dialog => {
        await dialog.accept();
      });

      await this.page.getByRole("link", { name: "Add to cart" }).click();

      await this.page.waitForTimeout(1000);
    }

    async goToCart(){
      await this.page.getByRole("link", { name: "Cart", exact: true }).click();
    }
}

export {IndividualProductPage};