'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav } from '@/lib/site';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand">
          <Image src="/favicon.png" alt="" width={34} height={34} priority />
          NorChain
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" aria-label="Main" className={open ? 'open' : undefined}>
          {nav.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname.startsWith(href) ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/developers" className="button small-button">
          Start building
        </Link>
      </div>
    </header>
  );
}
