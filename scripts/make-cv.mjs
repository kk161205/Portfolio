// Prints cv.html to public/Kushagra_Kulshrestha_CV.pdf. Needs Playwright: npm i -g playwright
import { createRequire } from "node:module";
import { createServer } from "vite";

const { chromium } = createRequire(import.meta.url)("playwright");
const server = await (await createServer({ server: { port: 5199 } })).listen();
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("http://localhost:5199/cv.html", { waitUntil: "networkidle" });
await page.waitForSelector("h1");
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: "public/Kushagra_Kulshrestha_CV.pdf", preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();
await server.close();
