import dotenv from "dotenv";
import express from "express";
import { createWebhookMiddleware } from "./webhook.js";
import 'dotenv/config';

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use(createWebhookMiddleware());

app.listen(port, () => {
  console.log(`CodeSense webhook server listening on port ${port}`);
});
