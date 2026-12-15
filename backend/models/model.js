import "../environment.js";
import OpenAI from "openai";

export const client = new OpenAI({
  apiKey: process.env.AI_KEY,
  baseURL: process.env.AI_URL,
});

export const model = process.env.AI_MODEL;