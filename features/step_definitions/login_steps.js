const { Given, When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");

const SAUCE_URL = "https://www.saucedemo.com/";
const VALID_PASSWORD = "secret_sauce";

// ---------- GIVEN ----------
Given("the user is on the Sauce Demo login page", async function () {
  await this.page.goto(SAUCE_URL);
});

Given("the user is logged in as {string}", async function (username) {
  await this.page.goto(SAUCE_URL);
  await this.page.fill("#user-name", username);
  await this.page.fill("#password", VALID_PASSWORD);
  await this.page.click("#login-button");
  await expect(this.page).toHaveURL(/inventory.html/);
});

// ---------- WHEN ----------
When(
  "the user logs in with username {string} and correct password",
  async function (username) {
    await this.page.fill("#user-name", username);
    await this.page.fill("#password", VALID_PASSWORD);
    await this.page.click("#login-button");
  }
);

When("the user logs in with invalid credentials", async function () {
  await this.page.fill("#user-name", "invalid_user");
  await this.page.fill("#password", "wrong_password");
  await this.page.click("#login-button");
});

When("the user logs in as {string}", async function (username) {
  await this.page.fill("#user-name", username);
  await this.page.fill("#password", VALID_PASSWORD);
  await this.page.click("#login-button");
});

When("the user logs out from the system", async function () {
  await this.page.click("#react-burger-menu-btn");
  await this.page.click("#logout_sidebar_link");
});

// ---------- THEN ----------
Then("the product inventory page should be displayed", async function () {
  await expect(this.page).toHaveURL(/inventory.html/);
});

Then("the login page should be displayed", async function () {
  await expect(this.page).toHaveURL(SAUCE_URL);
});

Then(
  "an error message should be displayed indicating login failure",
  async function () {
    const error = this.page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
  }
);

Then("a locked out error message should be displayed", async function () {
  const error = this.page.locator('[data-test="error"]');
  await expect(error).toBeVisible();
  await expect(error).toContainText("locked out");
});
