export interface Snapshot {
  chainId: number;
  blockNumber: number;
  blockHash: string;
  blockTime: number;
  transactions: number;
  gasPriceGwei: string;
  latencyMs: number;
}

interface Block {
  number: string;
  hash: string;
  timestamp: string;
  transactions: unknown[];
}

export async function call<T>(url: string, method: string, params: unknown[], signal = AbortSignal.timeout(8000)): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    signal,
  });
  if (!response.ok) throw new Error(`RPC answered ${response.status}`);
  const body = await response.json();
  if (body.error || body.result == null) throw new Error(body.error?.message ?? 'Empty RPC result');
  return body.result as T;
}

/** Reads the network once. Throws if any part fails: we never fill gaps with made-up values. */
export async function readNetwork(url: string): Promise<Snapshot> {
  const signal = AbortSignal.timeout(8000);
  const started = performance.now();
  const block = await call<Block>(url, 'eth_getBlockByNumber', ['latest', false], signal);
  const latencyMs = Math.round(performance.now() - started);
  const [chainId, gasPrice] = await Promise.all([
    call<string>(url, 'eth_chainId', [], signal),
    call<string>(url, 'eth_gasPrice', [], signal),
  ]);
  return {
    chainId: Number(chainId),
    blockNumber: Number(block.number),
    blockHash: block.hash,
    blockTime: Number(block.timestamp),
    transactions: block.transactions.length,
    gasPriceGwei: (Number(gasPrice) / 1e9).toLocaleString('en', { maximumSignificantDigits: 3 }),
    latencyMs,
  };
}
