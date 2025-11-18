# Saucedemo Playwright Automation Project

This project contains automated end-to-end tests for the website **https://www.saucedemo.com** using **Playwright** and the **Page Object Model (POM)**.

The goal of this project is to validate the core functionalities of the Saucedemo application, including login, sorting, cart operations, and the complete checkout flow.

---

## 🛠️ Technologies Used
- **Playwright** (TypeScript)
- **Node.js**
- **Page Object Model (POM)** architecture

---

## 📁 Project Structure
/node_modules
/pages
LoginPage.ts
InventoryPage.ts
SortItemsPage.ts
CartPage.ts
CheckoutInformationPage.ts
CheckoutOverviewPage.ts
CheckoutCompletePage.ts
/tests
completeFlow.spec.ts
/test-cases
testCases.md
/data
testData.ts
/test-results
.last-run.json
/package-lock.json
/package.json
/playwright.config.ts
/README.md

Only **completeFlow.spec.ts** is used for the final full-flow automation test.

---

## 🚀 Installation

1. Clone the repository  
2. Install dependencies:

bash
npm install

3. Install Playwright browsers

bash
npx playwright install

---

## Running the tests

1. Run the complete flow test

npx playwright test tests/completeFlow.spec.ts

2. Run it with browser UI

npx playwright test tests/completeFlow.spec.ts --headed

3. Run all tests

npx playwright test

---

## 🧪 Test Cases (Summary)

Test 1 — Login with valid and invalid user + logout

Purpose:
To ensure the authentication system works correctly. Invalid users must be rejected, valid users must access the app, and logout must end the session.

Validates:
- Login error handling
- Successful login
- URL verification
- Logout functionality

Test 2 — Sorting products

Purpose:
To confirm that the sorting dropdown works and displays items correctly sorted by:
* price (low → high)
* name (A → Z)

Sorting is essential for usability and product discoverability.

Test 3 — Add & remove items in cart

Purpose:
To verify that users can correctly manage cart contents.

Validates:
- Adding items
- Cart count accuracy
- Removing items
- Proceeding to checkout
- Correct cart behavior is critical for e-commerce flows.

Test 4 — Complete checkout flow

Purpose:
To confirm that a user can successfully complete a purchase from start to finish.

Validates:
- Checkout information form
- Price calculation
- Order summary
- Order completion
- Navigation back to home

This test ensures that the entire purchase pipeline works without errors.

✔️ Why these tests matter

These tests cover the most critical business flows of any e-commerce system:
* Authentication
* Product discovery
* Cart management
* Checkout process

If any of these fail, the customer cannot complete their purchase — therefore they are essential for product quality and reliability.

---

## 📄 Author: Tomáš Siman


