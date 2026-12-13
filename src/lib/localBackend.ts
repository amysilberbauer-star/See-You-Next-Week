import type { Backend, Result, SignUpInput, User } from './types';

// Used when no Supabase keys are set: everything stays in this browser only.
// Good for trying the app out; not for real children's data.

const USERS_KEY = 'syn.users';
const SESSION_KEY = 'syn.session';

type Stored = User & { passwordHash: string };
type Store = Record<string, Stored>;

function readStore(): Store {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '{}') as Store;
  } catch {
    return {};
  }
}

function writeStore(store: Store) {
  localStorage.setItem(USERS_KEY, JSON.stringify(store));
}

async function hash(username: string, password: string): Promise<string> {
  const data = new TextEncoder().encode(`${username.toLowerCase()}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function strip({ passwordHash: _ignored, ...user }: Stored): User {
  return user;
}

export const localBackend: Backend = {
  kind: 'local',

  async current() {
    const name = localStorage.getItem(SESSION_KEY);
    const found = name ? readStore()[name.toLowerCase()] : undefined;
    return found ? strip(found) : null;
  },

  async signUp({ username, password, age, guardianAware }: SignUpInput): Promise<Result> {
    const store = readStore();
    if (store[username.toLowerCase()]) return { error: 'That username is taken. Try another one.' };
    const now = new Date().toISOString();
    const stored: Stored = {
      id: crypto.randomUUID(),
      username,
      age,
      createdAt: now,
      guardianAwareAt: age < 18 && guardianAware ? now : null,
      seenSignOffNotice: false,
      completedLessons: [],
      subscription: null,
      passwordHash: await hash(username, password),
    };
    store[username.toLowerCase()] = stored;
    writeStore(store);
    localStorage.setItem(SESSION_KEY, username);
    return { user: strip(stored) };
  },

  async logIn(username, password) {
    const found = readStore()[username.toLowerCase()];
    if (!found || found.passwordHash !== (await hash(found.username, password))) {
      return { error: 'That username or password is not right.' };
    }
    localStorage.setItem(SESSION_KEY, found.username);
    return { user: strip(found) };
  },

  async logOut() {
    localStorage.removeItem(SESSION_KEY);
  },

  async saveProfile(user) {
    const store = readStore();
    const key = user.username.toLowerCase();
    if (!store[key]) return 'Account not found.';
    store[key] = { ...store[key], ...user };
    writeStore(store);
    return null;
  },

  async requestSubscription(user, parentEmail) {
    // Demo only: no payment is taken, the subscription is simply switched on.
    const now = new Date().toISOString();
    const updated: User = {
      ...user,
      subscription: { status: 'active', priceRand: 25, parentEmail, parentConsentAt: now, startedAt: now },
    };
    const error = await this.saveProfile(updated);
    return error ? { error } : { user: updated };
  },

  async deleteAccount(user) {
    const store = readStore();
    delete store[user.username.toLowerCase()];
    writeStore(store);
    localStorage.removeItem(SESSION_KEY);
    return null;
  },
};
