// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { categoriasComPoucosPosts, temPostsPublicados } from './src/utils/blog-published.mjs';

// getCollection não roda no config: lemos o frontmatter dos .md
// com a mesma regra de produção (publicado: true).
const blogComPosts = temPostsPublicados();
const categoriasFinas = categoriasComPoucosPosts(4);

// https://astro.build/config
export default defineConfig({
  site: 'https://opportunitapizzaria.com.br',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        const categoria = pathname.match(/^\/blog\/categoria\/([^/]+)\/?$/)?.[1];
        if (categoria && categoriasFinas.has(categoria)) return false;
        if (blogComPosts) return true;
        return pathname !== '/blog' && pathname !== '/blog/' && !pathname.startsWith('/blog/');
      },
    }),
  ],
});
