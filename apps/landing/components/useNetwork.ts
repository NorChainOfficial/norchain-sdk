'use client';

import { useSyncExternalStore } from 'react';
import { readNetwork, type Snapshot } from '@/lib/rpc';
import { network } from '@/lib/site';

export type NetworkState =
  | { status: 'loading' }
  | { status: 'live'; data: Snapshot }
  | { status: 'unavailable' };

// One poll shared by everything on the page that shows live data.
const loading: NetworkState = { status: 'loading' };
let state: NetworkState = loading;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

async function tick() {
  if (!document.hidden) {
    try {
      state = { status: 'live', data: await readNetwork(network.rpcUrl) };
    } catch {
      state = { status: 'unavailable' };
    }
    listeners.forEach((listener) => listener());
  }
  timer = listeners.size > 0 ? setTimeout(tick, 5000) : undefined;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1 && timer === undefined) timer = setTimeout(tick, 0);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      clearTimeout(timer);
      timer = undefined;
    }
  };
}

/** Live values from the RPC node, refreshed every five seconds while the tab is visible. */
export function useNetwork(): NetworkState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => loading,
  );
}
