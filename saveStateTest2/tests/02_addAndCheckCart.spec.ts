import { expect, test } from '@playwright/test';
import { PageManager } from '../page-objects/pageManager';

test("Add and check cart test", async ({ page }) => {  
    const pm = new PageManager(page);
    await pm.navigateToHomePage().openIndividualProduct("Samsung galaxy s6");
    await pm.individualProductPage.addToCart();
    await pm.individualProductPage.goToCart();
    await pm.cartPage.checkIfProductIsInCart("Samsung galaxy s6");
});