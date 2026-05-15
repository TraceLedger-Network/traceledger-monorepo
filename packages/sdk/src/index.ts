import {
  Contract,
  Keypair,
  Networks,
  SorobanRpc,
  TransactionBuilder,
  nativeToScVal,
  scValToNative,
  xdr,
} from "@stellar/stellar-sdk";

export interface TraceRecord {
  id: string;
  owner: string;
  data: string;
  timestamp: number;
}

export interface ClientConfig {
  rpcUrl: string;
  contractId: string;
  networkPassphrase: string;
}

export interface StoreParams {
  id: string;
  owner: string;
  data: string;
  secretKey: string;
}

export class TraceLedgerClient {
  private server: SorobanRpc.Server;
  private contract: Contract;
  private networkPassphrase: string;

  constructor(config: ClientConfig) {
    this.server = new SorobanRpc.Server(config.rpcUrl);
    this.contract = new Contract(config.contractId);
    this.networkPassphrase = config.networkPassphrase;
  }

  async getRecord(id: string): Promise<TraceRecord | null> {
    const result = await this.server.getContractData(
      this.contract.contractId(),
      nativeToScVal(id, { type: "symbol" }),
      SorobanRpc.Durability.Persistent
    );
    if (!result) return null;
    return scValToNative(result.val) as TraceRecord;
  }

  async storeRecord(params: StoreParams): Promise<{ hash: string }> {
    const keypair = Keypair.fromSecret(params.secretKey);
    const account = await this.server.getAccount(keypair.publicKey());

    const tx = new TransactionBuilder(account, {
      fee: "100",
      networkPassphrase: this.networkPassphrase,
    })
      .addOperation(
        this.contract.call(
          "store",
          nativeToScVal(params.id, { type: "symbol" }),
          nativeToScVal(params.owner, { type: "address" }),
          nativeToScVal(params.data, { type: "string" })
        )
      )
      .setTimeout(30)
      .build();

    const prepared = await this.server.prepareTransaction(tx);
    prepared.sign(keypair);

    const response = await this.server.sendTransaction(prepared);
    return { hash: response.hash };
  }
}
