import {expect, Page} from "@playwright/test";  
import { HomePage } from "./homePage";
import { IndividualProductPage } from "./individualProductPage";
import { CartPage } from "./cartPage";

export class PageManager {
    readonly page: Page;
    homePage: HomePage;
    individualProductPage: IndividualProductPage
    cartPage: CartPage;

    constructor(page: Page) {
        this.page = page;
        this.homePage = new HomePage(page);
        this.individualProductPage = new IndividualProductPage(page);
        this.cartPage = new CartPage(page);
    }

    navigateToHomePage(){
        return this.homePage;
    }

    onIndividualProductPage(){
        return this.individualProductPage;
    }

    onCartPage(){
        return this.cartPage;
    }
}