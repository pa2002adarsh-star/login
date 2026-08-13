import { test, expect } from '@playwright/test';

test("title verification", async ({ page }) => {

    await page.goto("https://keralaproperty.in/");

    const title = await page.title();

    console.log("title=" + title);

    await expect(page).toHaveTitle("Kerala Real Estate Website | Kerala Property"); // verify the title is Facebook

});