// Astro integration: serves the shell's public files (fonts, icons, default social image) in dev and
// copies them into the build, so they have one home instead of a copy in every site.
// A site's own public/ folder wins when both have the same file.
import { cpSync, createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const PUBLIC_DIR = fileURLToPath(new URL('../public', import.meta.url));

const TYPES = {
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

export default function ivarShell() {
  return {
    name: '@ivarstudios/shell',
    hooks: {
      'astro:config:setup': ({ updateConfig }) => {
        // The shell ships .astro and .ts source, so Vite has to compile it.
        updateConfig({ vite: { ssr: { noExternal: ['@ivarstudios/shell'] } } });
      },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const pathname = decodeURIComponent((req.url ?? '/').split('?')[0]);
          const file = normalize(join(PUBLIC_DIR, pathname));
          const inside = file.startsWith(PUBLIC_DIR + sep);
          if (!inside || !existsSync(file) || !statSync(file).isFile()) return next();
          res.setHeader('Content-Type', TYPES[extname(file)] ?? 'application/octet-stream');
          createReadStream(file).pipe(res);
        });
      },
      'astro:build:done': ({ dir }) => {
        cpSync(PUBLIC_DIR, fileURLToPath(dir), { recursive: true, force: false });
      },
    },
  };
}
