import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { backend } from '../lib/backend';
import { validateSignUp, type SignUpInput, type User } from '../lib/types';

type Ctx = {
  user: User | null;
  loading: boolean;
  signUp: (input: SignUpInput) => Promise<string | null>;
  logIn: (username: string, password: string) => Promise<string | null>;
  logOut: () => Promise<void>;
  /** Changes the user's own fields and saves them. */
  update: (patch: Partial<Pick<User, 'age' | 'guardianAwareAt' | 'seenSignOffNotice' | 'completedLessons'>>) => Promise<void>;
  requestSubscription: (parentEmail: string) => Promise<string | null>;
  deleteAccount: () => Promise<string | null>;
};

const UserContext = createContext<Ctx | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    backend.current().then((u) => {
      setUser(u);
      setLoading(false);
    });
  }, []);

  const signUp = useCallback(async (input: SignUpInput) => {
    const invalid = validateSignUp(input);
    if (invalid) return invalid;
    const { user: created, error } = await backend.signUp(input);
    if (created) setUser(created);
    return error ?? null;
  }, []);

  const logIn = useCallback(async (username: string, password: string) => {
    const { user: found, error } = await backend.logIn(username.trim(), password);
    if (found) setUser(found);
    return error ?? null;
  }, []);

  const logOut = useCallback(async () => {
    await backend.logOut();
    setUser(null);
  }, []);

  const update = useCallback<Ctx['update']>(async (patch) => {
    if (!user) return;
    const next = { ...user, ...patch };
    setUser(next);
    const error = await backend.saveProfile(next);
    if (error) setUser(user);
  }, [user]);

  const requestSubscription = useCallback(async (parentEmail: string) => {
    if (!user) return 'Please log in first.';
    const { user: updated, error } = await backend.requestSubscription(user, parentEmail);
    if (updated) setUser(updated);
    return error ?? null;
  }, [user]);

  const deleteAccount = useCallback(async () => {
    if (!user) return null;
    const error = await backend.deleteAccount(user);
    if (!error) setUser(null);
    return error;
  }, [user]);

  const value = useMemo(
    () => ({ user, loading, signUp, logIn, logOut, update, requestSubscription, deleteAccount }),
    [user, loading, signUp, logIn, logOut, update, requestSubscription, deleteAccount],
  );
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser(): Ctx {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used inside UserProvider');
  return ctx;
}
