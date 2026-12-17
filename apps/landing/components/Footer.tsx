import Link from 'next/link';
import { channels, links } from '@/lib/site';

const columns = [
  {
    title: 'Use',
    items: [
      ['Wallets', '/wallet'],
      ['Swap', '/dex'],
      ['Bridge', '/bridge'],
      ['Explorer', links.explorer],
    ],
  },
  {
    title: 'Build',
    items: [
      ['Developers', '/developers'],
      ['Documentation', links.docs],
      ['Source code', links.repo],
      ['Report a problem', links.issues],
    ],
  },
  {
    title: 'Learn',
    items: [
      ['Platform', '/platform'],
      ['Ecosystem', '/ecosystem'],
      ['NOR token', '/token'],
      ['Network status', '/network'],
    ],
  },
  {
    title: 'Organisation',
    items: [
      ['Enterprise', '/enterprise'],
      ['Community', '/community'],
      ['Email us', `mailto:${links.email}`],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <nav aria-label="Footer" className="footer-columns">
          {columns.map(({ title, items }) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>
                {items.map(([label, href]) => (
                  <li key={label}>{href.startsWith('/') ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}</li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="footer-end">
          <p>© {new Date().getFullYear()} NorChain. Photos: Sami Matias Breilin and Keith Häsler on Unsplash</p>
          <ul>
            {channels.map(({ name, href }) => (
              <li key={name}>
                <a href={href}>{name}</a>
              </li>
            ))}
            <li>
              <Link href="/privacy">Privacy</Link>
            </li>
            <li>
              <Link href="/terms">Terms</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
