'use client';

import { useState } from 'react';
import { ShieldAlert } from 'lucide-react';

type PactPolicy = 'FLEXIBLE' | 'COMMITTED' | 'FIXED_GIFT';

const PACT_DESC: Record<PactPolicy, string> = {
  FLEXIBLE: '100% refundable anytime before a booking or gift purchase is locked.',
  COMMITTED: 'Non-refundable once bookings are locked (unless another friend takes the spot).',
  FIXED_GIFT: 'Fixed split for gifts; if someone drops out before purchase, remaining friends re-split or adjust budget.',
};

const PRESETS = [
  { id: 'goa', label: 'Goa Trip · ₹30,000', budget: 30000, friends: 6, weeks: 10, pact: 'COMMITTED' as PactPolicy },
  { id: 'gift', label: 'Birthday Secret Gift · ₹6,000', budget: 6000, friends: 6, weeks: 4, pact: 'FIXED_GIFT' as PactPolicy },
  { id: 'trek', label: 'Coorg Trek · ₹18,000', budget: 18000, friends: 6, weeks: 6, pact: 'FLEXIBLE' as PactPolicy },
  { id: 'movie', label: 'Movie + Dinner · ₹4,800', budget: 4800, friends: 4, weeks: 2, pact: 'FLEXIBLE' as PactPolicy },
];

