import { Browser, Page, chromium } from "playwright";

export abstract class BaseScraper {
  protected browser: Browser | null = null;
  protected page: Page | null = null;

  async init() {
    this.browser = await chromium.launch({
      headless: false,
      slowMo: 50,
    });

    const context = await this.browser.newContext({
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
      viewport: { width: 1280, height: 800 },
      locale: "en-US",
    });

    this.page = await context.newPage();
  }

  abstract scrape(url: string): Promise<unknown[]>;

  async close() {
    await this.browser?.close();
  }
}