import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import rehypeFaq from "./src/plugins/rehype-faq.mjs";

export default defineConfig({
  site: "https://stochas.org",
  markdown: { processor: unified({ rehypePlugins: [rehypeFaq] }) },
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
      sidebar: [{ label: "Documentation", items: [{ autogenerate: { directory: "documentation" } }] }],
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/surge-synthesizer/stochas" },
      ],
    }),
  ],
});
