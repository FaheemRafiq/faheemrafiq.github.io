// All site text comes from this file (source: Faheem_Rafiq_Remote.pdf, Dec 2026).

export type Job = {
	role: string;
	company: string;
	years: string;
	place: string;
	points: string[];
};

export type Flow = {
	title: string;
	/** true = steps happen in order (arrows); false = parts of a system (no arrows) */
	sequence: boolean;
	steps: { label: string; note?: string }[];
};

export type Project = {
	headline?: string;
	flows?: Flow[];
	no: string;
	name: string;
	kind: string;
	stack: string[];
	stamp?: string;
	points: string[];
	url?: string;
};

export type SkillGroup = { label: string; items: string[] };
export type Contact = { email: string; github: string; linkedin: string };
export type Education = {
	degree: string;
	school: string;
	years: string;
	place: string;
	note: string;
};

export const profile = {
	name: "Faheem Rafiq",
	headline: "Full-stack engineer for systems that must not lose money.",
	role: "Full-Stack Engineer · Node.js, TypeScript, AI",
	place: "Lahore, Pakistan",
	availability: "Open to remote (EU/US time-zone overlap)",
	summary:
		"Full-stack engineer with 3+ years of experience building production web applications in Node.js/TypeScript (NestJS, Express), Go and PHP/Laravel, now focused on shipping LLM features that do real work. Team Lead on Vymo Bot, a crypto platform inside Telegram: built its NestJS AML and SWIFT services and its Go Key Management Service (KMS) and ledger. Built an AI support agent on the Claude Agent SDK, real-time voice AI on OpenAI's Realtime API, and PushWarden, a Go malware-protection tool my team uses daily. Strong security habits: key management, access control, read-only AI data access and secrets handling.",
};

export const work: Job[] = [
	{
		role: "Full Stack Developer & Team Lead",
		company: "ERS Tech",
		years: "2023 – present",
		place: "Lahore, Pakistan",
		points: [
			"Team Lead for Vymo Bot, a crypto platform inside Telegram (wallets, exchange, staking, AML checks); guided up to 2 developers.",
			"Built the Key Management Service (KMS, envelope encryption with AES-256-GCM) and the ledger service in Go, and the AML and SWIFT check services in NestJS.",
			"Maintained Cardholder (Laravel, React.js), which converts crypto to USD to load user-issued Visa cards.",
			"Managed 40+ frontend projects on a Laravel backend, improving performance by 25% through query optimization and caching, and cutting API response time by 20%.",
			"Promoted to Full Stack Developer in two months; mentored 3 junior developers.",
		],
	},
];

export const projects: Project[] = [
	{
		no: "01",
		name: "PushWarden",
		headline: "A malware campaign hit our repositories. I built the tool that cleaned them.",
		flows: [
			{
				title: "How it protects a machine",
				sequence: true,
				steps: [
					{ label: "Watch files and processes", note: "real time" },
					{ label: "Match 7 malware families" },
					{ label: "Quarantine", note: "one-command restore" },
					{ label: "Clean every infected GitHub branch", note: "no force-push" },
					{ label: "Signed updates", note: "ed25519, SHA-256" },
				],
			},
		],
		kind: "Developer malware protection",
		stack: ["Go", "Wails", "React", "Linux", "macOS", "Windows"],
		stamp: "Used daily by my team",
		points: [
			"Built after PolinRider, an obfuscated JavaScript malware campaign, infected our company's repositories; it removed the infection and my team now uses it daily.",
			"A single Go binary for Linux, macOS and Windows (desktop app in Wails and React): real-time file and process monitoring, GitHub-wide cleanup of every infected branch without force-pushing, quarantine with one-command restore, and signed updates (ed25519, SHA-256).",
			"Covers 7 malware families with 200+ automated tests and zero high-severity false alarms across ~255,000 files in 500+ real projects.",
		],
	},
	{
		no: "02",
		name: "Vymo Bot / VymoPay",
		headline: "A full crypto platform that lives inside Telegram.",
		flows: [
			{
				title: "Main parts",
				sequence: false,
				steps: [
					{ label: "Node.js backend", note: "Express, NestJS" },
					{ label: "Key Management Service", note: "Go, AES-256-GCM" },
					{ label: "Ledger", note: "Go" },
					{ label: "AML and SWIFT checks", note: "NestJS" },
				],
			},
			{
				title: "A withdrawal, exactly once",
				sequence: true,
				steps: [
					{ label: "Withdrawal request" },
					{ label: "Idempotency key", note: "same key, same result" },
					{ label: "MongoDB transaction" },
					{ label: "Queue job", note: "BullMQ" },
					{ label: "Retry, then dead-letter queue", note: "if it keeps failing" },
				],
			},
		],
		kind: "Telegram crypto platform (Team Lead)",
		stack: ["Node.js", "NestJS", "Go", "MongoDB", "Redis"],
		stamp: "Team Lead",
		points: [
			"Lead development of an all-in-one digital asset platform built entirely inside Telegram: multi-currency wallets with up to 500 deposit addresses per asset, automatic conversion to stablecoins, market and limit orders, crypto-backed loans, staking and AML risk checks.",
			"Built the backend in Node.js (Express, NestJS) with Go services for the KMS and ledger.",
			"Exactly-once withdrawals (MongoDB transactions, idempotency keys); BullMQ retries and dead-letter queues.",
			"Manage the project's code development and guide up to 2 developers.",
		],
	},
	{
		no: "03",
		name: "AI Support Agent",
		headline: "An AI support agent with read-only access and a guard on every tool call.",
		flows: [
			{
				title: "From question to answer",
				sequence: true,
				steps: [
					{ label: "Question on Telegram" },
					{ label: "Role check", note: "owner, staff or client" },
					{ label: "Permission guard", note: "on every tool call" },
					{ label: "Query check", note: "collections, operators, row and time limits" },
					{ label: "Read-only data", note: "MongoDB and codebase" },
					{ label: "Answer", note: "clients see only their own rows" },
				],
			},
		],
		kind: "Telegram",
		stack: ["Claude Agent SDK", "TypeScript", "MongoDB", "PostgreSQL", "Telegram Bot API"],
		stamp: "Built and run",
		points: [
			"Built and run a custom AI agent that answers staff and client questions on Telegram using read-only access to the MongoDB database and codebase, with role-based permissions (owner, staff, client).",
			"Every tool call passes a permission guard; model-written MongoDB queries are validated (allowed collections, stages and operators, row and time limits), and each client only sees their own rows.",
		],
	},
	{
		no: "04",
		name: "Real-time Voice AI",
		kind: "OpenAI Realtime API",
		stack: ["WebRTC", "TypeScript", "NestJS"],
		points: [
			"Voice calls with an AI assistant over WebRTC; debugged NAT and ICE (STUN/TURN) connection failures.",
		],
	},
	{
		no: "05",
		name: "Cardholder",
		kind: "Laravel & React.js",
		stack: ["Laravel", "React.js"],
		stamp: "Maintained",
		points: [
			"Maintained and enhanced a platform that converts cryptocurrency into US dollars by loading user-issued Visa cards, ensuring secure and efficient transactions.",
		],
	},
	{
		no: "06",
		name: "Quikipay",
		kind: "Laravel",
		stack: ["Laravel", "Blade", "Passkeys"],
		stamp: "Integrated",
		points: [
			"Integrated Passkey authentication into the secure payment platform QuikiPay using Laravel and Blade templating, enhancing user security and reducing login vulnerabilities.",
		],
	},
	{
		no: "07",
		name: "Aconomy.com",
		kind: "Cryptocurrency banking module",
		stack: ["Next.js", "Node.js"],
		points: ["Built parts of the crypto banking section in Next.js and Node.js."],
	},
];

