import { ProductScraper } from "./scrapers/productScraper";
import { exportJSON } from "./utils/export";

const URL = "https://www.amazon.com/s?k=mechanical+keyboards";

async function main() {
  console.log("🤖 Scraper bot starting...\n");

  const scraper = new ProductScraper();

  try {
    const products = await scraper.scrape(URL);
    exportJSON(products as unknown as Record<string, unknown>[], "products");

    console.log("\n✅ Done! Check your output/products.json file.");
  } catch (error) {
    console.error("❌ Scraper failed:", error);
    await scraper.close();
    process.exit(1);
  }
}

main();