import { test, expect } from '@playwright/test';

test('verify booking', async ({ page }) => {
  await page.goto('');

  await page.getByRole('button', { name: 'Check Availability' }).click();

 await page.locator(".card-title").first().scrollIntoViewIfNeeded();

  const allDescendants = await page.locator(".card-title").allTextContents();

const avalibleRooms = ['Single', "Double", "Suite"];

let flag = true
 for (let i = 0; i < avalibleRooms.length ; i++){
    if (allDescendants.find((x) => x === avalibleRooms[i]) === undefined){
            flag = false;
    }else{
        continue
    }
 }
 expect(flag).toBeTruthy();
});
