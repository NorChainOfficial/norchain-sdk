'use client';

import { useState, type FormEvent } from 'react';
import { call } from '@/lib/rpc';
import { network } from '@/lib/site';

type Rows = [string, string][];
type Result = { status: 'idle' | 'busy' } | { status: 'done'; rows: Rows } | { status: 'error'; message: string };

const unreachable = 'The node didn’t answer. Check the network page, then try again.';

const toNor = (wei: bigint) => {
  const value = Number(wei) / 1e18;
  return `${value.toLocaleString('en', { maximumSignificantDigits: 6 })} ${network.symbol}`;
};

const tasks = [
  {
    name: 'Find the latest block',
    text: 'A block is a batch of transactions the network has agreed on. New ones keep arriving.',
    button: 'Get latest block',
    method: 'eth_getBlockByNumber',
    async run(): Promise<Rows> {
      const block = await call<{ number: string; timestamp: string; hash: string; parentHash: string; transactions: unknown[] }>(
        network.rpcUrl,
        'eth_getBlockByNumber',
        ['latest', false],
      );
      const short = (hash: string) => `${hash.slice(0, 10)}…${hash.slice(-6)}`;
      return [
        ['Number', Number(block.number).toLocaleString('en')],
        ['Time', new Date(Number(block.timestamp) * 1000).toLocaleTimeString('en-GB')],
        ['Transactions', String(block.transactions.length)],
        ['Fingerprint', short(block.hash)],
        ['Previous block', short(block.parentHash)],
      ];
    },
  },
  {
    name: 'Look up an address',
    text: 'Balances are public. Paste any address to see what it holds.',
    button: 'Show balance',
    method: 'eth_getBalance',
    needsAddress: true,
    async run(address: string): Promise<Rows> {
      const [balance, sent] = await Promise.all([
        call<string>(network.rpcUrl, 'eth_getBalance', [address, 'latest']),
        call<string>(network.rpcUrl, 'eth_getTransactionCount', [address, 'latest']),
      ]);
      return [
        ['Balance', toNor(BigInt(balance))],
        ['Transactions sent', Number(sent).toLocaleString('en')],
      ];
    },
  },
  {
    name: 'Price a transfer',
    text: 'Every transaction pays for the work it causes. A plain transfer uses 21,000 gas.',
    button: 'Get today’s price',
    method: 'eth_gasPrice',
    async run(): Promise<Rows> {
      const price = BigInt(await call<string>(network.rpcUrl, 'eth_gasPrice', []));
      return [
        ['Gas price', `${(Number(price) / 1e9).toLocaleString('en', { maximumSignificantDigits: 3 })} gwei`],
        ['Gas used', '21,000'],
        ['Cost of the transfer', toNor(price * BigInt(21000))],
      ];
    },
  },
];

/** Read-only calls the visitor can make to the node. No wallet needed. */
export default function TryIt() {
  const [active, setActive] = useState(0);
  const [result, setResult] = useState<Result>({ status: 'idle' });
  const task = tasks[active];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = String(new FormData(event.currentTarget).get('address') ?? '').trim();
    if (task.needsAddress && !/^0x[0-9a-fA-F]{40}$/.test(address)) {
      setResult({ status: 'error', message: 'An address starts with 0x and has 40 characters after it.' });
      return;
    }
    setResult({ status: 'busy' });
    try {
      setResult({ status: 'done', rows: await task.run(address) });
    } catch {
      setResult({ status: 'error', message: unreachable });
    }
  }

  return (
    <div className="try">
      <div className="try-tasks">
        {tasks.map(({ name, text }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === active}
            onClick={() => {
              setActive(index);
              setResult({ status: 'idle' });
            }}
          >
            <strong>{name}</strong>
            <span>{text}</span>
          </button>
        ))}
      </div>
      <form key={active} className="try-window" onSubmit={submit} noValidate>
        <p className="try-method">
          <code>{task.method}</code>
          <span>{new URL(network.rpcUrl).host}</span>
        </p>
        {task.needsAddress && (
          <label>
            Address
            <input name="address" autoComplete="off" spellCheck={false} placeholder="0x…" />
          </label>
        )}
        <button className="button" disabled={result.status === 'busy'}>
          {result.status === 'busy' ? 'Asking the node…' : task.button}
        </button>
        <div className="try-result" aria-live="polite">
          {result.status === 'idle' && <p>The answer comes straight from the network.</p>}
          {result.status === 'error' && <p className="problem">{result.message}</p>}
          {result.status === 'done' && (
            <dl>
              {result.rows.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </form>
    </div>
  );
}
