// Checks the built site (dist/) for required and forbidden text.
import { existsSync, readFileSync } from "node:fs";

const SITE = "https://faheemrafiq.github.io";
const required = [
	"Faheem Rafiq",
	"PushWarden",
	"Vymo Bot",
	"Cardholder",
	"Quikipay",
	"Aconomy",
	"University of the Punjab",
	"faheemrafiqdev@gmail.com",
	'lang="en"',
	"og:title",
	'name="description"',
];
const forbidden = ["301 4670131", "Aria", "perfect-brew", "faheemrafiq.dev"];

const failures = [];
const read = (p) => (existsSync(p) ? readFileSync(p, "utf8") : null);

const html = read("dist/index.html");
if (html === null) failures.push("dist/index.html is missing (run the build first)");
else {
	for (const s of required) if (!html.includes(s)) failures.push(`missing text: ${s}`);
	for (const s of forbidden) if (html.includes(s)) failures.push(`forbidden text found: ${s}`);
}
const robots = read("dist/robots.txt");
if (!robots || !robots.includes(`${SITE}/sitemap-index.xml`))
	failures.push("robots.txt must point to the github.io sitemap");

if (failures.length) {
	console.error("FAIL\n- " + failures.join("\n- "));
	process.exit(1);
}
console.log("OK: site checks passed");
