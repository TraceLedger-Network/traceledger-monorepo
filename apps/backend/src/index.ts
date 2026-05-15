import "dotenv/config";
import express from "express";
import cors from "cors";
import { traceRouter } from "./routes/trace";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/trace", traceRouter);

app.get("/health", (_req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT ?? 3001;
app.listen(PORT, () => console.log(`Backend listening on :${PORT}`));
