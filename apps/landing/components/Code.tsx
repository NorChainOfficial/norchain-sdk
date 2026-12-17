'use client';

import { useState } from 'react';

export default function Code({ title, children }: { title: string; children: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be blocked; the text is still selectable.
    }
  }

  return (
    <figure className="console">
      <figcaption>
        <span>{title}</span>
        <button type="button" onClick={copy} aria-label={`Copy: ${title}`}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </figcaption>
      <pre tabIndex={0}>{children}</pre>
    </figure>
  );
}
