import { Page, expect } from '@playwright/test';

export class GithubPage {
  readonly page: Page;
  readonly locators: any;

  constructor(page: Page) {
    this.page = page;

    this.locators = {
      avatarIcon: "//img[contains(@class, 'avatar circle')]",
      signOutDropdown: "//span[text()='Sign out']",
      signOutButton: "//input[@name='commit' and @value='Sign out']",
      homeTitle: "//h1[text()='The future of building happens together']",
      searchButton: "//button[@data-target='qbsearch-input.inputButton']",
      searchInput: "//input[@id='query-builder-test']",
      searchResult: "//span[text()='microsoft/']//em[text()='TypeScript']",
      repoCodeTab: "//nav[@aria-label='Repository']//span[@data-content='Code']",
      repoIssuesTab: "//nav[@aria-label='Repository']//span[@data-content='Issues']",
      repoPRTab: "//nav[@aria-label='Repository']//span[@data-content='Pull requests']",
      repoActionsTab: "//nav[@aria-label='Repository']//span[@data-content='Actions']",
      repoProjectsTab: "//nav[@aria-label='Repository']//span[@data-content='Projects']",
      repoSecurityTab: "//nav[@aria-label='Repository']//span[@data-content='Security']",
      repoInsightsTab: "//nav[@aria-label='Repository']//span[@data-content='Insights']",
      repoModelsTab: "//nav[@aria-label='Repository']//span[@data-content='Models']",
      newRepoButton: "//span[@class='Button-label'][text()='New']",
      createRepoHeader: "//h1[text()='Create a new repository']",
      repoNameInput: "//input[@id='repository-name-input']",
      repoDescInput: "//input[@name='Description']",
      repoAvailableMsg: "//span[@id='RepoNameInput-is-available']",
      createRepoButton: "//span[text()='Create repository']",
      newIssueButton: "//span[text()='New issue']",
      labelsFilter: "//div[contains(@class, 'SearchBar-module__gap8--tZi0W')]//span[text()='Labels']",
      milestonesFilter: "//div[contains(@class, 'SearchBar-module__gap8--tZi0W')]//span[text()='Milestones']",
      newPRButton: "//span[text()='New pull request']",
      actionsHeader: "//h2[text()='Actions']",
      projectItem: "//a[text()='PR Backlog']",
      languagesHeading: "//h3[text()='Languages']",
    };
  }

  async goto() {
    await this.page.goto(process.env.BASE_URL!);
  }

  async repoSearchValidation() {
    await this.page.waitForSelector(this.locators.searchButton);
    await this.page.click(this.locators.searchButton);
    await this.page.fill(this.locators.searchInput, 'TypeScript');
    await this.page.locator(this.locators.searchInput).press('Enter');
    await expect(this.page.locator(this.locators.searchResult)).toBeVisible();
  }

  async repositoryValidation() {
    await this.page.click(this.locators.searchResult);
    await expect(this.page.locator(this.locators.repoCodeTab)).toBeVisible();
    await expect(this.page.locator(this.locators.repoIssuesTab)).toBeVisible();
    await expect(this.page.locator(this.locators.repoPRTab)).toBeVisible();
    await expect(this.page.locator(this.locators.repoActionsTab)).toBeVisible();
    await expect(this.page.locator(this.locators.repoModelsTab)).toBeVisible();
    await expect(this.page.locator(this.locators.repoSecurityTab)).toBeVisible();
    await expect(this.page.locator(this.locators.repoInsightsTab)).toBeVisible();
  }

  async newRepoCreation() {
    await this.goto();
    const newButton = this.page.locator(this.locators.newRepoButton).first();
    await newButton.click();
    await expect(this.page.locator(this.locators.createRepoHeader)).toBeVisible();

    const uniqueNumber = Date.now();
    const repoName = `LtiDemo${uniqueNumber}`;

    await this.page.locator(this.locators.repoNameInput).fill(repoName);
    await this.page.locator(this.locators.repoDescInput).fill(`Demo Repo testing ${uniqueNumber}`);
    await this.page.waitForSelector(this.locators.repoAvailableMsg);
    await this.page.waitForSelector(this.locators.createRepoButton, { timeout: 1000 });
    await this.page.locator(this.locators.createRepoButton).click();

    await expect(this.page.locator(`//a[text()='${repoName}']`)).toBeVisible();
  }

  async issuesPageValidation() {
    await this.page.click(this.locators.searchResult);
    await this.page.click(this.locators.repoIssuesTab);
    await this.page.waitForSelector(this.locators.newIssueButton);
    await expect(this.page.locator(this.locators.newIssueButton)).toBeVisible();
    await expect(this.page.locator(this.locators.labelsFilter)).toBeVisible();
    await expect(this.page.locator(this.locators.milestonesFilter)).toBeVisible();
  }

  async pullRequestPageValidation() {
    await this.page.click(this.locators.searchResult);
    await this.page.click(this.locators.repoPRTab);
    await this.page.waitForSelector(this.locators.newPRButton);
    await expect(this.page.locator(this.locators.newPRButton)).toBeVisible();
  }

  async actionsPageValidation() {
    await this.page.click(this.locators.searchResult);
    await this.page.click(this.locators.repoActionsTab);
    await this.page.waitForSelector(this.locators.actionsHeader);
    await expect(this.page.locator(this.locators.actionsHeader)).toBeVisible();
  }

  async projectPageValidation() {
    await this.page.click(this.locators.searchResult);
    await this.page.click(this.locators.repoProjectsTab);
    await expect(this.page.locator(this.locators.projectItem)).toBeVisible();
  }

  async languageTabValidation() {
    await expect(this.page.locator(this.locators.languagesHeading)).toBeVisible();
  }

  async signOutValidation() {
    await this.page.waitForTimeout(2000);
    await this.page.waitForSelector(this.locators.avatarIcon);
    await this.page.click(this.locators.avatarIcon);
    await this.page.click(this.locators.signOutDropdown);
    await this.page.click(this.locators.signOutButton);
    await this.page.waitForSelector(this.locators.homeTitle);
    await expect(this.page.locator(this.locators.homeTitle)).toBeVisible();
  }
}
