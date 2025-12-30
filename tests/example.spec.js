// @ts-check
import { test, expect } from '@playwright/test';
import { afterEach } from 'node:test';
//require('dotenv').config();

let testFailed = false;
let location = " buh ";
let error = "";

test.afterEach(async({ request }) => {
  if(testFailed){
    //console.log("Oh no!!!!");
    const messageData={
      "username" : "Playwright Tests",
      "content": "Health Check Failed",
      "embeds":[
        {"title": "❌Health Check Failed",
          "description": "**Page:** " + location.toString() + "\n**Error:** " + error.toString() + "",
          "color": 0
        }
      ]
    }
    await request.post('https://discord.com/api/webhooks/1452740428947259433/K-yDhvdCEyHb8fp8JLc1Xs31O2oLcUEpy4vxMpv_N8LxBzqU-bgN7dV5R9pOQN85XU-F',
    {headers:{"Content-Type":"application/json"}, data:messageData}
    );
    testFailed = false;
    throw new Error();
  }
});

test('has title', async ({ page }) => {
  try{
    await page.goto('');
    await expect(page).toHaveTitle(/Playwright/);
  } catch {
    //console.log("oh no!!!!")
    location = "main page";
    testFailed = true;
    error = "page did not load";
  }
  

  // Expect a title "to contain" a substring.
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
