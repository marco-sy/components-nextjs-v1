import test, { expect } from "@playwright/test";

test("valid form", async ({ page }) => {
    await page.goto('http://localhost:3000/');
    console.log(await page.getByLabel('name').all())
    await page.getByLabel('name').first().fill('test');
    await page.getByLabel('lastname').first().fill('test');
    await page.getByLabel('dni').first().fill('89234234');

    await page.getByRole('button', { name: 'send event' }).click();

    await expect(page.getByTestId('response-form')).toHaveText('Form submitted successfully!');
})
