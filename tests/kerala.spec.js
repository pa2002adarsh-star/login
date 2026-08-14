import{ test, expect } from '@playwright/test';
test("login",async ({ page }) => {
    await page.goto("https://keralaproperty.in/member/register/");
  await expect(page).toHaveTitle("Kerala Real Estate Website | Kerala Property");
   let dropdown=page.locator("#listowner")
    await dropdown.selectOption("builder")
    await page.locator("#utitle").fill("abi");
    await page.locator("#umail").fill("abii@gmail.com");
    await page.locator("#memberpass").fill("abi1234");
    await page.locator("#repass").fill("abi1234");
    await page.locator("#umobile").fill("9946667963");
    await page.locator("#sub_regbutton").click();
    await page.screenshot("C:\Users\pa200\OneDrive\Documents\luminar\exam")
    Fullpage:true;

    await page.waitForTimeout(3000);
});