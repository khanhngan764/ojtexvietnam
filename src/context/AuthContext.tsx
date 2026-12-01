import { createContext, useContext, useState, ReactNode } from 'react';

interface AuthContextValue {
  token: string | null;
  expiresAt: number | null;
  isAuthenticated: boolean;
  setSession: (token: string, expiresAt: number) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Keep Bearer session token in React memory only (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState<number | null>(null);

  const isAuthenticated = Boolean(token && (!expiresAt || expiresAt > Date.now()));

  const setSession = (nextToken: string, nextExpiresAt: number) => {
    setToken(nextToken);
    setExpiresAt(nextExpiresAt);
  };

  const logout = () => {
    setToken(null);
    setExpiresAt(null);
  };

  return (
    <AuthContext.Provider value={{ token, expiresAt, isAuthenticated, setSession, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
