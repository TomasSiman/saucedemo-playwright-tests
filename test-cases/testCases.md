# Test Cases for Saucedemo Project

## Test 1: Login with valid and invalid user and logout
**Steps:**
1. Navigate to https://www.saucedemo.com/
2. Login with invalid user and invalid password
3. Login with valid user and valid password
4. Logout from page

**Expected Result:**
1. Page should have this URL "https://www.saucedemo.com"
2. Error message "Username and password do not match" should appear and user stays on login page
3. Page should have URL in this format "/inventory\.html/"
4. Page should have this URL "https://www.saucedemo.com"

**Why this functionality is necessary:**
- Ensures that the login system correctly handles both valid and invalid credentials.
- Verifies that users are prevented from accessing the application with wrong credentials, which is critical for security.
- Confirms that valid users can log in and reach the main inventory page.
- Checks that logout works correctly, ensuring user sessions can be properly terminated.

---

## Test 2: Sorting items on page by price from lowest to highest and from A to Z
**Steps:**
1. Login with valid user and valid password
2. Click on dropdown menu and choose "Price (low to high)"
3. Check if items on page are sorted by price from low to high
4. Click on dropdown menu and choose "Name (A to Z)"
5. Check if items on page are sorted from A to Z

**Expected Result:**
1. Page should have URL in this format "/inventory\.html/"
2. Dropdown menu is set to "Price (low to high)"
3. Items on page are sorted by price from low to high
4. Dropdown menu is set to "Name (A to Z)"
5. Items on page are sorted from A to Z

**Why this functionality is necessary:**
- Validates that the sorting functionality works correctly, improving user experience.
- Ensures that users can easily find products based on price or name.
- Helps detect any issues with the frontend display or sorting logic that could confuse users.

---

## Test 3: Add three items to cart and remove one item from cart
**Steps:**
1. Login with valid user and valid password
2. Click on button "Add to cart" on first three items on page and add them to cart
3. Click on cart sign in top right corner on page
4. Check number of items in cart
5. Click on button "Remove" on first item in cart and remove him from cart
6. Check number of items in cart
7. Click on button "Checkout" 

**Expected Result:**
1. Page should have URL in this format "/inventory\.html/"
2. Items were successfully added into cart
3. Your cart page was successfuly open 
4. Number of items in cart is 3
5. First item was removed from cart
6. Number of items in cart is 2
7. You continue to checkout and page should have this URL "https://www.saucedemo.com/checkout-step-one.html"

**Why this functionality is necessary:**
- Verifies that adding items to the cart works correctly, which is essential for purchasing.
- Confirms that removing items updates the cart properly.
- Ensures the cart accurately reflects the user's actions.
- Validates that users can proceed to checkout after managing their cart items.

---

## Test 4: Checkout flow
**Steps:**
1. Login with valid user and valid password
2. Click on button "Add to cart" on first three items on page and add them to cart
3. Click on cart sign in top right corner on page
4. Click on button "Checkout" 
5. Fill Checkout information with valid values
6. Click on button "Continue"
7. Verify if Total price have correct value
8. Click on button "Finish"
9. Verify if your checkout was successfull and complete message was appear
10. Click on button "Back Home" and go back to home page

**Expected Result:**
1. Page should have URL in this format "/inventory\.html/"
2. Items were successfully added into cart
3. Your cart page was successfuly open
4. You continue to checkout and page should have this URL "https://www.saucedemo.com/checkout-step-one.html"
5. Checkout information were filled and it's possible to click on button "Continue"
6. You continue to checkout overview and page should have this URL "https://www.saucedemo.com/checkout-step-two.html"
7. Total price have correct value
8. You continue to checkout complete and page should have this URL "https://www.saucedemo.com/checkout-complete.html"
9. Message "Thank you for your order!" should appear
10. Page should have this URL "https://www.saucedemo.com"

**Why this functionality is necessary:**
- Ensures the full checkout workflow functions correctly from cart to order confirmation.
- Validates that user input for checkout information is properly accepted.
- Confirms that the total price calculation is accurate, preventing billing errors.
- Verifies that the order completion page and confirmation message appear, giving feedback to the user that the purchase was successful.
- Guarantees that users can navigate back to the home page after completing an order.