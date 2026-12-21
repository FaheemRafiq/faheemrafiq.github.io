/** @type {import('tailwindcss').Config} */
export default {
	content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
	theme: {
		extend: {
			colors: {
				night: "#0b100d",
				mint: "#3ddc84",
				forest: "#166534",
				paper: "#f4ecd8",
				ink: "#15130f",
			},
			fontFamily: {
				display: ['"Fraunces Variable"', "Georgia", "serif"],
				mono: ['"JetBrains Mono Variable"', "ui-monospace", "Menlo", "monospace"],
			},
		},
	},
	plugins: [require("@tailwindcss/typography")],
};
