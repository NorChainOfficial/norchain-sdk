import Image from 'next/image';
import Link from 'next/link';
import Code from '@/components/Code';
import HeroScene from '@/components/HeroScene';
import LiveStats, { BlockBadge } from '@/components/LiveStats';
import NewsletterForm from '@/components/NewsletterForm';
import RecentBlocks from '@/components/RecentBlocks';
import TryIt from '@/components/TryIt';
import { links, network, products } from '@/lib/site';
import fjord from '@/public/photos/fjord-aurora.webp';
import village from '@/public/photos/village.webp';

const connect = `import { JsonRpcProvider } from 'ethers';

const provider = new JsonRpcProvider(
  '${network.publicRpcUrl}'
);

const { chainId } = await provider.getNetwork();
const block = await provider.getBlockNumber();

console.log({ chainId, block });`;

const api = products.find(({ name }) => name === 'Unified API')!;
const apps = products.filter((product) => product.status === 'In the repository' && product !== api);

const starts = [
  { title: 'Use NorChain', text: 'Connect a wallet and find your way around.', href: '/wallet' },
  { title: 'Build an app', text: 'Deploy a contract or call the API.', href: '/developers' },
  { title: 'Run it at work', text: 'Payments, ledger and compliance modules you can host.', href: '/enterprise' },
  { title: 'Join in', text: 'Ask questions and follow the work.', href: '/community' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroScene />
        <div className="wrap">
          <h1>The blockchain built in the open</h1>
          <p>
            NorChain runs Ethereum contracts. The apps around it, and the API behind them, are there for anyone to read
            and run.
          </p>
          <Link className="button" href="/developers">
            Start building
          </Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap statement">
          <div>
            <h2>Your Ethereum code already works here</h2>
            <p>
              Same contracts, same wallets, same tools. Change one address in your config and you are on NorChain, paying
              gas in {network.symbol}.
            </p>
          </div>
          <LiveStats />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="panel">
            <div>
              <h2>One API behind every app</h2>
              <p>
                The explorer, the exchange and everything else ask the same service. Your app can too, without running a
                database of its own.
              </p>
              <div className="actions">
                <Link className="button light" href="/platform">
                  See how it fits together
                </Link>
                <a className="button ghost" href={api.href}>
                  Read the source
                </a>
              </div>
            </div>
            <dl>
              <div>
                <dt>REST</dt>
                <dd>Blocks, balances, tokens</dd>
              </div>
              <div>
                <dt>GraphQL</dt>
                <dd>Only the fields you ask for</dd>
              </div>
              <div>
                <dt>WebSocket</dt>
                <dd>Events as they happen</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap story">
          <div className="picture">
            <Image src={village} alt="Red houses by the sea below a snow-covered mountain in Norway" />
          </div>
          <div>
            <h2>Bring the wallet you have</h2>
            <p>
              MetaMask and other Ethereum wallets connect with four lines of settings. You hold the keys and sign every
              transaction yourself.
            </p>
            <Link href="/wallet">Set up your wallet</Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap story flip">
          <div className="picture">
            <Image src={fjord} alt="Green northern lights above dark mountains and a fjord" />
            <BlockBadge />
          </div>
          <div>
            <h2>Every block answers the last</h2>
            <p>
              Each block carries the fingerprint of the one before it. Change an old block and every fingerprint after it stops
              matching, so nobody can quietly rewrite what happened.
            </p>
            <Link href="/network">Watch the network</Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="centred">
            <h2>Try it in your browser</h2>
            <p>Ask the network a question. You don’t need a wallet or an account.</p>
          </div>
          <TryIt />
        </div>
      </section>

      <section className="band raised">
        <div className="wrap">
          <div className="centred">
            <h2>What you can run today</h2>
            <p>All of it is in one public repository.</p>
          </div>
          <div className="tiles">
            {apps.map(({ name, text, href }, index) => (
              <a key={name} href={href} className={index === 0 ? 'tile lead-tile' : 'tile'}>
                <div>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
                {name === 'Explorer' && <RecentBlocks />}
              </a>
            ))}
          </div>
          <p className="centred">
            <Link className="button" href="/ecosystem">
              See what’s next
            </Link>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Connected in five lines</h2>
            <p className="lead">
              Use ethers, viem, Hardhat or anything else that speaks to Ethereum. There is nothing new to learn first.
            </p>
            <div className="actions">
              <Link className="button" href="/developers">
                Read the guide
              </Link>
              <a className="button ghost" href={links.docs}>
                Documentation
              </a>
            </div>
          </div>
          <Code title="connect.mjs">{connect}</Code>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Where do you want to start?</h2>
          <ul className="starts">
            {starts.map(({ title, text, href }) => (
              <li key={href}>
                <Link href={href}>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="split news">
            <div>
              <h3>Get the news by email</h3>
              <p>We write when something ships.</p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