function formatInr(n: number) {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

export function SplitCalculator() {
  const [activePreset, setActivePreset] = useState('goa');
  const [budget, setBudget] = useState(30000);
  const [friends, setFriends] = useState(6);
  const [weeks, setWeeks] = useState(10);
  const [pact, setPact] = useState<PactPolicy>('COMMITTED');
  const [simulateDropout, setSimulateDropout] = useState(false);

  const activeFriends = simulateDropout ? Math.max(1, friends - 1) : friends;
  const totalPerPerson = Math.ceil(budget / activeFriends);
  const weeklyPerPerson = Math.ceil(totalPerPerson / weeks);
  const paidBeforeDropout = Math.ceil((budget / friends) * 0.3);
  const bookingWeek = Math.max(1, Math.ceil(weeks * 0.3));

  const checkpoints = [
    { label: 'Week 1 · Kickoff Save', tag: 'Streak Starts', amt: Math.ceil(budget / weeks), per: weeklyPerPerson },
    { label: `Week ${bookingWeek} · 30% Booking Checkpoint`, tag: 'Book Travel / Lock Gift', amt: Math.ceil(budget * 0.3), per: Math.ceil((budget * 0.3) / activeFriends) },
    { label: `Week ${weeks} · 100% Goal Ready`, tag: 'SceneOn!', amt: budget, per: totalPerPerson },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setActivePreset(p.id);
              setBudget(p.budget);
              setFriends(p.friends);
              setWeeks(p.weeks);
              setPact(p.pact);
            }}
            className={`rounded-full px-3.5 py-1.5 text-xs transition ${
              activePreset === p.id
                ? 'border border-lime-400/40 bg-lime-400/15 font-bold text-lime-300'
                : 'border border-white/10 bg-zinc-900 font-semibold text-zinc-300 hover:border-white/25'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-3xl border border-white/10 bg-zinc-900/80 p-6 space-y-6">
          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span className="text-zinc-300">Total Goal Budget</span>
              <span className="font-extrabold text-lime-400">{formatInr(budget)}</span>
            </div>
            <input type="range" min={2000} max={100000} step={1000} value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="w-full cursor-pointer" />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span className="text-zinc-300">Friends in Squad</span>
              <span className="font-extrabold text-white">{friends} friends</span>
            </div>
            <input type="range" min={2} max={15} step={1} value={friends} onChange={(e) => setFriends(Number(e.target.value))} className="w-full cursor-pointer" />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span className="text-zinc-300">Weeks Until Event</span>
              <span className="font-extrabold text-white">{weeks} {weeks === 1 ? 'week' : 'weeks'}</span>
            </div>
            <input type="range" min={1} max={24} step={1} value={weeks} onChange={(e) => setWeeks(Number(e.target.value))} className="w-full cursor-pointer" />
          </div>

          <div>
            <div className="text-sm font-semibold text-zinc-300 mb-2">Upfront Group Pact Rule</div>
            <div className="grid grid-cols-3 gap-2">
              {(['FLEXIBLE', 'COMMITTED', 'FIXED_GIFT'] as PactPolicy[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPact(key)}
                  className={`rounded-xl px-3 py-2 text-xs transition ${
                    pact === key
                      ? 'border border-lime-400/50 bg-lime-400/15 font-bold text-lime-300'
                      : 'border border-white/10 bg-zinc-950 font-semibold text-zinc-300'
                  }`}
                >
                  {key === 'FLEXIBLE' ? 'Flexible' : key === 'COMMITTED' ? 'Committed' : 'Fixed Gift'}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-zinc-400">{PACT_DESC[pact]}</p>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/80 px-4 py-3">
            <div>
              <div className="text-xs font-bold text-white">Simulate 1 Friend Dropping Out</div>
              <div className="text-[11px] text-zinc-400">After 30% booking checkpoint is locked</div>
            </div>
            <button
              type="button"
              onClick={() => setSimulateDropout((v) => !v)}
              aria-pressed={simulateDropout}
              className={`relative inline-flex h-7 w-12 items-center rounded-full transition ${
                simulateDropout ? 'bg-amber-400' : 'bg-zinc-700'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full transition ${
                  simulateDropout ? 'translate-x-6 bg-zinc-950' : 'translate-x-1 bg-white'
                }`}
              />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl border border-white/10 bg-zinc-900/80 p-6 flex flex-col justify-between space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-zinc-950 border border-lime-400/25 p-4">
              <div className="text-xs font-medium text-zinc-400">Weekly Save / Person</div>
              <div className="mt-1 text-3xl font-black text-lime-400">{formatInr(weeklyPerPerson)}</div>
            </div>
            <div className="rounded-2xl bg-zinc-950 border border-white/10 p-4">
              <div className="text-xs font-medium text-zinc-400">Total Share / Person</div>
              <div className="mt-1 text-3xl font-black text-white">{formatInr(totalPerPerson)}</div>
              <div className="text-[11px] text-zinc-500 mt-1">
                {simulateDropout ? `Re-split across ${activeFriends} remaining` : `Split across ${friends} friends`}
              </div>
            </div>
          </div>

          {simulateDropout && (
            <div className="rounded-2xl border border-amber-400/35 bg-amber-400/10 p-4 text-xs space-y-1">
              <div className="font-bold text-amber-300 flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4" />
                Group Pact Dropout Impact
              </div>
              <p className="text-amber-100/90 leading-relaxed">
                {pact === 'COMMITTED'
                  ? `Under Committed Pact (post-booking): Dropping friend forfeits ${formatInr(paidBeforeDropout)} already paid unless another friend takes their spot.`
                  : `Dropping friend is eligible for ${formatInr(paidBeforeDropout)} refund. Remaining ${activeFriends} friends adjust to ${formatInr(totalPerPerson)} each.`}
              </p>
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-zinc-400">Auto-Generated Milestones</span>
              <span className="font-semibold text-lime-400">{weeks} weekly checkpoints</span>
            </div>
            {checkpoints.map((c) => (
              <div key={c.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/90 px-4 py-3">
                <div>
                  <div className="text-xs font-bold text-white">{c.label}</div>
                  <div className="text-[11px] text-zinc-400">{c.tag} · {formatInr(c.per)}/person</div>
                </div>
                <span className="rounded-lg bg-zinc-900 border border-white/10 px-2.5 py-1 text-xs font-extrabold text-lime-400">
                  {formatInr(c.amt)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
