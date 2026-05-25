import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite"; // 1. Add this import

export default defineConfig({
  // ... your existing configuration
  plugins: [
    nitro({ 
      preset: "vercel" // 2. Add the nitro plugin with the Vercel preset
    }),
  ],
});