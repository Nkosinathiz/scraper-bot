import { BaseScraper } from "./baseScraper";

export interface Product {
  title: string | null;
  price: string | null;
  rating: string | null;
  link: string | null;
}

export class ProductScraper extends BaseScraper {
  async scrape(url: string): Promise<Product[]> {
    await this.init();

    console.log(`🌐 Visiting: ${url}`);
    await this.page!.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });

    console.log("⏳ Waiting for products to load...");
    await this.page!.waitForSelector(".s-main-slot", { timeout: 15000 });

    const products = await this.page!.evaluate(() => {
      const items = document.querySelectorAll(".s-result-item[data-asin]");

      return Array.from(items).map((el) => ({
        title: el.querySelector("h2 span")?.textContent?.trim() ?? null,
        price: el.querySelector(".a-price .a-offscreen")?.textContent?.trim() ?? null,
        rating: el.querySelector(".a-icon-alt")?.textContent?.trim() ?? null,
        link: el.querySelector("h2 a")
          ? "https://www.amazon.com" + el.querySelector("h2 a")?.getAttribute("href")
          : null,
      }));
    });

    const filtered = products.filter((p) => p.title !== null);
    console.log(`✅ Scraped ${filtered.length} products`);

    await this.close();
    return filtered;
  }
}