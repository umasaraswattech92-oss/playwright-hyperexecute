import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.testmuai.com/selenium-playground/';
const MESSAGE =  'Welcome to TestMu AI';

test.describe.parallel('TestMu AI Selenium Playground Tests', () => {

  test('Test Scenario 1 - Simple Form Demo', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.click('text=Simple Form Demo');

    await expect(page).toHaveURL(/simple-form-demo/);
    await page.waitForTimeout(5000); 

    await page.fill('#user-message', MESSAGE);
    console.log('Message filled into the input');
    await expect(page.locator('#showInput')).toBeEnabled();
    console.log('Button #showInput is now enabled, ready to click');
    await page.click('#showInput');

    const displayedMsg = await page.textContent('#message');
    expect(displayedMsg).toBe(MESSAGE);
  });

  test('Test Scenario 2 - Drag & Drop Sliders', async ({ page }) => {
    await page.goto(BASE_URL);
    const sliderButton = page.getByText('Drag & Drop Sliders');

    // Wait until visible and enabled (clickable)
    await expect(sliderButton).toBeVisible();
    await expect(sliderButton).toBeEnabled();

    console.log('Drag & Drop Sliders button is clickable');
    await page.click('text=Drag & Drop Sliders');

    await page.waitForTimeout(5000); 
    const slider = page.locator('input[value="15"]');
    await slider.fill('95');

    await expect(slider).toHaveValue('95');
  });

  test('Test Scenario 3 - Input Form Submit', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto(BASE_URL);
    await page.click('text=Input Form Submit');


    await page.getByRole('button', { name: 'Submit' }).click();
    console.log('Submit button clicked');

    // Browser validation message
    const validationMessage = await page.evaluate(() => {
      const el = document.querySelector('input[name="name"]') as HTMLInputElement;
      return el.validationMessage;
    });

    expect(validationMessage).toContain('Please fill');

    // Fill form
    await page.fill('input[name="name"]', 'John Doe');
    await page.fill('input[id="inputEmail4"]', 'john@test.com');
    await page.fill('input[id="inputPassword4"]', 'john@123456789');
    await page.fill('input[name="company"]', 'Test company');
    await page.fill('input[name="website"]', 'Test website');
    await page.fill('input[name="city"]', 'Testcity');
    await page.fill('input[name="address_line1"]', 'Test address_line1');
    await page.fill('input[name="address_line2"]', 'Test address_line2');
    await page.fill('input[id="inputState"]', 'state test');
    await page.fill('input[id="inputZip"]', '567890');


    //await page.fill('textarea[name="message"]', 'This is a test message');

    await page.selectOption('select[name="country"]', { label: 'United States' });

    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.locator('.success-msg')).toHaveText(
      'Thanks for contacting us, we will get back to you shortly.'
    );
  });

});
