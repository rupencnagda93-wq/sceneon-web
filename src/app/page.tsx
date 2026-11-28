import Link from 'next/link';
import { ArrowRight, Gift, IndianRupee, Receipt, ArrowLeftRight } from 'lucide-react';
import { SplitCalculator } from '@/components/SplitCalculator';
import { WaitlistForm } from '@/components/WaitlistForm';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-zinc-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime-400 text-zinc-950 font-black text-lg">
              S
            </div>
            <span className="text-lg font-extrabold tracking-tight text-white">SceneOn</span>
            <span className="hidden sm:inline-flex items-center rounded-full border border-lime-400/30 bg-lime-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-lime-300">
              India · UPI-First
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-300">
            <a href="#modes" className="hover:text-white transition">How It Works</a>
            <a href="#calculator" className="hover:text-white transition">Split Calculator</a>
            <Link href="/join/goa-26" className="hover:text-white transition">Live Invite Demo</Link>
          </nav>

          <a href="#waitlist" className="rounded-xl bg-lime-400 px-4 py-2 text-sm font-bold text-zinc-950 hover:bg-lime-300 transition">
            Join Waitlist
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="pt-14 pb-20 sm:pt-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-zinc-300">
                <span className="h-2 w-2 rounded-full bg-lime-400" />
                Zero money held by us · 100% direct UPI
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.06]">
                Make it out of the <span className="text-lime-400">group chat.</span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed">
                Save together with friends for Goa trips, weekend treks, movie nights, and secret birthday or wedding gifts—with small weekly ₹ checkpoints, upfront dropout rules, and receipt-backed transparency.
              </p>

              <div className="flex flex-wrap gap-3">
                <a href="#waitlist" className="inline-flex items-center gap-2 rounded-2xl bg-lime-400 px-6 py-3.5 text-sm font-extrabold text-zinc-950 hover:bg-lime-300 transition">
                  Get Early Access <ArrowRight className="h-4 w-4" />
                </a>
                <Link href="/join/goa-26" className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-zinc-900 px-5 py-3.5 text-sm font-bold text-white hover:bg-zinc-800 transition">
                  Preview Web Invite Card
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-zinc-900 p-6 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-sky-400 uppercase tracking-wider">Individual Save Mode</span>
                  <span className="rounded-full bg-lime-400/15 px-2.5 py-0.5 font-bold text-lime-300">62% Funded</span>
                </div>
                <h2 className="text-2xl font-black text-white">Goa Dec Trip · 6 Friends</h2>
                <div className="h-2.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                  <div className="h-full w-[62%] rounded-full bg-lime-400" />
                </div>
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>₹15,000 / ₹24,000 tracked</span>
                  <span className="text-lime-400 font-bold">₹500 / week</span>
                </div>
                <div className="rounded-2xl bg-zinc-950 border border-white/10 p-3.5 text-xs text-zinc-300">
                  <span className="font-bold text-white">Upfront Group Pact:</span> Committed — refundable until train tickets are booked at 30%.
                </div>
                <div className="flex gap-2">
                  <Link href="/join/goa-26" className="flex-1 text-center rounded-xl bg-lime-400 py-2.5 text-xs font-extrabold text-zinc-950">
                    Open Trip Invite
                  </Link>
                  <Link href="/join/sec-9x2" className="flex-1 text-center rounded-xl border border-violet-400/40 bg-violet-500/15 py-2.5 text-xs font-bold text-violet-300">
                    Open Secret Gift
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Two Modes */}
        <section id="modes" className="border-t border-white/10 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-lime-400">Zero-Holding Architecture</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">Two ways to save. Zero money locked with us.</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-6 space-y-3">
                <span className="inline-block rounded-full bg-lime-400/15 px-3 py-1 text-xs font-bold text-lime-300">
                  Gifts · Parties · Weekend Treks
                </span>
                <h3 className="text-xl font-black text-white">Treasurer Pool Mode</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Nominate one trusted friend as Treasurer. Members tap Pay via UPI to open GPay, PhonePe, or Paytm pre-filled with the exact ₹ share, and every expense requires a photo receipt.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-6 space-y-3">
                <span className="inline-block rounded-full bg-sky-400/15 px-3 py-1 text-xs font-bold text-sky-300">
                  Big Group Trips
                </span>
                <h3 className="text-xl font-black text-white">Individual Save Mode</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Everyone saves weekly checkpoints in their own bank account and builds streaks in SceneOn. Real UPI transfers happen only at booking milestones when tickets or stays are locked.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Calculator */}
        <section id="calculator" className="border-t border-white/10 bg-zinc-900/35 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-lime-400">Small Milestones Over Lump Sums</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">Plan your squad’s weekly ₹ split</h2>
            </div>
            <SplitCalculator />
          </div>
        </section>

        {/* Guardrails */}
        <section className="border-t border-white/10 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-5 space-y-2.5">
              <Receipt className="h-6 w-6 text-lime-400" />
              <h3 className="font-bold text-white">Receipt-Backed Ledger</h3>
              <p className="text-xs text-zinc-400">Mandatory bill/screenshot upload for every pool expense.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-5 space-y-2.5">
              <ArrowLeftRight className="h-6 w-6 text-violet-400" />
              <h3 className="font-bold text-white">Treasurer Handoff</h3>
              <p className="text-xs text-zinc-400">Reassign Treasurer anytime with one pre-filled UPI balance transfer.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-5 space-y-2.5">
              <Gift className="h-6 w-6 text-sky-400" />
              <h3 className="font-bold text-white">Secret Gift Mode</h3>
              <p className="text-xs text-zinc-400">Hidden birthday/wedding pots with gift polls & privacy-safe invite previews.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-5 space-y-2.5">
              <IndianRupee className="h-6 w-6 text-amber-400" />
              <h3 className="font-bold text-white">Zero UPI Fees</h3>
              <p className="text-xs text-zinc-400">100% free P2P saving; monetized via optional partner gift cards & bookings.</p>
            </div>
          </div>
        </section>

        {/* Waitlist */}
        <section id="waitlist" className="border-t border-white/10 bg-zinc-900/50 py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center space-y-5">
            <h2 className="text-3xl sm:text-4xl font-black text-white">Join the SceneOn India Beta</h2>
            <p className="text-sm sm:text-base text-zinc-400">
              Drop your email or 10-digit WhatsApp number to get early access when we launch.
            </p>
            <WaitlistForm />
          </div>
        </section>
      </main>
    </div>
  );
}
