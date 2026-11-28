'use client';

import { useState, type FormEvent } from 'react';

export function WaitlistForm({ source = 'marketing_site' }: { source?: string }) {
  const [contact, setContact] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Adding you to the list...' });

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact, source }),
      });
      const data = (await res.json()) as { message?: string; error?: string };

      if (!res.ok) {
        setStatus({ type: 'error', message: data.error || 'Something went wrong.' });
        return;
      }

      setContact('');
      setStatus({ type: 'success', message: data.message || 'You are on the early access list!' });
    } catch {
      setStatus({ type: 'error', message: 'Network error. Please try again.' });
    }
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="Email or 10-digit WhatsApp number"
          className="flex-1 rounded-2xl border border-white/15 bg-zinc-950 px-4 py-3.5 text-sm text-white placeholder-zinc-500 focus:border-lime-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status.type === 'loading'}
          className="rounded-2xl bg-lime-400 px-6 py-3.5 text-sm font-extrabold text-zinc-950 hover:bg-lime-300 disabled:opacity-60 transition whitespace-nowrap"
        >
          {status.type === 'loading' ? 'Joining...' : 'Join Waitlist'}
        </button>
      </form>
      {status.message && (
        <p
          className={`mt-3 text-xs font-semibold ${
            status.type === 'error' ? 'text-rose-400' : 'text-lime-400'
          }`}
        >
          {status.message}
        </p>
      )}
    </div>
  );
}
