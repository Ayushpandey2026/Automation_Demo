import puppeteer from "puppeteer";

async function run() {
  const browser = await puppeteer.launch({
    headless: false, 
    slowMo: 200      
  });
  const page = await browser.newPage();
  await page.goto("https://www.saucedemo.com/");

  await page.type("#user-name", "standard_user");
  await page.type("#password", "secret_sauce");
  await page.click("#login-button");

  await new Promise(r => setTimeout(r, 2000));

  await page.waitForSelector(".product_sort_container", { visible: true });

  await page.click(".product_sort_container");

  await new Promise(r => setTimeout(r, 2000)); 

  await page.keyboard.press("ArrowDown");
  await new Promise(r => setTimeout(r, 1000));
  await page.keyboard.press("ArrowDown");
  await new Promise(r => setTimeout(r, 1000));

  
  await page.keyboard.press("Enter");

  await new Promise(r => setTimeout(r, 2000));

  await page.click(".inventory_item button");
  await new Promise(r => setTimeout(r, 2000));


  await page.click(".shopping_cart_link");
  await new Promise(r => setTimeout(r, 3000));

  await browser.close();
}

run();
