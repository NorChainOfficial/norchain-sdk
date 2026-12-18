/**
 * Every fact, link and status shown on the site lives here.
 * Only add something you can point to: code in this repository, a public page,
 * or a value read live from the network. See README.md, "Content rules".
 */

export const network = {
  name: 'NorChain',
  symbol: 'NOR',
  decimals: 18,
  chainId: Number(process.env.NEXT_PUBLIC_CHAIN_ID || 65001),
  /** The address visitors should use in their own tools. */
  publicRpcUrl: 'https://rpc.norchain.org',
  /** Where this site reads live data from. */
  rpcUrl: process.env.NEXT_PUBLIC_RPC_URL || 'https://rpc.norchain.org',
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'https://api.norchain.org/api/v1',
};

export const links = {
  repo: 'https://github.com/NorChainOfficial/norchain-sdk',
  issues: 'https://github.com/NorChainOfficial/norchain-sdk/issues',
  explorer: process.env.NEXT_PUBLIC_EXPLORER_URL || 'https://explorer.norchain.org',
  docs: process.env.NEXT_PUBLIC_DOCS_URL || 'https://docs.norchain.org',
  email: 'contact@norchain.org',
};

/** The bridge moves real funds on BSC. Keep it off unless both ends are up. */
export const bridgeEnabled = process.env.NEXT_PUBLIC_BRIDGE_ENABLED === 'true';

export const nav = [
  { href: '/platform', label: 'Platform' },
  { href: '/developers', label: 'Developers' },
  { href: '/ecosystem', label: 'Ecosystem' },
  { href: '/network', label: 'Network' },
  { href: '/token', label: 'Token' },
  { href: '/enterprise', label: 'Enterprise' },
  { href: '/community', label: 'Community' },
];

export type Status = 'In the repository' | 'API only' | 'Planned' | 'Paused';

export interface Product {
  name: string;
  status: Status;
  text: string;
  href?: string;
}

const source = (path: string) => `${links.repo}/tree/main/${path}`;

export const products: Product[] = [
  {
    name: 'Explorer',
    status: 'In the repository',
    text: 'Look up blocks, transactions, accounts, tokens and contracts.',
    href: source('apps/explorer'),
  },
  {
    name: 'Unified API',
    status: 'In the repository',
    text: 'One REST and GraphQL service behind every NorChain app.',
    href: source('apps/api'),
  },
  {
    name: 'NEX Exchange',
    status: 'In the repository',
    text: 'A web interface for swaps, liquidity and portfolios.',
    href: source('apps/nex-exchange'),
  },
  {
    name: 'NorStudio',
    status: 'In the repository',
    text: 'A browser editor for writing and compiling smart contracts.',
    href: source('apps/norstudio'),
  },
  {
    name: 'TypeScript SDK',
    status: 'In the repository',
    text: 'Typed calls to the API. Built from source; not on npm yet.',
    href: source('packages/sdk'),
  },
  {
    name: 'Payments',
    status: 'API only',
    text: 'Invoices, checkout sessions, subscriptions and refunds.',
    href: source('apps/api/src/modules/payments'),
  },
  {
    name: 'Ledger',
    status: 'API only',
    text: 'Double-entry accounts, journal entries and period closing.',
    href: source('apps/api/src/modules/ledger'),
  },
  {
    name: 'Messaging',
    status: 'API only',
    text: 'Profiles, conversations and device keys for encrypted chat.',
    href: source('apps/api/src/modules/messaging'),
  },
  {
    name: 'Governance',
    status: 'API only',
    text: 'Proposals and votes.',
    href: source('apps/api/src/modules/governance'),
  },
  {
    name: 'Compliance',
    status: 'API only',
    text: 'Address screening, cases and travel-rule partners.',
    href: source('apps/api/src/modules/compliance'),
  },
  {
    name: 'Developer portal',
    status: 'Planned',
    text: 'API keys, usage and guides in one place.',
  },
];

export const channels = [
  { name: 'GitHub', text: 'Source code and issues', href: 'https://github.com/NorChainOfficial' },
  { name: 'Telegram', text: 'Chat', href: 'https://t.me/norchain' },
  { name: 'X', text: 'Short updates', href: 'https://x.com/NorChaiin' },
  { name: 'YouTube', text: 'Video', href: 'https://www.youtube.com/@NorChain' },
  { name: 'LinkedIn', text: 'Company page', href: 'https://www.linkedin.com/company/110038209' },
];
