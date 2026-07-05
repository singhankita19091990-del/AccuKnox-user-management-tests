class AdminPage {
  constructor(page) {
    this.page = page;
  }

  async goToAdmin() {
    await this.page.click('a[href*="admin"] span:has-text("Admin")');
    await this.page.locator('h6:has-text("Admin")').waitFor();
  }

  async addUser(employeeId, username, password) {
    await this.page.click('button:has-text("Add")');
    await this.page.waitForTimeout(1000);
    
    await this.page.click('(//div[contains(@class, "oxd-select-wrapper")])[1]');
    await this.page.waitForTimeout(500);
    await this.page.click('//div[@role="option"]//span[text()="Admin"]');
    
    await this.page.fill('input[placeholder="Type for hints..."]', employeeId);
    await this.page.waitForTimeout(2000);
    await this.page.locator('//div[@role="option"]').first().click();
    
    await this.page.click('(//div[contains(@class, "oxd-select-wrapper")])[2]');
    await this.page.waitForTimeout(500);
    await this.page.click('//div[@role="option"]//span[text()="Enabled"]');
    
    await this.page.fill('(//input[@class="oxd-input oxd-input--active"])[2]', username);
    await this.page.fill('(//input[@type="password"])[1]', password);
    await this.page.fill('(//input[@type="password"])[2]', password);
    
    await this.page.click('button[type="submit"]:has-text("Save")');
    await this.page.waitForTimeout(2000);
  }

  async searchUser(username) {
    await this.page.click('button:has-text("Reset")');
    await this.page.waitForTimeout(500);
    await this.page.fill('(//input[@class="oxd-input oxd-input--active"])[2]', username);
    await this.page.click('button[type="submit"]:has-text("Search")');
    await this.page.waitForTimeout(2000);
  }

  async userExists(username) {
    try {
      await this.page.locator('//div[text()="' + username + '"]').waitFor({ timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }

  async editUserRole(username, newRole) {
    await this.searchUser(username);
    await this.page.waitForTimeout(1000);
    await this.page.click('//div[text()="' + username + '"]/ancestor::div[@role="row"]//button[2]');
    await this.page.waitForTimeout(1000);
    
    await this.page.click('(//div[contains(@class, "oxd-select-wrapper")])[1]');
    await this.page.waitForTimeout(500);
    await this.page.click('//div[@role="option"]//span[text()="' + newRole + '"]');
    
    await this.page.click('button[type="submit"]:has-text("Save")');
    await this.page.waitForTimeout(2000);
  }

  async editUserStatus(username, newStatus) {
    await this.searchUser(username);
    await this.page.waitForTimeout(1000);
    await this.page.click('//div[text()="' + username + '"]/ancestor::div[@role="row"]//button[2]');
    await this.page.waitForTimeout(1000);
    
    await this.page.click('(//div[contains(@class, "oxd-select-wrapper")])[2]');
    await this.page.waitForTimeout(500);
    await this.page.click('//div[@role="option"]//span[text()="' + newStatus + '"]');
    
    await this.page.click('button[type="submit"]:has-text("Save")');
    await this.page.waitForTimeout(2000);
  }

  async editUsername(oldUsername, newUsername) {
    await this.searchUser(oldUsername);
    await this.page.waitForTimeout(1000);
    
    await this.page.click('//div[text()="' + oldUsername + '"]/ancestor::div[@role="row"]//button[2]');
    await this.page.waitForTimeout(1000);
    
    await this.page.locator('//div[label[text()="Username"]]/following-sibling::div//input').fill(newUsername);
    
    await this.page.click('button[type="submit"]:has-text("Save")');
    await this.page.waitForTimeout(3000);
  }

  async deleteUser(username) {
    await this.searchUser(username);
    await this.page.waitForTimeout(1000);
    await this.page.click('//div[text()="' + username + '"]/ancestor::div[@role="row"]//button[1]');
    await this.page.waitForTimeout(1000);
    await this.page.click('//button[text()=" Yes, Delete "]');
    await this.page.waitForTimeout(2000);
  }

  async checkSuccessMessage() {
    try {
      await this.page.locator('.oxd-toast--success').waitFor({ timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async checkRequiredErrors() {
    await this.page.click('button:has-text("Add")');
    await this.page.waitForTimeout(1000);
    await this.page.click('button[type="submit"]:has-text("Save")');
    await this.page.waitForTimeout(1000);
    return await this.page.locator('.oxd-input-field-error-message').allTextContents();
  }

  async checkNoRecordsFound() {
    try {
      await this.page.locator('//span[contains(text(), "No Records Found")]').waitFor({ timeout: 2000 });
      return true;
    } catch {
      return false;
    }
  }
}

module.exports = { AdminPage };