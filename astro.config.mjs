import { defineConfig } from "astro/config";
import icon from "astro-icon";

import tailwindcss from "@tailwindcss/vite";

// Site 100% estático (sem adapter), publicado no GitHub Pages com domínio próprio, na raiz.
// Se o domínio mudar, atualize `site` aqui e `url` em src/config/site.ts.
export default defineConfig({
  site: "https://atlanticaprotecaoveicular.com.br",

  integrations: [icon()],

  vite: {
    plugins: [tailwindcss()],
  },
});
