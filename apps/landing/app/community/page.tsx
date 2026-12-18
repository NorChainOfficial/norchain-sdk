import type { Metadata } from 'next';
import Link from 'next/link';
import NewsletterForm from '@/components/NewsletterForm';
import PageIntro from '@/components/PageIntro';
import { channels, links, network } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Community',
  description: 'Where to follow NorChain, ask questions and get news by email.',
};

const questions = [
  {
    q: 'What is NorChain?',
    a: 'An EVM-compatible blockchain, and a set of apps and services built for it in one public repository.',
  },
  {
    q: 'Can I deploy my Ethereum contracts?',
    a: 'Contracts that don’t depend on addresses or features specific to Ethereum mainnet should deploy unchanged. Test first: we don’t publish a compatibility report.',
  },
  {
    q: 'How do I add NorChain to my wallet?',
    a: `Add a custom network with the RPC address ${network.publicRpcUrl}, chain ID ${network.chainId} and symbol ${network.symbol}.`,
  },
  {
    q: 'Has the code been audited?',
    a: 'We have no public audit report to link to. Treat the contracts and services as unaudited.',
  },
  {
    q: 'Is there an SDK?',
    a: 'Yes, for TypeScript. It is in the repository and not on npm yet.',
  },
];

export default function CommunityPage() {
  return (
    <>
      <PageIntro title="Ask, follow, contribute">
        Bugs and ideas belong on <a href={links.issues}>GitHub</a>. For everything else, pick a channel.
      </PageIntro>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Channels</h2>
            <ul className="links">
              {channels.map(({ name, text, href }) => (
                <li key={name}>
                  <a href={href}>{name}</a>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>News by email</h2>
            <NewsletterForm />
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap narrow">
          <h2>Questions</h2>
          {questions.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <p>
            Anything else is probably in <Link href="/developers">the developer guide</Link>, or{' '}
            <a href={`mailto:${links.email}`}>email us</a>.
          </p>
        </div>
      </section>
    </>
  );
}
