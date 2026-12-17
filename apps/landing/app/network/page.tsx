import type { Metadata } from 'next';
import NetworkTable from '@/components/NetworkTable';
import PageIntro from '@/components/PageIntro';
import RecentBlocks from '@/components/RecentBlocks';
import { links } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Network status',
  description: 'Live values read from a NorChain node by your browser.',
};

export default function NetworkPage() {
  return (
    <>
      <PageIntro title="The network, right now" art={<RecentBlocks />}>
        Your browser reads these values straight from a NorChain node. If the node is down, you’ll see that instead.
      </PageIntro>
      <section className="band">
        <div className="wrap">
          <NetworkTable />
          <p>
            <a href={links.explorer}>Look up blocks and transactions in the explorer</a>
          </p>
        </div>
      </section>
    </>
  );
}
