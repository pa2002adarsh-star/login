import{ test, expect } from '@playwright/test';
test("login",async ({ page }) => {
    await page.goto("https://keralaproperty.in/");
    await expect(page).toHaveTitle("Kerala Real Estate Website | Kerala Property");
    await page.locator("xpath=/html/body/header/div[1]/div/a[1]").click()
    await page.locator('#ulogin').fill('abcd@gmail.com')
    await page.locator('#upass').fill('acdc22')
    await page.locator('#sub_logbtn').click();
    let dropdown=page.locator("#salecategory");
    await dropdown.selectOption({label:"Builders Projects"});
    await page.waitForTimeout(3000);
});
 



