'use client';

import { network } from '@/lib/site';
import { useNetwork } from './useNetwork';

export default function NetworkTable() {
  const state = useNetwork();

  if (state.status === 'loading') return <p className="notice">Asking the node for its latest block…</p>;
  if (state.status === 'unavailable')
    return (
      <p className="notice" role="status">
        <strong>The network can’t be reached right now.</strong> {network.rpcUrl} did not answer. We retry every few
        seconds, and show no numbers until it does.
      </p>
    );

  const { data } = state;
  const rows: [string, string][] = [
    ['Latest block', data.blockNumber.toLocaleString('en')],
    ['Produced at', new Date(data.blockTime * 1000).toLocaleString('en-GB')],
    ['Transactions in that block', String(data.transactions)],
    ['Gas price', `${data.gasPriceGwei} gwei`],
    ['Chain ID', String(data.chainId)],
    ['Answer time from your browser', `${data.latencyMs} ms`],
  ];

  return (
    <>
      <dl className="facts big">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {data.chainId !== network.chainId && (
        <p className="notice" role="alert">
          <strong>Chain ID mismatch.</strong> The node reports {data.chainId}, but this site is configured for{' '}
          {network.chainId}. Don’t add the network to a wallet until this is resolved.
        </p>
      )}
      <p className="small">Read from {network.rpcUrl} every five seconds.</p>
    </>
  );
}
