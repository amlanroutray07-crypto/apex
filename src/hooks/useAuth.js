import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const GUEST_USER = {
  id: 'guest-user-apex',
  email: 'guest@apex.app',
  user_metadata: { display_name: 'ATHLETE' },
};

export function useAuth() {
  const [user, setUser] = useState(GUEST_USER);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Try to get real session, fall back to guest
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? GUEST_USER);
    }).catch(() => {
      setUser(GUEST_USER);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? GUEST_USER);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  };

  const signUp = async (email, password, displayName) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName,
        },
      },
    });
    if (error) throw error;
    return data;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(GUEST_USER);
  };

  return { user, loading, signIn, signUp, signOut };
}
