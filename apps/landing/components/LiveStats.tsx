'use client';

import { useNetwork } from './useNetwork';

export default function LiveStats() {
  const state = useNetwork();

  if (state.status !== 'live')
    return (
      <div className="stats" role="status">
        <p>
          <strong>{state.status === 'loading' ? 'Asking the network…' : 'The node isn’t answering'}</strong>
          {state.status === 'loading'
            ? 'The latest block will show here.'
            : 'We show live values or none. This retries by itself.'}
        </p>
      </div>
    );

  return (
    <div className="stats">
      <p>
        <strong>{state.data.blockNumber.toLocaleString('en')}</strong>
        Latest block
      </p>
      <p>
        <strong>{state.data.gasPriceGwei} gwei</strong>
        Gas price now
      </p>
    </div>
  );
}

/** Small card that sits on the corner of a picture. */
export function BlockBadge() {
  const state = useNetwork();
  if (state.status !== 'live') return null;
  return (
    <div className="badge">
      <strong>Block {state.data.blockNumber.toLocaleString('en')}</strong>
      <code>
        {state.data.blockHash.slice(0, 8)}…{state.data.blockHash.slice(-4)}
      </code>
    </div>
  );
}
