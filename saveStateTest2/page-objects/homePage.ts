
import { Locator, Page, expect } from "@playwright/test";
class HomePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async checkLogin(){
        await this.page.goto("https://demoblaze.com/");
        await expect(this.page.getByRole("link", {name: "Log out"})).toBeVisible();
    }

    async logout(){
        await this.page.goto("https://demoblaze.com/");
        await this.page.getByRole("link", {name: "Log out"}).click();
        await expect(this.page.getByRole("link", {name: "Log in"})).toBeVisible();    
    }

    async openIndividualProduct(productName: string){
        await this.page.goto("https://demoblaze.com/");
        await this.page.getByRole("link", { name: productName }).click();
    }
}

export {HomePage};