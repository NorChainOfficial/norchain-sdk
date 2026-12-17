import type { Metadata } from 'next';
import Link from 'next/link';
import Architecture from '@/components/Architecture';
import PageIntro from '@/components/PageIntro';
import { links, network } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Platform',
  description: 'How the NorChain node, the Unified API and the apps fit together.',
};

const stack = [
  ['Chain', `EVM compatible. Accounts, transactions and contracts work as on Ethereum, with ${network.symbol} as gas.`],
  ['API', 'NestJS. Serves REST, GraphQL and WebSocket, with Swagger documentation generated from the code.'],
  ['Storage', 'PostgreSQL for records the chain doesn’t hold. Redis for caching.'],
  ['Apps', 'Next.js. Each app does one job and talks to the API.'],
  ['SDK', 'TypeScript, covering the main API modules.'],
];

export default function PlatformPage() {
  return (
    <>
      <PageIntro title="A chain, one API, separate apps" art={<Architecture />}>
        Each app does one job. What they share, from token data to invoices, lives in a single service.
      </PageIntro>
      <section className="band">
        <div className="wrap split">
          <h2>How a request travels</h2>
          <div>
            <p>
              An app asks the API. The API answers from its cache, its database or the node, and returns one format
              whichever it used. Transactions are signed in the user’s own wallet.
            </p>
            <p>
              Everything in the diagram except the node is in <a href={links.repo}>the public repository</a>, and starts
              on a laptop with Node.js and Docker.
            </p>
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap">
          <h2>What each part is made of</h2>
          <dl className="facts">
            {stack.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="band">
        <div className="wrap narrow">
          <h2>What we haven’t published</h2>
          <p>
            Validator count, throughput and finality are not listed here, because we have no public measurement to point
            to. <Link href="/network">The network page</Link> shows what can be read from the chain directly.
          </p>
        </div>
      </section>
    </>
  );
}
