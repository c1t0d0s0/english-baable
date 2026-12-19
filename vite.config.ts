import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { gtm } from './gtm';

export default defineConfig({
  // 相対パスで出力し、サブディレクトリ配下でもそのまま配信できるようにする
  base: './',
  plugins: [gtm(fileURLToPath(new URL('./config.js', import.meta.url)))],
});
