import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import { Mark } from '@/components/Marks';
import { links, network } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Wallets',
  description: 'Use an Ethereum wallet with NorChain.',
};

const settings = [
  ['Network name', network.name],
  ['RPC URL', network.publicRpcUrl],
  ['Chain ID', String(network.chainId)],
  ['Currency symbol', network.symbol],
];

function NetworkSettings() {
  return (
    <div className="settings">
      <h2>
        <Mark name="NorChain" />
        Network settings
      </h2>
      <dl>
        {settings.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function WalletPage() {
  return (
    <>
      <PageIntro title="Use the wallet you have" art={<NetworkSettings />}>
        Any Ethereum wallet that accepts custom networks can connect to NorChain. MetaMask is one.
      </PageIntro>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Adding it</h2>
            <p>Open your wallet’s network settings, choose to add a network yourself, and copy in these four values.</p>
            <p>
              Check that <Link href="/network">the network is up</Link> before you send anything.
            </p>
          </div>
          <div>
            <h2>NorChain’s own wallets</h2>
            <p>
              Source for web, mobile, desktop and browser-extension wallets is kept in{' '}
              <a href={`${links.repo}/tree/main/backup/wallets`}>the repository’s backup folder</a>. None of them is
              released.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
