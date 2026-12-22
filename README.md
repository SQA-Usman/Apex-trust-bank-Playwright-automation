# 🏦 Apex Trust Bank – Playwright Automation Framework

### End-to-End Banking Application Test Automation | JavaScript | Playwright | Jenkins CI/CD

---

## 📌 Project Overview

Apex Trust Bank is an end-to-end web application automation project developed using **Playwright with JavaScript**.

The primary objective of this project is to implement a scalable, maintainable, and reusable automation framework to validate critical banking application functionalities through automated UI testing.

The framework follows the **Page Object Model (POM)** design pattern and incorporates reusable methods, centralized locators, data-driven testing, and structured test organization.

The project also integrates Jenkins for Continuous Integration (CI), enabling automated test execution and reporting as part of the development workflow.

**Application Under Test:** [Playwright Banking Application](https://playwrightpad.com/sandbox/banking)

**GitHub Repository:** [Apex Trust Bank – Playwright Automation](https://github.com/SQA-Usman/Apex-trust-bank-Playwright-automation)

---

## 🎯 Project Objectives

- Automate critical banking application workflows.
- Implement a maintainable Page Object Model architecture.
- Validate positive and negative business scenarios.
- Implement data-driven testing for multiple input combinations.
- Improve test reusability and reduce code duplication.
- Integrate automated test execution with Jenkins.
- Generate and publish Playwright HTML test reports.
- Establish a GitHub-based version control and CI workflow.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript (ES6+) | Automation programming language |
| Playwright | Browser automation and E2E testing |
| Node.js | JavaScript runtime |
| Git | Version control |
| GitHub | Source code management |
| Jenkins | Continuous Integration |
| HTML Reporter | Test execution reporting |
| ngrok | Public tunnel for local Jenkins webhook connectivity |

---

## 🏗️ Framework Architecture

The framework follows the Page Object Model (POM), separating test logic, locators, test data, and page interactions.

### Architecture Components

| Component | Responsibility |
|---|---|
| Tests | Test scenarios, execution flow, and assertions |
| Page Objects | Reusable page interactions and methods |
| Locators | Centralized element identification |
| Test Data | Test inputs and expected results |
| Fixtures | Reusable test setup and authenticated sessions |
| Configuration | Browser settings, reporters, retries, and execution settings |

### Architecture Benefits

- Separation of concerns.
- Reusable page methods.
- Centralized locator management.
- Independent test scenarios.
- Easier debugging and maintenance.
- Improved scalability when adding new modules.

---

## 🧪 Automated Test Coverage

The framework focuses on validating major banking application workflows.

### 1. Authentication

- Authentication-related UI workflows.
- Reusable authenticated test fixture.
- Access to protected banking application pages.

### 2. Loan Center

- Loan Center functionality.
- Loan-related UI workflows.
- Validation of application interactions and expected results.

### 3. Customer Support

- Support ticket creation.
- Ticket category selection.
- Subject and ticket information validation.
- Attachment upload functionality.
- Validation of generated ticket ID.
- Verification of submitted ticket information in support history.

### 4. Preferences Management

**Update Profile**
- Update profile information.
- Validate successful profile updates.
- Verify expected UI feedback.

**Update Phone Number**
- Generate dynamic phone numbers for test execution.
- Validate phone number update functionality.
- Verify successful update feedback.

**Update Password**
- Validate successful password updates.
- Validate incorrect current password.
- Validate minimum password length.
- Validate new password and confirmation mismatch.
- Verify success and error messages.

### 5. Negative Testing

The framework incorporates negative scenarios to validate application behavior against invalid inputs and business validation rules.

Examples include:
- Invalid credentials or input values.
- Incorrect existing password.
- Password policy violations.
- Mismatched password confirmation.
- Invalid or incomplete form submissions.

---

## 📊 Data-Driven Testing

The framework uses external test data to execute multiple scenarios through reusable test logic.

Instead of duplicating test methods for different input combinations, test data is maintained separately and consumed by the test specifications.

Example:

```javascript
for (const data of passwordTestData) {

    test(`Update Password - ${data.testCase}`, async ({ authenticatedPage }) => {

        const preferences = new PreferencesPage(authenticatedPage);

        await preferences.updatePassword(
            data.currentPassword,
            data.newPassword,
            data.confirmPassword
        );

        await expect(preferences.passwordUpdateMessage)
            .toHaveText(data.expectedMessage);
    });
}
```

**Benefits:**
- Reduced code duplication.
- Improved test maintainability.
- Easy addition of new test scenarios.
- Consistent validation across different test inputs.

---

## ⚙️ CI/CD Integration – Jenkins

The project integrates Jenkins to automate Playwright test execution.

The CI pipeline is designed to execute automated tests and generate test execution artifacts.

### CI Pipeline Workflow

1. Developer creates a feature branch.
2. Automation changes are committed and pushed to GitHub.
3. A Pull Request is created to merge changes into `main`.
4. GitHub webhook triggers Jenkins after the merge.
5. Jenkins checks out the latest source code.
6. Dependencies are installed.
7. Chromium browser is installed.
8. Playwright test suite is executed.
9. Test reports and execution artifacts are archived.

### Jenkins Pipeline Stages

| Stage | Description |
|---|---|
| Checkout | Retrieve source code from GitHub |
| Environment Setup | Configure Node.js environment |
| Dependency Installation | Execute `npm ci` |
| Browser Installation | Install Playwright Chromium |
| Test Execution | Execute automated test suite |
| Report Publishing | Archive and publish test reports |

### Pipeline Commands

```bash
npm ci

npx playwright install chromium

npm test
```

### GitHub Webhook Integration

GitHub webhook integration is used to notify Jenkins about repository changes.

Since Jenkins runs locally, ngrok provides a public endpoint to forward incoming webhook requests to the local Jenkins server.

This enables the GitHub-to-Jenkins integration without requiring a publicly hosted Jenkins server.

---

## 📈 Test Reporting

Playwright HTML Reporter is used to provide detailed test execution results.

The reports help identify:

- Passed test cases.
- Failed test cases.
- Execution errors.
- Test execution details.
- Failure screenshots.
- Execution traces when configured.

The Jenkins pipeline is configured to archive test execution artifacts and publish the HTML report.

---

## 📁 Complete Project Structure

```text
APEX-TRUST-BANK-PLAYWRIGHT-AUTOMATION/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── .playwright-mcp/
│   └── Browser debugging logs and snapshots
│
├── fixtures/
│   └── authFixture.js
│
├── locators/
│   ├── AccountSummaryLocators.js
│   ├── CardControlLocators.js
│   ├── CustomerSupportLocators.js
│   ├── FundsTransferLocators.js
│   ├── LoanCenterLocators.js
│   ├── LoginLocators.js
│   └── PreferencesLocators.js
│
├── pages/
│   ├── 1_BasePage.js
│   ├── AccountSummaryPage.js
│   ├── CardsControlPage.js
│   ├── CustomerSupportPage.js
│   ├── FundsTrasnferPage.js
│   ├── LoanCenterPage.js
│   ├── LoginPage.js
│   └── PreferencesPage.js
│
├── testdata/
│   ├── files/
│   │   └── sample.pdf
│   ├── calculateEMI.js
│   ├── loanApplications.js
│   ├── preferencesData.js
│   ├── supportTicket.js
│   └── users.js
│
├── tests/
│   ├── AccountSummary/
│   │   └── accountSummary.spec.js
│   │
│   ├── CardControl/
│   │   └── CardsControl.spec.js
│   │
│   ├── CustomerSupport/
│   │   └── SupportTicket.spec.js
│   │
│   ├── FundsTransfer/
│   │   ├── Benficiary.spec.js
│   │   └── Transaction.spec.js
│   │
│   ├── LoanCenter/
│   │   ├── ApplyLoan.spec.js
│   │   └── EMICalculator.spec.js
│   │
│   ├── Login/
│   │   └── Login.spec.js
│   │
│   └── Preferences/
│       ├── UpdatePassword.spec.js
│       └── UpdateProfile.spec.js
│
├── utils/
│   ├── emiCalculations.js
│   └── getExpectedLoanStatus.js
│
├── playwright-report/
│
├── test-results/
│
├── AGENTS.md
├── Jenkinsfile
├── package.json
├── package-lock.json
├── playwright.config.js
├── .gitignore
└── README.md
```

### 📂 Directory Responsibilities

| Directory / File | Responsibility |
|---|---|
| `.github/workflows/` | GitHub Actions workflow configuration |
| `.playwright-mcp/` | Playwright MCP debugging logs and snapshots |
| `fixtures/` | Reusable authentication fixtures |
| `locators/` | Centralized page element locators |
| `pages/` | Page Object Model classes and reusable interactions |
| `testdata/` | External test data and input datasets |
| `testdata/files/` | Files used in upload scenarios |
| `tests/` | Organized functional test specifications |
| `utils/` | Reusable calculation and business logic utilities |
| `playwright-report/` | Generated Playwright HTML report |
| `test-results/` | Test execution results and metadata |

### ⚙️ Root Configuration Files

| File | Purpose |
|---|---|
| `playwright.config.js` | Playwright test configuration |
| `Jenkinsfile` | Jenkins CI pipeline definition |
| `package.json` | Project dependencies and npm scripts |
| `package-lock.json` | Dependency version locking |
| `AGENTS.md` | Project-specific agent instructions |
| `.gitignore` | Files and folders excluded from Git tracking |
| `README.md` | Project documentation |

## 🚀 Getting Started

Follow these steps to run the automation framework locally.

### Prerequisites

Install the following:

- Node.js 22 or compatible supported version.
- npm.
- Git.
- Visual Studio Code (recommended).

### 1. Clone the Repository

```bash
git clone https://github.com/SQA-Usman/Apex-trust-bank-Playwright-automation.git
```

### 2. Navigate to the Project

```bash
cd Apex-trust-bank-Playwright-automation
```

### 3. Install Dependencies

```bash
npm ci
```

### 4. Install Playwright Chromium

```bash
npx playwright install chromium
```

### 5. Execute Automated Tests

```bash
npm test
```

### 6. View HTML Report

After test execution:

```bash
npx playwright show-report
```

---

## 🔧 Playwright Configuration

The framework uses Playwright configuration to manage test execution behavior.

Configuration includes:

- Test directory configuration.
- Chromium browser execution.
- Headless browser execution.
- HTML reporting.
- Screenshots on test failure.
- Trace collection on failure.
- CI-specific retry configuration.
- Single-worker execution in CI.
- Prevention of accidental focused tests in CI.

---

## 🔄 Git Workflow

The project follows a feature-branch-based development workflow.

```text
main
 │
 ├── feature/jenkins-ci
 │
 ├── feature/support-ticket-category-tests
 │
 └── feature/preferences-page
```

Development changes are implemented in separate feature branches and integrated into `main` through Pull Requests.

This approach supports controlled integration and keeps the main branch organized.

---

## 💡 Key Engineering Practices

- Page Object Model (POM).
- Reusable page interaction methods.
- Centralized locator management.
- Data-driven test execution.
- Positive and negative testing.
- Reusable authentication fixtures.
- Explicit assertions.
- Dynamic test data generation.
- Git-based feature branching.
- Jenkins CI integration.
- Automated HTML reporting.

---

## 🔮 Future Enhancements

Potential improvements for future iterations:

- Expand API testing coverage.
- Integrate database validation.
- Implement additional end-to-end banking workflows.
- Add cross-browser execution.
- Integrate automated test execution with Pull Request validation.
- Improve test data management.
- Introduce AI-assisted test case generation and failure analysis.
- Expand CI reporting and test trend analysis.

---

## 👨‍💻 Author

**Muhammad Usman Saleem**

Software QA Engineer | Automation Testing | Playwright | JavaScript | API Testing

Focused on building reliable, maintainable, and scalable software quality automation solutions.

**GitHub:** [SQA-Usman](https://github.com/SQA-Usman)

---

## ⭐ Project Feedback

If you find this project useful, feel free to explore the repository, review the automation implementation, and share feedback.

Quality is not just about finding defects; it's about building confidence in every release.
