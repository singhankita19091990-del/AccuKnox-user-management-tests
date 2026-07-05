class PimPage {
  constructor(page) {
    this.page = page;
    this.employeeId = '';
  }

  async addEmployee(firstName, lastName) {
    await this.page.click('a[href*="pim"] span:has-text("PIM")');
    await this.page.waitForTimeout(1000);
    
    await this.page.click('button:has-text("Add")');
    await this.page.waitForTimeout(1000);
    
    await this.page.fill('input[name="firstName"]', firstName);
    await this.page.fill('input[name="lastName"]', lastName);
    
    this.employeeId = Math.floor(Math.random() * 900000 + 100000).toString();
    await this.page.fill('//label[text()="Employee Id"]/parent::div/following-sibling::div//input', this.employeeId);
    
    await this.page.click('button[type="submit"]:has-text("Save")');
    await this.page.waitForTimeout(3000);
    
    console.log('Employee created: ' + firstName + ' ' + lastName);
    console.log('Employee ID: ' + this.employeeId);
    
    return firstName + ' ' + lastName;
  }
}

module.exports = { PimPage };