import{test,expect} from '@playwright/test'
import { amazonpage } from '../../pompage/amazonpage'
test('amazon login test',async({page})=>{
    await page.goto("https://amazon.in");
    const a=new amazonpage(page);
    await a.setvalues("abcd@gmail.com");
    await page.waitForTimeout(3000);
});