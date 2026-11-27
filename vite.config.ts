import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["/public/app-icon.jpg"],
      manifest: {
        name: "Habit Tracker",
        short_name: "Habits",
        description: "Track your daily habits and streaks",
        theme_color: "#2563eb",
        background_color: "#f5f6fa",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "app-icon192.jpg",
            sizes: "192x192",
            type: "image/jpeg",
          },
          {
            src: "app-icon.jpg",
            sizes: "512x512",
            type: "image/jpeg",
          },
        ],
      },
    }),
  ],
});