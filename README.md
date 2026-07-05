AccuKnox QA Trainee Assignment
About This Project
This is my automation testing assignment for AccuKnox. I have automated 10 test cases for the OrangeHRM demo website using Playwright with JavaScript.

What I Tested
I tested the user management features of OrangeHRM including:

Login functionality

Adding new users

Searching for users

Editing user roles and status

Updating usernames

Deleting users

Form validation

Tools I Used
Playwright version 1.40.0

JavaScript (Node.js)

Page Object Model pattern

Project Setup
What You Need
First, make sure you have Node.js installed on your computer. You can download it from nodejs.org.

Steps to Set Up
Download or clone this project folder

Open terminal and go to the project folder:

text
cd accuknox-playwright
Install the required packages:

text
npm install
Install the browsers needed for testing:

text
npx playwright install
How to Run Tests
Run All Tests
To run all tests and see the browser:

text
npm run test:headed
Run Tests Without Browser
To run tests in the background (headless mode):

text
npm test
Run a Single Test
If you want to test just one case:

text
npx playwright test -g "TC_002" --headed
View the Test Report
After tests finish, you can view the report:

text
npx playwright show-report
My Test Cases
Here are all the tests I created:

Test ID	What It Tests
TC_001	Login and go to Admin page
TC_002	Create a new user
TC_003	Search for a user
TC_004	Change user role
TC_005	Change user status
TC_006	Change username
TC_007	Update multiple user details
TC_008	Delete a user
TC_009	Check deleted user is gone
TC_010	Check form validation works
What I Learned
While working on this project, I had some challenges:

Finding the right element selectors took some time

I had to figure out how to handle the employee ID field

Making sure the employee ID was available for all tests

I fixed these by using beforeAll to create an employee once before all tests start, and using selectors based on labels instead of index numbers.

How to Run
text
npm install
npm run test:headed
