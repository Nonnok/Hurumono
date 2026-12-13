import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

import * as Linking from 'expo-linking';
import type { Session, User } from '@supabase/supabase-js';
import { createSessionFromUrl, supabase } from '@hurumono/api';

type AuthContextType = {
  session: Session | null;
  user: User | null;
  loading: boolean;
};

const AuthContext =
  createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
};

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [ session, setSession ] = useState<Session | null>(null);
  const [ loading, setLoading ] = useState(true);
  const url = Linking.useLinkingURL();

  // マジックリンクからアプリが開かれたら、URLのトークンでログインする
  // セッションが確立すると onAuthStateChange 経由で session が更新される
  useEffect(() => {
    if ( !url ) return;

    createSessionFromUrl(url).catch((e) => {
      console.error('createSessionFromUrl error:', e);
    });
  }, [url]);

  useEffect(() => {
    // アプリ起動時のログイン状態を取得
    supabase.auth.getSession().then(({data}) => {
      setSession(data.session);
      setLoading(false);
    });

    // 認証状態の変更を監視
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => {
      subscription.unsubscribe();
    }
  }, []);

  const user = session?.user ?? null;

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        loading
      }}
    >
      { children }
    </AuthContext.Provider>
  );
}


export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    );
  }

  return context;
}
