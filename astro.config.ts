import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import rehypeFaq from "./src/plugins/rehype-faq.mjs";

export default defineConfig({
  site: "https://stochas.org",
  markdown: { rehypePlugins: [rehypeFaq] },
  integrations: [
    starlight({
      title: "Stochas",
      description: "Open-source advanced probabilistic polyrhythmic sequencer plugin",
      favicon: "/favicon.ico",
      customCss: ["./src/styles/theme.css"],
      components: {
        Header: "./src/components/Header.astro",
      },
      pagefind: false,
      pagination: false,
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/surge-synthesizer/stochas" },
      ],
    }),
  ],
});
