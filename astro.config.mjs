import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || "https://com-locahi-hikino.web.app",
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname.replace(/\/+$/, "") || "/";
        if (pathname === "/404") return false;
        if (pathname.startsWith("/test")) return false;
        if (pathname.startsWith("/draft")) return false;
        return true;
      },
    }),
  ],
});
