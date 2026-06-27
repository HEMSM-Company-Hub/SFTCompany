import { useState, useEffect, useCallback } from 'react';
import { getSupabase } from '../lib/supabase';

export function useAuth() {
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null);
  const [loading, setLoading] = useState(true);

  const checkSession = useCallback(async () => {
    const client = getSupabase();
    if (!client) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const { data, error } = await client.auth.getSession();
      if (error || !data.session) {
        setUser(null);
      } else {
        setUser(data.session.user);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
    const client = getSupabase();
    if (!client) return;
    const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => {
      listener.subscription.unsubscribe();
    };
  }, [checkSession]);

  const login = async (email: string, password: string) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (!error && data.user) setUser(data.user);
    return { error };
  };

  const logout = async () => {
    const client = getSupabase();
    if (!client) return;
    await client.auth.signOut();
    setUser(null);
  };

  return { user, loading, login, logout };
}
