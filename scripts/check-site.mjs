// Checks the built site (dist/) for required and forbidden text.
import { existsSync, readdirSync, readFileSync } from "node:fs";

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
	"What I do",
	"Experience",
	"Technologies",
	"How I think",
	"Read-only by default",
	"permission guard",
	"idempotency key",
	"Quarantine",
];
// No real phone digits are stored here: phone numbers are caught by pattern.
const forbidden = ["Aria", "perfect-brew", "faheemrafiq.dev", ">Shipped<", ">In production<"];
const phonePatterns = [/\+?92[\s-]?3\d\d[\s-]?\d{7}/, /\b0?3\d\d[\s-]?\d{7}\b/];

const failures = [];
const read = (p) => (existsSync(p) ? readFileSync(p, "utf8") : null);

const html = read("dist/index.html");
if (html === null) failures.push("dist/index.html is missing (run the build first)");
else {
	for (const s of required) if (!html.includes(s)) failures.push(`missing text: ${s}`);
	for (const s of forbidden) if (html.includes(s)) failures.push(`forbidden text found: ${s}`);
	for (const re of phonePatterns) if (re.test(html)) failures.push(`phone number pattern found: ${re}`);
}

// Every case file needs a flow map (an ordered list with class "flow").
const flowCount = html ? (html.match(/<ol[^>]*class="[^"]*\bflow\b/g) || []).length : 0;
if (flowCount < 3) failures.push(`expected at least 3 flow maps, found ${flowCount}`);

// Links must look like links: the base style for <a> must underline them.
const cssDir = "dist/_astro";
const css = existsSync(cssDir)
	? readdirSync(cssDir).filter((f) => f.endsWith(".css")).map((f) => readFileSync(`${cssDir}/${f}`, "utf8")).join("\n")
	: "";
if (!/(?:^|[,}])a\{[^}]*text-decoration(?:-line)?:underline/.test(css))
	failures.push("links are not underlined by default (base style for <a>)");
const robots = read("dist/robots.txt");
if (!robots || !robots.includes(`${SITE}/sitemap-index.xml`))
	failures.push("robots.txt must point to the github.io sitemap");

if (failures.length) {
	console.error("FAIL\n- " + failures.join("\n- "));
	process.exit(1);
}
console.log("OK: site checks passed");
