import { defineConfig } from 'vite';
import MdToHtml from './vite-plugin-example.js';

export default defineConfig({
  plugins: [MdToHtml()],
});