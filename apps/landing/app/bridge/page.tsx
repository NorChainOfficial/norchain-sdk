import type { Metadata } from 'next';
import Link from 'next/link';
import BridgeWidget from '@/components/bridge/BridgeWidget';
import PageIntro from '@/components/PageIntro';
import { MarkPair } from '@/components/Marks';
import { bridgeEnabled } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Bridge',
  description: 'Move BNB, USDT and ETH from BNB Smart Chain to NorChain.',
};

export default function BridgePage() {
  return (
    <>
      <PageIntro
        title="Bridge from BNB Smart Chain"
        art={
          <MarkPair
            from="BNB Smart Chain"
            to="NorChain"
            label={bridgeEnabled ? 'BNB, USDT, ETH' : 'Paused'}
            paused={!bridgeEnabled}
          />
        }
      >
        Lock BNB, USDT or ETH on BNB Smart Chain and receive the wrapped version on NorChain.
      </PageIntro>
      <section className="band">
        <div className="wrap narrow">
          {bridgeEnabled ? (
            <BridgeWidget />
          ) : (
            <p className="notice">
              <strong>Transfers are paused.</strong> We’ll open the bridge when both networks can be reached reliably.
              Don’t send funds to the bridge contracts directly. <Link href="/network">Network status</Link>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
