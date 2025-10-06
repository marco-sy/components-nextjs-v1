import { sumTwoNumbers } from "@/utils/functions";
import test, { expect } from "@playwright/test";

test("test sum two numbers", () => {
  expect(sumTwoNumbers(1, 2)).toBe(4);
});


test("valid clicked button", async ({ page }) => {
  await page.goto('http://localhost:3000/');

  await page.getByRole('button', { name: 'Hola' }).click();

  await expect(page.getByTestId('element-show')).toBeVisible();
})
  