import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import { Mark } from '@/components/Marks';
import { network } from '@/lib/site';

export const metadata: Metadata = {
  title: 'NOR token',
  description: 'What NOR is used for on NorChain, and what is not published yet.',
};

export default function TokenPage() {
  return (
    <>
      <PageIntro
        title="NOR pays for gas"
        art={
          <div className="coin">
            <Mark name="NorChain" />
          </div>
        }
      >
        NOR is the native currency of NorChain, as ether is on Ethereum. Every transaction costs a small amount of it.
      </PageIntro>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>The basics</h2>
            <dl className="facts">
              <div>
                <dt>Symbol</dt>
                <dd>{network.symbol}</dd>
              </div>
              <div>
                <dt>Decimals</dt>
                <dd>{network.decimals}</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>Native currency, not a token contract</dd>
              </div>
            </dl>
            <p>
              The current gas price is on <Link href="/network">the network page</Link>.
            </p>
          </div>
          <div>
            <h2>Supply and allocation</h2>
            <p>
              Not published yet. When they are, this page will show total supply, who holds what, and how new NOR is
              issued, with addresses you can check in the explorer.
            </p>
            <p>Be wary of anyone quoting those figures, or a return on staking, before then.</p>
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap narrow">
          <p>Nothing here is investment advice, or an offer to sell NOR.</p>
        </div>
      </section>
    </>
  );
}
