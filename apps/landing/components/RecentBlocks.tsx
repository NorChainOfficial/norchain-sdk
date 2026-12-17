'use client';

import { useEffect, useState } from 'react';
import { call } from '@/lib/rpc';
import { network } from '@/lib/site';
import { useNetwork } from './useNetwork';

interface Block {
  number: string;
  hash: string;
  parentHash: string;
}

const short = (hash: string) => `${hash.slice(0, 8)}…${hash.slice(-4)}`;

/** The newest blocks, each showing the hash it shares with the one before. */
export default function RecentBlocks() {
  const state = useNetwork();
  const latest = state.status === 'live' ? state.data.blockNumber : undefined;
  const [blocks, setBlocks] = useState<Block[]>([]);

  useEffect(() => {
    if (latest === undefined) return setBlocks([]);
    let current = true;
    const numbers = [0, 1, 2].map((back) => latest - back).filter((number) => number >= 0);
    Promise.all(
      numbers.map((number) => call<Block>(network.rpcUrl, 'eth_getBlockByNumber', [`0x${number.toString(16)}`, false])),
    )
      .then((found) => current && setBlocks(found))
      .catch(() => current && setBlocks([]));
    return () => {
      current = false;
    };
  }, [latest]);

  if (blocks.length === 0)
    return (
      <p className="notice">
        {state.status === 'unavailable' ? 'No blocks to show: the node isn’t answering.' : 'Reading the newest blocks…'}
      </p>
    );

  return (
    <ol className="chain">
      {blocks.map(({ number, hash, parentHash }) => (
        <li key={hash}>
          <strong>{Number(number).toLocaleString('en')}</strong>
          <dl>
            <div>
              <dt>Fingerprint</dt>
              <dd>{short(hash)}</dd>
            </div>
            <div>
              <dt>Previous</dt>
              <dd>{short(parentHash)}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ol>
  );
}
