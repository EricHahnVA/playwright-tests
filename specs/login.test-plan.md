# Login Page Test Plan

## Application Overview

Test the practice login form for successful authentication, invalid credentials, and missing-field submissions. The plan assumes a fresh browser state for every scenario and uses the login page at https://practice.expandtesting.com/login.

## Test Scenarios

### 1. Login functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. Valid login

**File:** `tests/login.spec.ts`

**Steps:**
  1. Navigate to https://practice.expandtesting.com/login and verify that the Username, Password, and Login controls are visible.
    - expect: The login page loads successfully.
    - expect: The Username and Password fields are blank initially.
    - expect: The Login button is enabled and visible.
  2. Enter Username: practice.
    - expect: The Username field contains practice.
  3. Enter Password: SuperSecretPassword!.
    - expect: The Password field contains the entered value.
  4. Click the Login button.
    - expect: The browser navigates to the /secure page.
    - expect: The success message "You logged into a secure area!" is visible.
    - expect: A Logout button is visible.

#### 1.2. Invalid password

**File:** `tests/login.spec.ts`

**Steps:**
  1. Navigate to https://practice.expandtesting.com/login.
    - expect: The login page loads successfully.
  2. Enter a valid Username: practice.
    - expect: The Username field contains practice.
  3. Enter an invalid Password, for example WrongPassword.
    - expect: The Password field contains the invalid value.
  4. Click the Login button.
    - expect: The alert "Your password is invalid!" is visible.
    - expect: The user remains on the login page.
    - expect: The alert can be dismissed with the Close button.

#### 1.3. Invalid username

**File:** `tests/login.spec.ts`

**Steps:**
  1. Navigate to https://practice.expandtesting.com/login.
    - expect: The login page loads successfully.
  2. Enter an invalid Username, for example wrongUser.
    - expect: The Username field contains wrongUser.
  3. Enter the valid Password: SuperSecretPassword!.
    - expect: The Password field contains SuperSecretPassword!.
  4. Click the Login button.
    - expect: The alert "Your username is invalid!" is visible.
    - expect: The browser remains on the /login page.
    - expect: The alert can be dismissed with the Close button.

#### 1.4. Empty username and password

**File:** `tests/login.spec.ts`

**Steps:**
  1. Navigate to https://practice.expandtesting.com/login.
    - expect: Both credential fields are blank.
  2. Leave both fields empty and click the Login button.
    - expect: The alert "Your username is invalid!" is visible.
    - expect: The browser remains on the /login page.
    - expect: Neither field is populated.
    - expect: The alert can be dismissed with the Close button.

#### 1.5. Cleanup and independence

**File:** `tests/login.spec.ts`

**Steps:**
  1. Close or dismiss any visible login alert after a negative scenario.
    - expect: The login form is ready for another attempt.
  2. Reload the login page before the next scenario.
    - expect: The page starts with blank username and password fields.
    - expect: No success or error state from a previous scenario is retained.
