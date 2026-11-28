import type { Metadata } from 'next';
import Link from 'next/link';
import { getSupabaseClient } from '@/lib/supabase';
import { WaitlistForm } from '@/components/WaitlistForm';

interface InvitePreview {
  invite_code: string;
  title: string;
  saving_mode: 'TREASURER_POOL' | 'INDIVIDUAL_SAVE';
  target_amount_inr: number;
  frequency: string;
  target_date: string;
  dropout_policy: string;
  pact_summary: string;
  is_secret_gift: boolean;
  member_count: number;
}

const DEMO_INVITES: Record<string, InvitePreview> = {
  'goa-26': {
    invite_code: 'goa-26',
    title: 'Goa Dec Trip · 4 Days',
    saving_mode: 'INDIVIDUAL_SAVE',
    target_amount_inr: 30000,
    frequency: 'WEEKLY',
    target_date: '2026-12-20',
    dropout_policy: 'COMMITTED',
    pact_summary: 'Non-refundable once train tickets and stay are booked, unless another friend takes your spot.',
    is_secret_gift: false,
    member_count: 6,
  },
  'sec-9x2': {
    invite_code: 'sec-9x2',
    title: 'Secret Birthday Surprise',
    saving_mode: 'TREASURER_POOL',
    target_amount_inr: 6000,
    frequency: 'WEEKLY',
    target_date: '2026-12-10',
    dropout_policy: 'FIXED_GIFT',
    pact_summary: 'Fixed gift split — if anyone drops out before purchase, the squad is notified immediately to adjust.',
    is_secret_gift: true,
    member_count: 6,
  },
};

async function fetchInvite(code: string): Promise<InvitePreview | null> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase.rpc('get_public_invite_preview', {
      p_invite_code: code,
    });
    if (!error && Array.isArray(data) && data.length > 0) {
      return data[0] as InvitePreview;
    }
  }
  return DEMO_INVITES[code] ?? null;
}

/**
 * Dynamic OpenGraph metadata for WhatsApp previews.
 * Protects Secret Gift Mode by never leaking the recipient's name in link previews.
 */
export async function generateMetadata({ params }: { params: { code: string } }): Promise<Metadata> {
  const invite = await fetchInvite(params.code);
  if (!invite) {
    return { title: 'Invite Not Found — SceneOn' };
  }
  if (invite.is_secret_gift) {
    return {
      title: "Shhh! You're invited to a Secret Plan on SceneOn",
      description: 'Open to view your weekly ₹ share, Upfront Group Pact, and vote on the gift idea.',
    };
  }
  return {
    title: `Join "${invite.title}" on SceneOn`,
    description: `Target ₹${invite.target_amount_inr.toLocaleString('en-IN')} · ${invite.dropout_policy} Pact · Tap to lock in your spot.`,
  };
}

export default async function JoinInvitePage({ params }: { params: { code: string } }) {
  const invite = await fetchInvite(params.code);

  if (!invite) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-3xl border border-white/10 bg-zinc-900 p-8 text-center space-y-4">
          <h1 className="text-2xl font-black text-white">Invite Link Expired or Invalid</h1>
          <p className="text-sm text-zinc-400">Ask your friend for a fresh SceneOn invite link, or explore how SceneOn works.</p>
          <Link href="/" className="inline-block rounded-2xl bg-lime-400 px-5 py-3 text-sm font-extrabold text-zinc-950">
            Back to SceneOn
          </Link>
        </div>
      </main>
    );
  }

  const perMemberInr = Math.ceil(invite.target_amount_inr / Math.max(1, invite.member_count));

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-[2rem] border border-white/15 bg-zinc-900/90 p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime-400 text-zinc-950 font-black">S</div>
            <span className="font-extrabold text-white">SceneOn</span>
          </Link>
          <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${invite.is_secret_gift ? 'bg-violet-500/20 text-violet-300' : 'bg-lime-400/15 text-lime-300'}`}>
            {invite.is_secret_gift ? '🔒 Secret Gift Mode' : invite.saving_mode === 'TREASURER_POOL' ? 'Treasurer Pool' : 'Individual Save'}
          </span>
        </div>

        <div>
          <h1 className="text-2xl font-black text-white">
            {invite.is_secret_gift ? 'You’re Invited to a Secret Plan' : invite.title}
          </h1>
          <p className="mt-1 text-xs text-zinc-400">
            Target date: {invite.target_date} · {invite.member_count} friends in squad
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-zinc-950 border border-white/10 p-4">
            <div className="text-[11px] text-zinc-400">Goal Target</div>
            <div className="mt-0.5 text-xl font-black text-white">₹{invite.target_amount_inr.toLocaleString('en-IN')}</div>
          </div>
          <div className="rounded-2xl bg-zinc-950 border border-lime-400/30 p-4">
            <div className="text-[11px] text-zinc-400">Est. Your Share</div>
            <div className="mt-0.5 text-xl font-black text-lime-400">₹{perMemberInr.toLocaleString('en-IN')}</div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-950/90 p-4 space-y-1">
          <div className="text-xs font-bold text-white">Upfront Group Pact: {invite.dropout_policy}</div>
          <p className="text-xs text-zinc-400 leading-relaxed">{invite.pact_summary}</p>
        </div>

        <div className="space-y-3 pt-2 border-t border-white/10">
          <p className="text-xs text-zinc-300 text-center font-medium">
            SceneOn mobile beta is opening soon. Enter your WhatsApp or email to reserve your spot in this squad:
          </p>
          <WaitlistForm source={`invite_${invite.invite_code}`} />
        </div>
      </div>
    </main>
  );
}
