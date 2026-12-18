import type { Metadata } from 'next';
import PageIntro from '@/components/PageIntro';
import { links } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Swap',
  description: 'The NorChain exchange interface and what to know before trading.',
};

export default function DexPage() {
  return (
    <>
      <PageIntro title="Swap tokens from your own wallet">
        NEX Exchange is the trading interface for NorChain. You connect a wallet and sign each trade yourself.
      </PageIntro>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Where it stands</h2>
            <p>
              The interface is in the repository, and you can run it locally. We’ll link to a hosted version here when
              it is available.
            </p>
            <a className="button" href={`${links.repo}/tree/main/apps/nex-exchange`}>
              See the source
            </a>
          </div>
          <div>
            <h2>Before you trade</h2>
            <p>
              Check the token address, the price impact and how much liquidity the pool holds. Trades can’t be reversed,
              and you can lose what you put in.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
