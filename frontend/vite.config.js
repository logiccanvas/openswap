import { existsSync, readFileSync } from "node:fs";
import dotenv from "dotenv";
import { defineConfig } from "vite";

const environmentFile = new URL("../backend/.env", import.meta.url);
const backendEnv = existsSync(environmentFile)
  ? dotenv.parse(readFileSync(environmentFile))
  : {};

export default defineConfig({
  server: {
    proxy: {
      "/api": `http://127.0.0.1:${process.env.PORT || backendEnv.PORT || 3001}`
    }
  }
});
