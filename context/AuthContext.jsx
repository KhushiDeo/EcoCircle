import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../supabaseClient';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };

    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const value = {
    signUp: (data) => {
      if (!supabase) return Promise.reject({ message: "Supabase is not configured. Please add your project's credentials to the .env file." });
      return supabase.auth.signUp(data);
    },
    signIn: (data) => {
      if (!supabase) return Promise.reject({ message: "Supabase is not configured. Please add your project's credentials to the .env file." });
      return supabase.auth.signInWithPassword(data);
    },
    signOut: () => {
      if (!supabase) return Promise.resolve();
      return supabase.auth.signOut();
    },
    user,
    isSupabaseConnected: !!supabase,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
