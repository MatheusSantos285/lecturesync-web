import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { TOKEN_KEY, USER_KEY, UNAUTHORIZED_EVENT } from '../services/api';

const AuthContext = createContext(null);

function readStoredSession() {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const storedUser = localStorage.getItem(USER_KEY);
    if (token && storedUser) {
      return { token, user: JSON.parse(storedUser) };
    }
  } catch {
    // Ignora dados de sessão corrompidos.
  }
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  return { token: null, user: null };
}

function persistSession({ accessToken, usuario }) {
  localStorage.setItem(TOKEN_KEY, accessToken);
  localStorage.setItem(USER_KEY, JSON.stringify(usuario));
}

export function AuthProvider({ children }) {
  const initial = useCallback(readStoredSession, [])();
  const [token, setToken] = useState(initial.token);
  const [user, setUser] = useState(initial.user);
  const [loading, setLoading] = useState(false);

  const signOut = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => signOut();
    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
  }, [signOut]);

  const signIn = useCallback(async (credentials) => {
    setLoading(true);
    try {
      const response = await authService.login(credentials);
      persistSession(response);
      setToken(response.accessToken);
      setUser(response.usuario);
      return response;
    } finally {
      setLoading(false);
    }
  }, []);

  const signUp = useCallback(async (credentials) => {
    setLoading(true);
    try {
      const response = await authService.register(credentials);
      persistSession(response);
      setToken(response.accessToken);
      setUser(response.usuario);
      return response;
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ signed: Boolean(token), token, user, loading, signIn, signUp, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider.');
  }
  return context;
}
