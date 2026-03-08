import {expect, test} from '@playwright/test';
import {PageManager} from '../page-objects/pageManager';

test("login test", async ({page}) =>{
    const pm = new PageManager(page);
    await pm.navigateToHomePage().checkLogin();
})