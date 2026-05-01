import fs from "fs";
import path from "path";

export function exportJSON(data: Record<string, unknown>[], filename: string): void {
  const outputDir = path.resolve(__dirname, "../../output");

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const filePath = path.join(outputDir, `${filename}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");

  console.log(`💾 Saved ${data.length} records → output/${filename}.json`);
}