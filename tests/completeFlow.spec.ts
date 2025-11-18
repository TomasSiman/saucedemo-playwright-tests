import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { users, invalidUser } from '../data/testData';
import { SortItemsPage } from '../pages/sortItemsPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/checkoutOverviewPage';
import { CheckoutCompletePage } from '../pages/checkoutCompletePage';


test('Complete test flow for page www.saucedemo.com', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const sortItems = new SortItemsPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    const checkoutCompletePage = new CheckoutCompletePage(page);

    // Login with invalid user
    await loginPage.goto()
    await loginPage.login(invalidUser);

    const errorMessage = loginPage.getErrorMessage()
    await expect(errorMessage).toContainText('Username and password do not match');

    await loginPage.clearFields();

    // Login with valid user
    await loginPage.login(users[0]);

    await expect(page).toHaveURL(/inventory\.html/);

    // Logout user
    await loginPage.logout();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();

    // Sorting items on page by price from lowest to highest
    await loginPage.login(users[0]);

    const actualListLowHigh = await sortItems.sortByPriceLowHigh();
    const actualParsed = actualListLowHigh.map(p => parseFloat(p.replace('$', '')));
    const expectedParsed = [...actualParsed].sort((a, b) => a - b);
    const expectedStr = expectedParsed.map(n => `$${n.toFixed(2)}`);

    expect(actualListLowHigh).toEqual(expectedStr);

    // Sorting items on page from A to Z
    const actualListAZ = await sortItems.sortByNameAZ();
    const expectedListAZ = [...actualListAZ];
    expectedListAZ.sort();

    expect(actualListAZ).toEqual(expectedListAZ);

    // Add first 3 items into cart and check items in cart
    const threeAddedProducts = await inventoryPage.addFirstThreeProductsToCart();

    await inventoryPage.goToCart();

    const threeCartProducts = await page.locator('.cart_item .inventory_item_name').allTextContents();

    expect(threeCartProducts.length).toBe(3);
    expect(threeCartProducts).toEqual(threeAddedProducts);

    // Remove firts item from cart and check items in cart
    await cartPage.removeFirstItemFromCart();

    const remainingItems = await page.locator('.cart_item').count();
    expect(remainingItems).toBe(2);

    await cartPage.goToCheckout();

    // Fill personal information in checkout and continue
    await checkoutInformationPage.fillCheckoutInformation();

    await expect(page).toHaveURL(/checkout-step-two\.html/);

    // Verifying if Total price have correct value
    const itemPrices = await checkoutOverviewPage.getItemPrices();
    const total = await checkoutOverviewPage.getItemTotal();

    expect(total).toBeCloseTo(itemPrices.reduce((a, b) => a + b, 0), 2);

    await checkoutOverviewPage.finish();

    await expect(page).toHaveURL(/checkout-complete\.html/);

    // Veryfying if confirmation message was appeared and return to home page
    const message = await checkoutCompletePage.getConfirmationMessage();
    expect(message).toBe('Thank you for your order!');

    await checkoutCompletePage.backToHome();

    await expect(page).toHaveURL(/inventory\.html/);

});