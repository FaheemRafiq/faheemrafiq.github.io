import { defineConfig } from "astro/config";

import tailwind from "@astrojs/tailwind";
import sSitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: "https://faheemrafiq.github.io",
	integrations: [tailwind({ applyBaseStyles: false }), sSitemap()],
});
