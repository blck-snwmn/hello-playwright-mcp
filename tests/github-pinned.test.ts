import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { chromium, type Browser, type Page } from 'playwright'

describe('GitHub Profile Tests', () => {
  let browser: Browser
  let page: Page

  beforeAll(async () => {
    browser = await chromium.launch()
    page = await browser.newPage()
  })

  afterAll(async () => {
    await browser.close()
  })

  it('should have correct pinned repositories', async () => {
    // Navigate to specific user profile
    await page.goto('https://github.com/blck-snwmn', { waitUntil: 'domcontentloaded' })

    // Wait for the pinned repositories section to be loaded
    // Use a more robust selector for the container of pinned items
    const pinnedSectionSelector = 'div.js-pinned-items-reorder-container';
    await page.waitForSelector(pinnedSectionSelector, { timeout: 60000 })

    // Get pinned repositories using a more specific selector
    const pinnedRepos = await page.$$eval(`${pinnedSectionSelector} ol.js-pinned-items-reorder-list > li a.Link`, (links) => {
        return links.map(link => {
            const href = link.getAttribute('href') || '';
            // Extract repo name from href like /blck-snwmn/repo-name
            const name = href.split('/').pop() || '';
            return {
                url: href,
                name: name
            };
        });
    });
    
    // Verify the pinned repositories
    const expectedRepos = [
      'toyaes',
      'toychacha',
      'protowirers',
      'proxymitm',
      'minego',
      'slackworker' // Reverted back to slackworker
    ]
    
    // Verify the number of pinned repositories
    expect(pinnedRepos).toHaveLength(expectedRepos.length)

    // Verify the name and URL of each pinned repository
    const actualRepoNames = pinnedRepos.map(repo => repo.name);
    expect(actualRepoNames.sort()).toEqual(expectedRepos.sort()); // Order might change, so sort both

    // Optionally, verify URLs if needed, adjusting for potential base URL changes
    // expectedRepos.forEach(expectedName => {
    //   const repo = pinnedRepos.find(r => r.name === expectedName);
    //   expect(repo).toBeDefined();
    //   expect(repo?.url).toBe(`/blck-snwmn/${expectedName}`);
    // });
  }, 60000) // タイムアウトを60秒に設定
}) 