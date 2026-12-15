import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runChatCompletionsDemo } from "./models/chat-completions.js";
import { runResponsesDemo } from "./models/responses.js";

const app = express();

app.post("/api/chat-completions", async (_req, res) => {
  try {
    await runChatCompletionsDemo();
    res.json({ status: "ok" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      message: "Something went wrong. Please try again.",
    });
  }
});

app.post("/api/responses", async (_req, res) => {
  try {
    await runResponsesDemo();
    res.json({ status: "ok" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      message: "Something went wrong. Please try again.",
    });
  }
});

const frontendDirectory = fileURLToPath(new URL("../frontend/dist/", import.meta.url));
app.use(express.static(path.resolve(frontendDirectory)));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Demo server running at http://localhost:${PORT}`);
});
