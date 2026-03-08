import { Locator, Page, expect } from "@playwright/test";

class CartPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async checkIfProductIsInCart(productName: string){
        await expect(this.page.locator("table tbody tr td").filter({ hasText: productName }).first()).toBeVisible();
    }
}

export {CartPage};