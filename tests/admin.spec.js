const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { AdminPage } = require('../pages/adminPage');
const { PimPage } = require('../pages/pimPage');

const ADMIN_USERNAME = 'Admin';
const ADMIN_PASSWORD = 'admin123';

let testEmployeeId = '';
let testEmployeeName = '';

function getUniqueUsername() {
  return 'testuser_' + Date.now();
}

async function loginAndGoToAdmin(page) {
  const loginPage = new LoginPage(page);
  const adminPage = new AdminPage(page);
  
  await loginPage.goto();
  await loginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
  await loginPage.checkLoginSuccess();
  await adminPage.goToAdmin();
  
  return adminPage;
}

// ============ SETUP - Create employee ONCE before all tests ============
test.beforeAll(async ({ browser }) => {
  const page = await browser.newPage();
  const loginPage = new LoginPage(page);
  const pimPage = new PimPage(page);
  
  await loginPage.goto();
  await loginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
  await loginPage.checkLoginSuccess();
  
  const firstName = 'Test' + Date.now().toString().slice(-6);
  const lastName = 'Emp';
  
  testEmployeeName = await pimPage.addEmployee(firstName, lastName);
  testEmployeeId = pimPage.employeeId;
  
  console.log('========================================');
  console.log('✅ Employee Name: ' + testEmployeeName);
  console.log('✅ Employee ID: ' + testEmployeeId);
  console.log('========================================');
  
  await page.close();
});

// ============ TC_001 ============
test('TC_001: Verify successful login and navigation to Admin Module', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const adminPage = new AdminPage(page);
  
  await loginPage.goto();
  await loginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
  await loginPage.checkLoginSuccess();
  await adminPage.goToAdmin();
  
  await expect(page).toHaveURL(/.*admin/);
});

// ============ TC_002 ============
test('TC_002: Verify Add New User with valid details', async ({ page }) => {
  const adminPage = await loginAndGoToAdmin(page);
  const username = getUniqueUsername();
  
  await adminPage.addUser(testEmployeeId, username, 'Test@12345');
  
  const success = await adminPage.checkSuccessMessage();
  expect(success).toBe(true);
  
  await adminPage.searchUser(username);
  const exists = await adminPage.userExists(username);
  expect(exists).toBe(true);
});

// ============ TC_003 ============
test('TC_003: Verify newly created user can be searched', async ({ page }) => {
  const adminPage = await loginAndGoToAdmin(page);
  const username = getUniqueUsername();
  
  await adminPage.addUser(testEmployeeId, username, 'Test@12345');
  await adminPage.searchUser(username);
  
  const exists = await adminPage.userExists(username);
  expect(exists).toBe(true);
});

// ============ TC_004 ============
test('TC_004: Verify editing User Role', async ({ page }) => {
  const adminPage = await loginAndGoToAdmin(page);
  const username = getUniqueUsername();
  
  await adminPage.addUser(testEmployeeId, username, 'Test@12345');
  await adminPage.editUserRole(username, 'ESS');
  
  const success = await adminPage.checkSuccessMessage();
  expect(success).toBe(true);
});

// ============ TC_005 ============
test('TC_005: Verify editing User Status', async ({ page }) => {
  const adminPage = await loginAndGoToAdmin(page);
  const username = getUniqueUsername();
  
  await adminPage.addUser(testEmployeeId, username, 'Test@12345');
  await adminPage.editUserStatus(username, 'Disabled');
  
  const success = await adminPage.checkSuccessMessage();
  expect(success).toBe(true);
});

// ============ TC_006 ============
test('TC_006: Verify editing Username', async ({ page }) => {
  const adminPage = await loginAndGoToAdmin(page);
  
  const oldUsername = getUniqueUsername();
  const newUsername = 'updated_' + Date.now();
  
  await adminPage.addUser(testEmployeeId, oldUsername, 'Test@12345');
  await adminPage.editUsername(oldUsername, newUsername);
  
  const success = await adminPage.checkSuccessMessage();
  expect(success).toBe(true);
  
  await adminPage.searchUser(oldUsername);
  const oldExists = await adminPage.userExists(oldUsername);
  expect(oldExists).toBe(false);
  
  await adminPage.searchUser(newUsername);
  const newExists = await adminPage.userExists(newUsername);
  expect(newExists).toBe(true);
});

// ============ TC_007 ============
test('TC_007: Validate updated user details', async ({ page }) => {
  const adminPage = await loginAndGoToAdmin(page);
  
  const username = getUniqueUsername();
  const finalUsername = 'final_' + Date.now();
  
  await adminPage.addUser(testEmployeeId, username, 'Test@12345');
  
  await adminPage.editUserRole(username, 'ESS');
  await adminPage.checkSuccessMessage();
  
  await adminPage.editUserStatus(username, 'Disabled');
  await adminPage.checkSuccessMessage();
  
  await adminPage.editUsername(username, finalUsername);
  await adminPage.checkSuccessMessage();
  
  await adminPage.searchUser(finalUsername);
  const exists = await adminPage.userExists(finalUsername);
  expect(exists).toBe(true);
});

// ============ TC_008 ============
test('TC_008: Verify Delete User', async ({ page }) => {
  const adminPage = await loginAndGoToAdmin(page);
  const username = getUniqueUsername();
  
  await adminPage.addUser(testEmployeeId, username, 'Test@12345');
  await adminPage.deleteUser(username);
  
  const success = await adminPage.checkSuccessMessage();
  expect(success).toBe(true);
});

// ============ TC_009 ============
test('TC_009: Verify deleted user cannot be found', async ({ page }) => {
  const adminPage = await loginAndGoToAdmin(page);
  const username = getUniqueUsername();
  
  await adminPage.addUser(testEmployeeId, username, 'Test@12345');
  await adminPage.deleteUser(username);
  
  await adminPage.searchUser(username);
  
  const noRecords = await adminPage.checkNoRecordsFound();
  const exists = await adminPage.userExists(username);
  
  expect(noRecords || !exists).toBe(true);
});

// ============ TC_010 ============
test('TC_010: Verify mandatory field validation while adding a user', async ({ page }) => {
  const adminPage = await loginAndGoToAdmin(page);
  
  const errors = await adminPage.checkRequiredErrors();
  
  const hasRequiredError = errors.some(msg => msg.includes('Required'));
  expect(hasRequiredError).toBe(true);
  
  const errorInputs = await page.locator('.oxd-input--error').count();
  expect(errorInputs).toBeGreaterThan(0);
});