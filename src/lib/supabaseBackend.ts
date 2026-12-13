import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Backend, Result, Subscription, User } from './types';

// Supabase Auth needs an email, but children only give a username. Each
// username is turned into an address on a domain that never receives mail.
// In Supabase: Authentication > Providers > Email > turn OFF "Confirm email".
const AUTH_DOMAIN = (import.meta.env.VITE_AUTH_EMAIL_DOMAIN as string | undefined) || 'users.invalid';

function authEmail(username: string) {
  return `${username.toLowerCase()}@${AUTH_DOMAIN}`;
}

type ProfileRow = {
  id: string;
  username: string;
  age: number;
  created_at: string;
  guardian_aware_at: string | null;
  seen_sign_off_notice: boolean;
  completed_lessons: string[];
};

type SubscriptionRow = {
  status: Subscription['status'];
  price_rand: number;
  parent_email: string;
  parent_consent_at: string;
  created_at: string;
};

function friendly(message: string): string {
  if (/already registered|already exists/i.test(message)) return 'That username is taken. Try another one.';
  if (/invalid login credentials/i.test(message)) return 'That username or password is not right.';
  if (/password/i.test(message)) return 'Please choose a longer password.';
  return 'Something went wrong. Please try again.';
}

export function createSupabaseBackend(url: string, anonKey: string): Backend {
  const db: SupabaseClient = createClient(url, anonKey);

  async function load(userId: string): Promise<User | null> {
    const { data: p } = await db.from('profiles').select('*').eq('id', userId).maybeSingle<ProfileRow>();
    if (!p) return null;
    const { data: s } = await db
      .from('subscriptions')
      .select('status, price_rand, parent_email, parent_consent_at, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle<SubscriptionRow>();
    return {
      id: p.id,
      username: p.username,
      age: p.age,
      createdAt: p.created_at,
      guardianAwareAt: p.guardian_aware_at,
      seenSignOffNotice: p.seen_sign_off_notice,
      completedLessons: p.completed_lessons ?? [],
      subscription: s
        ? { status: s.status, priceRand: s.price_rand, parentEmail: s.parent_email, parentConsentAt: s.parent_consent_at, startedAt: s.created_at }
        : null,
    };
  }

  return {
    kind: 'supabase',

    async current() {
      const { data } = await db.auth.getUser();
      return data.user ? load(data.user.id) : null;
    },

    async signUp({ username, password, age, guardianAware }): Promise<Result> {
      // The profile row is created by a database trigger from this metadata
      // (see supabase/schema.sql), so it exists even before the first load.
      const { data, error } = await db.auth.signUp({
        email: authEmail(username),
        password,
        options: { data: { username, age, guardian_aware: age < 18 && guardianAware } },
      });
      if (error) return { error: friendly(error.message) };
      if (!data.session || !data.user) {
        return { error: 'Sign-up needs "Confirm email" turned off in Supabase. See README.' };
      }
      const user = await load(data.user.id);
      return user ? { user } : { error: 'Your account was made, but we could not load it. Please log in.' };
    },

    async logIn(username, password) {
      const { data, error } = await db.auth.signInWithPassword({ email: authEmail(username), password });
      if (error || !data.user) return { error: friendly(error?.message ?? '') };
      const user = await load(data.user.id);
      return user ? { user } : { error: 'Something went wrong. Please try again.' };
    },

    async logOut() {
      await db.auth.signOut();
    },

    async saveProfile(user) {
      const { error } = await db
        .from('profiles')
        .update({ age: user.age, guardian_aware_at: user.guardianAwareAt, seen_sign_off_notice: user.seenSignOffNotice, completed_lessons: user.completedLessons })
        .eq('id', user.id);
      return error ? friendly(error.message) : null;
    },

    async requestSubscription(user, parentEmail) {
      // Records the parent's details and consent as "pending". Only the
      // payment provider's webhook (server side) may set it to "active".
      const { error } = await db.from('subscriptions').insert({
        user_id: user.id,
        parent_email: parentEmail,
        parent_consent_at: new Date().toISOString(),
        price_rand: 25,
        status: 'pending',
      });
      if (error) return { error: friendly(error.message) };
      const updated = await load(user.id);
      return updated ? { user: updated } : { error: 'Something went wrong. Please try again.' };
    },

    async deleteAccount() {
      const { error } = await db.rpc('delete_my_account');
      if (error) return friendly(error.message);
      await db.auth.signOut();
      return null;
    },
  };
}
