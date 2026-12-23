import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const htmlPages = [
  'index.html',
  'about.html',
  'menu.html',
  'cart.html',
  'reservation.html',
  'gallery.html',
  'offers.html',
  'contact.html',
];

function copyStaticDirs(distDir: string) {
  const dirs = ['css', 'js', 'assets'];
  for (const dir of dirs) {
    const srcDir = path.resolve(__dirname, dir);
    const targetDir = path.resolve(distDir, dir);
    if (fs.existsSync(srcDir)) {
      fs.cpSync(srcDir, targetDir, {recursive: true, force: true});
    }
  }
}

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        htmlPages.map((file) => [
          file.replace('.html', ''),
          path.resolve(__dirname, file),
        ])
      ),
    },
  },
  plugins: [
    {
      name: 'copy-royal-spice-static-assets',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) {
          return;
        }
        const distDir = path.resolve(__dirname, 'dist');
        if (fs.existsSync(distDir)) {
          copyStaticDirs(distDir);
        }
      },
    },
  ],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
