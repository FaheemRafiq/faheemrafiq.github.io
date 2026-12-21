// Checks the built site (dist/) for required and forbidden text.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";

const SITE = "https://faheemrafiq.github.io";
const required = [
	"Faheem Rafiq",
	"PushWarden",
	"VymoPay",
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
];
// No real phone digits are stored here: phone numbers are caught by pattern.
const forbidden = ["Aria", "perfect-brew", "faheemrafiq.dev", ">Shipped<", ">In production<", "must not lose money", "permission guard", "Permission guard", "uarantine", "ed25519", "Wails", "force-push", "Query check", "Role check", "role-based", "MongoDB database", "idempotency", "dead-letter", "Key Management Service", "AES-256", "deposit addresses", "SWIFT", "ledger", "Ledger", "Vymo Bot", "inside Telegram", "entirely inside", "EU/US", "time-zone overlap"];
const phonePatterns = [/(?:\+?\s*\(?92\)?|\b0)[\s().-]*3(?:[\s().-]*\d){9}/];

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
const flowCount = html ? (html.match(/<(?:ol|ul)[^>]*class="[^"]*\bflow\b/g) || []).length : 0;
if (flowCount !== 3) failures.push(`expected exactly 3 flow maps, found ${flowCount}`);

if (html) {
	const count = (re) => (html.match(re) || []).length;
	if (count(/<h1[\s>]/g) !== 1) failures.push("page must have exactly one <h1>");
	if (!/<h1[^>]*>\s*Faheem Rafiq\s*<\/h1>/.test(html)) failures.push("the <h1> must be the name: Faheem Rafiq");
	if (html.includes("<script")) failures.push("page must not ship any <script>");
	const main = html.indexOf("<main"), mainEnd = html.indexOf("</main>");
	for (const id of ["top", "contact"]) {
		const at = html.indexOf(`id="${id}"`);
		if (main < 0 || at < main || at > mainEnd) failures.push(`#${id} must be inside <main>`);
	}
	if (!/<footer[\s>]/.test(html)) failures.push("page needs a <footer>");
	for (const name of ["PushWarden", "VymoPay", "AI Support Agent"])
		if (!new RegExp(`<h3[^>]*>\\s*${name}`).test(html)) failures.push(`case file name must be an <h3>: ${name}`);
	const lists = html.match(/<(?:ul|ol)\b[^>]*>/g) || [];
	const bare = lists.filter((t) => !t.includes('role="list"'));
	if (bare.length) failures.push(`${bare.length} list(s) without role="list" (CSS removes list style)`);
	for (const [, id] of html.matchAll(/href="#([a-z-]+)"/g))
		if (!html.includes(`id="${id}"`)) failures.push(`link target missing: #${id}`);
}

// Phone patterns must not appear anywhere in the source either.
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(`${d}/${f}`).isDirectory() ? walk(`${d}/${f}`) : [`${d}/${f}`]));
for (const f of walk("src"))
	for (const re of phonePatterns) if (re.test(readFileSync(f, "utf8"))) failures.push(`phone number pattern in ${f}`);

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
