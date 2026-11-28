import { NextResponse } from 'next/server';
import { getSupabaseClient } from '@/lib/supabase';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { contact?: string; source?: string };
    const rawContact = (body.contact ?? '').trim();

    const digitsOnly = rawContact.replace(/\D/g, '');
    const normalizedPhone =
      digitsOnly.length === 12 && digitsOnly.startsWith('91')
        ? digitsOnly.slice(2)
        : digitsOnly;

    const isEmail = EMAIL_REGEX.test(rawContact);
    const isPhone = INDIAN_PHONE_REGEX.test(normalizedPhone);

    if (!isEmail && !isPhone) {
      return NextResponse.json(
        { error: 'Please enter a valid email or 10-digit Indian mobile number.' },
        { status: 400 }
      );
    }

    const contact = isEmail ? rawContact.toLowerCase() : `+91${normalizedPhone}`;
    const supabase = getSupabaseClient();

    if (!supabase) {
      return NextResponse.json(
        {
          ok: true,
          mode: 'demo',
          message: 'Saved in preview mode. Add Supabase keys in Vercel to persist signups.',
        },
        { status: 201 }
      );
    }

    const { error } = await supabase.from('waitlist_signups').insert({
      contact,
      source: body.source || 'marketing_site',
    });

    if (error) {
      // Unique constraint violation (already signed up)
      if (error.code === '23505') {
        return NextResponse.json(
          { ok: true, alreadyRegistered: true, message: 'You are already on the SceneOn early access list!' },
          { status: 200 }
        );
      }
      return NextResponse.json(
        { error: 'Could not save your signup right now. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: true, message: 'You are on the SceneOn early access list!' },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
