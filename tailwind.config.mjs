/** @type {import('tailwindcss').Config} */
export default {
	content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
	theme: {
		extend: {
			colors: {
				paper: "#f4ecd8",
				ink: "#15130f",
				"ink-soft": "#4d4739",
				signal: "#e8590c",
				"signal-deep": "#b8400a",
			},
			fontFamily: {
				display: ['"Fraunces Variable"', "Georgia", "serif"],
				mono: ['"JetBrains Mono Variable"', "ui-monospace", "Menlo", "monospace"],
			},
		},
	},
	plugins: [require("@tailwindcss/typography")],
};
