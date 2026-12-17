import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import ProductList from '@/components/ProductList';
import { products } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Ecosystem',
  description: 'Every NorChain app and service, with its actual status.',
};

const counts = (['In the repository', 'API only', 'Planned'] as const).map(
  (status) => [status, products.filter((product) => product.status === status).length] as const,
);

function StatusCount() {
  return (
    <dl className="counts">
      {counts.map(([status, count]) => (
        <div key={status}>
          <dt>{status}</dt>
          <dd>{count}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function EcosystemPage() {
  return (
    <>
      <PageIntro title="Every app, and how far along it is" art={<StatusCount />}>
        “In the repository” means you can run it. “API only” means the endpoints exist, but there is no app yet.
      </PageIntro>
      <section className="band">
        <div className="wrap">
          <ProductList items={products} />
        </div>
      </section>
      <section className="band tint">
        <div className="wrap">
          <h2>Moving and holding assets</h2>
          <ul className="products">
            <li>
              <h3>
                <Link href="/bridge">Bridge</Link>
              </h3>
              <p>Move BNB, USDT and ETH from BNB Smart Chain.</p>
            </li>
            <li>
              <h3>
                <Link href="/dex">Swap</Link>
              </h3>
              <p>Trade tokens on NorChain from your own wallet.</p>
            </li>
            <li>
              <h3>
                <Link href="/wallet">Wallets</Link>
              </h3>
              <p>Use an Ethereum wallet you already have.</p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
