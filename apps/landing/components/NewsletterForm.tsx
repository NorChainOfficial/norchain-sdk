'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { network } from '@/lib/site';

type State = 'idle' | 'sending' | 'done' | 'invalid' | 'failed';

export default function NewsletterForm() {
  const [state, setState] = useState<State>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get('email');
    setState('sending');
    try {
      const response = await fetch(`${network.apiUrl}/newsletter/subscribe`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setState(response.ok ? 'done' : response.status === 400 ? 'invalid' : 'failed');
    } catch {
      setState('failed');
    }
  }

  if (state === 'done')
    return (
      <p className="notice" role="status">
        <strong>You’re on the list.</strong> We’ll write when there’s something to say.
      </p>
    );

  return (
    <form className="signup" onSubmit={submit}>
      <label htmlFor="newsletter-email">Email address</label>
      <div>
        <input id="newsletter-email" name="email" type="email" autoComplete="email" required maxLength={254} />
        <button className="button" disabled={state === 'sending'}>
          {state === 'sending' ? 'Signing up…' : 'Sign up'}
        </button>
      </div>
      <p className="small" role={state === 'idle' || state === 'sending' ? undefined : 'alert'}>
        {state === 'invalid' && 'That address doesn’t look right. Check it and try again.'}
        {state === 'failed' && 'We couldn’t save your address. Try again in a minute.'}
        {(state === 'idle' || state === 'sending') && (
          <>
            We store your address to send news about NorChain, nothing else. <Link href="/privacy">Privacy policy</Link>
          </>
        )}
      </p>
    </form>
  );
}
