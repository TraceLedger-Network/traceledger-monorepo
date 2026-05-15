import { Router } from "express";
import { TraceLedgerClient } from "@traceledger/sdk";

export const traceRouter = Router();

const client = new TraceLedgerClient({
  rpcUrl: process.env.STELLAR_RPC_URL ?? "https://soroban-testnet.stellar.org",
  contractId: process.env.CONTRACT_ID ?? "",
  networkPassphrase: process.env.NETWORK_PASSPHRASE ?? "Test SDF Network ; September 2015",
});

traceRouter.get("/:id", async (req, res) => {
  try {
    const record = await client.getRecord(req.params.id);
    if (!record) return res.status(404).json({ error: "Not found" });
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

traceRouter.post("/", async (req, res) => {
  try {
    const { id, owner, data, secretKey } = req.body as {
      id: string;
      owner: string;
      data: string;
      secretKey: string;
    };
    const result = await client.storeRecord({ id, owner, data, secretKey });
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});
