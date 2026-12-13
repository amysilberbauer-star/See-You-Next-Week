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

export const AGE_GROUP_LABEL: Record<AgeGroup, string> = {
  children: 'Children · Gr 1–7',
  teens: 'Teens · Gr 8–12',
  adults: 'Adults',
};

export const USERNAME_RULE = /^[A-Za-z0-9_]{3,20}$/;

/** Shared checks, run before either backend is called. */
export function validateSignUp({ username, password, age, guardianAware }: SignUpInput): string | null {
  if (!USERNAME_RULE.test(username)) return 'Use 3 to 20 letters, numbers or _ for your username.';
  if (password.length < 8) return 'Your password needs at least 8 characters.';
  if (!Number.isInteger(age) || age < 5 || age > 120) return 'Please choose your age.';
  if (age < 18 && !guardianAware) return 'Please tick the box to say your parent or guardian knows you are using this app.';
  return null;
}

export function hasActiveSubscription(user: User | null): boolean {
  return user?.subscription?.status === 'active';
}
