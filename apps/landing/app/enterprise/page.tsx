import type { Metadata } from 'next';
import PageIntro from '@/components/PageIntro';
import { links } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Enterprise',
  description: 'Run the NorChain services yourself, and talk to the people who build them.',
};

const modules = [
  ['Payments', 'Merchants, products, checkout sessions, invoices, subscriptions, refunds and disputes.'],
  ['Ledger', 'A chart of accounts with double-entry journals and period closing.'],
  ['Compliance', 'Address screening, case handling and travel-rule partners.'],
  ['Policy', 'Checks that run before a transfer, each with a stored result.'],
  ['Treasury', 'Treasury records and reporting.'],
  ['Webhooks', 'Subscriptions and delivery history for events.'],
];

export default function EnterprisePage() {
  return (
    <>
      <PageIntro title="Run the services yourself">
        The API behind NorChain is source you can inspect and host. Your records stay in your own database.
      </PageIntro>
      <section className="band">
        <div className="wrap">
          <h2>Modules for business systems</h2>
          <p className="lead">These exist as API endpoints today. They don’t have finished user interfaces.</p>
          <dl className="facts">
            {modules.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split">
          <div>
            <h2>Before you commit</h2>
            <p>
              We don’t advertise certifications, uptime guarantees or customer names on this page. If your evaluation
              needs any of them, ask, and we’ll tell you what we can document.
            </p>
            <p>The repository has no published licence yet. Agree terms with us before commercial use.</p>
          </div>
          <div>
            <h2>Talk to us</h2>
            <p>Tell us what you want to build and which modules you need.</p>
            <a className="button" href={`mailto:${links.email}?subject=Enterprise%20enquiry`}>
              Email {links.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
