import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// During development the React app runs on port 5173 and the Express
// backend runs on port 5000. This proxy forwards any request that starts
// with /api to the backend so we can just call fetch("/api/enquiry")
// without worrying about CORS.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:5050",
    },
  },
});
