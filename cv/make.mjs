// Turns cv.md into the PDF and DOCX in src/. Run locally: node cv/make.mjs (needs pandoc and Playwright).
import { execFileSync } from "node:child_process";
import { writeFileSync, copyFileSync } from "node:fs";
import { createRequire } from "node:module";
const here = new URL(".", import.meta.url).pathname;
const body = execFileSync("pandoc", [here + "cv.md", "-f", "markdown", "-t", "html"]).toString();
const css = `@page{size:A4;margin:14mm 16mm 13mm}
*{box-sizing:border-box}body{font-family:Carlito,Calibri,Arial,sans-serif;font-size:10.2pt;line-height:1.38;color:#111;margin:0}
h1{font-size:21pt;font-weight:700;letter-spacing:-.02em;margin:0 0 2pt}
h1+p{font-size:11pt;margin:0 0 3pt}h1+p strong{font-weight:600;color:#a4501c}
h1+p+p{margin:0 0 10pt;color:#333}
h2{font-size:10pt;font-weight:700;text-transform:uppercase;letter-spacing:.08em;border-bottom:1px solid #111;padding-bottom:2pt;margin:12pt 0 6pt}
h3{font-size:10.4pt;font-weight:700;margin:9pt 0 0;break-after:avoid}
h3+p{margin:0 0 3pt;color:#444;font-size:9.2pt}
ul{margin:2pt 0 0;padding-left:13pt}li{margin:0 0 2.2pt}p{margin:0 0 4pt}a{color:inherit;text-decoration:none}`;
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Marcelo Porto Jr · Senior Product Designer · CV</title><style>${css}</style></head><body>${body}</body></html>`;
writeFileSync(here + "cv.html", html);
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const b = await chromium.launch(); const p = await b.newPage();
await p.setContent(html, { waitUntil: "load" });
await p.pdf({ path: here + "../src/Marcelo_Porto_CV.pdf", format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
await b.close();
execFileSync("pandoc", [here + "cv.md", "-o", here + "../src/Marcelo_Porto_CV.docx"]);
copyFileSync(here + "cv.md", here + "../src/cv.md");
console.log("CV: PDF, DOCX and Markdown written to src/");
