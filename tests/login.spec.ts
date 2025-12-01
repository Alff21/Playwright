import { test, expect } from "@playwright/test";

// LOGIN VÁLIDO
test("Login bem-sucedido", async ({ page }) => {
  await page.goto("https://practicetestautomation.com/practice-test-login/");

  await page.fill("#username", "student");
  await page.fill("#password", "Password123");
  await page.click("#submit");

  // Valida login bem-sucedido
  await expect(page.getByText("Logged In Successfully")).toBeVisible();
  await expect(page).toHaveURL(/logged-in-successfully/);
});

// LOGIN COM USUÁRIO INVÁLIDO

test("Login falha com usuário inválido", async ({ page }) => {
  await page.goto("https://practicetestautomation.com/practice-test-login/");

  await page.fill("#username", "usuarioerrado");
  await page.fill("#password", "Password123");
  await page.click("#submit");

  // Valida mensagem de erro
  await expect(page.getByText("Your username is invalid!")).toBeVisible();
});

// LOGIN COM SENHA INVÁLIDA

test("Login falha com senha inválida", async ({ page }) => {
  await page.goto("https://practicetestautomation.com/practice-test-login/");

  await page.fill("#username", "student");
  await page.fill("#password", "senhaerrada");
  await page.click("#submit");

  // Valida mensagem de erro
  await expect(page.getByText("Your password is invalid!")).toBeVisible();
});
