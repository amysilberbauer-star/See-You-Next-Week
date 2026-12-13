export type AgeGroup = 'children' | 'teens' | 'adults';

export type Subscription = {
  /** 'active' is only ever set by the payment provider (or the local demo). */
  status: 'pending' | 'active' | 'cancelled';
  priceRand: number;
  parentEmail: string;
  parentConsentAt: string;
  startedAt: string;
};

export type User = {
  id: string;
  username: string;
  age: number;
  createdAt: string;
  /** Under-18s tick "my parent or guardian knows I am using this app". */
  guardianAwareAt: string | null;
  seenSignOffNotice: boolean;
  completedLessons: string[];
  subscription: Subscription | null;
};

export type SignUpInput = { username: string; password: string; age: number; guardianAware: boolean };

/** error is an i18n key such as 'err.taken' (or a raw message for set-up problems). */
export type Result = { user?: User; error?: string };

export interface Backend {
  kind: 'local' | 'supabase';
  current(): Promise<User | null>;
  signUp(input: SignUpInput): Promise<Result>;
  logIn(username: string, password: string): Promise<Result>;
  logOut(): Promise<void>;
  /** Saves the fields a user can change: age, notice seen, progress. */
  saveProfile(user: User): Promise<string | null>;
  requestSubscription(user: User, parentEmail: string): Promise<Result>;
  deleteAccount(user: User): Promise<string | null>;
}

export function ageGroupFor(age: number): AgeGroup {
  if (age < 14) return 'children';
  if (age < 18) return 'teens';
  return 'adults';
}


export const USERNAME_RULE = /^[A-Za-z0-9_]{3,20}$/;

/** Shared checks, run before either backend is called. Returns an i18n error key. */
export function validateSignUp({ username, password, age, guardianAware }: SignUpInput): string | null {
  if (!USERNAME_RULE.test(username)) return 'err.username';
  if (password.length < 8) return 'err.password';
  if (!Number.isInteger(age) || age < 5 || age > 120) return 'err.age';
  if (age < 18 && !guardianAware) return 'err.guardian';
  return null;
}

export function hasActiveSubscription(user: User | null): boolean {
  return user?.subscription?.status === 'active';
}