export const skills: SkillGroup[] = [
	{ label: "Backend", items: ["Node.js", "TypeScript", "NestJS", "Express", "Go", "PHP/Laravel", "REST APIs"] },
	{ label: "Frontend", items: ["React.js", "Next.js", "Vue.js", "TailwindCSS", "Material UI", "Shadcn", "Redux", "Zustand"] },
	{ label: "Database", items: ["PostgreSQL", "MongoDB", "MySQL/MariaDB", "Redis", "Indexing and query optimization"] },
	{ label: "Queues & Testing", items: ["BullMQ", "Jest", "Vitest"] },
	{ label: "AI", items: ["Claude Agent SDK", "OpenAI API", "Realtime API", "LLM tool calling", "AI agents", "Prompt engineering"] },
	{ label: "Security", items: ["Malware detection and removal", "Key management (KMS)", "Access control", "Secrets handling", "AML checks"] },
	{ label: "Tools", items: ["Git", "GitHub", "Linux", "Docker", "AWS / GCP"] },
];

export const education: Education = {
	degree: "BS-IT (Information Technology)",
	school: "University of the Punjab",
	years: "2019 – Dec 2023",
	place: "Lahore, Pakistan",
	note: "Completed a 7th-semester internship on real-world software projects.",
};

export const contact: Contact = {
	email: "faheemrafiqdev@gmail.com",
	github: "https://github.com/FaheemRafiq",
	linkedin: "https://www.linkedin.com/in/faheem-khan-214909182",
};

export type DoingCard = { title: string; text: string; tags: string[] };

export const doing: DoingCard[] = [
	{
		title: "Backend systems",
		text: "Production APIs and services in Node.js and TypeScript (NestJS, Express), Go and PHP/Laravel.",
		tags: ["Node.js", "NestJS", "Go", "Laravel"],
	},
	{
		title: "Crypto and payments",
		text: "Wallets, a ledger, key management and AML checks for crypto and card platforms.",
		tags: ["Ledger", "KMS", "AML", "Cards"],
	},
	{
		title: "AI agents",
		text: "LLM features that do real work: support agents, tool calling and real-time voice.",
		tags: ["Claude Agent SDK", "OpenAI Realtime", "Tool calling"],
	},
	{
		title: "Security tools",
		text: "Malware protection, access control and careful handling of secrets.",
		tags: ["PushWarden", "Access control", "Secrets"],
	},
];

// DRAFT quotes in Faheem's voice, built from his CV. He must confirm or edit them before launch.
export const quotes: { text: string; about: string }[] = [
	{ text: "Read-only by default.", about: "On giving an AI agent access to data" },
	{ text: "A retry must never pay twice.", about: "On exactly-once withdrawals" },
	{ text: "When the problem hurts, build the tool.", about: "On building PushWarden" },
];

export const stats = [
	{ value: "3+", label: "years building production apps" },
	{ value: "40+", label: "frontend projects managed" },
	{ value: "25%", label: "performance gain from query optimization and caching" },
	{ value: "200+", label: "automated tests in PushWarden" },
];
