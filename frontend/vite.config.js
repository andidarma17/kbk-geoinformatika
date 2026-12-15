import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// VITE_BASE lets the same code deploy at the site root (Netlify, custom domain)
// or under a sub-path (GitHub Pages project site: "/kbk-geoinformatika/").
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
});
