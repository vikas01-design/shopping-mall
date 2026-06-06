import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'signup'

  const openSignIn = useCallback(() => {
    setAuthMode('signin');
    setIsAuthOpen(true);
  }, []);

  const openSignUp = useCallback(() => {
    setAuthMode('signup');
    setIsAuthOpen(true);
  }, []);

  const signIn = useCallback((email, password) => {
    // Simulated sign-in — replace with real API call
    if (email && password) {
      setUser({ email, name: email.split('@')[0] });
      setIsAuthOpen(false);
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  }, []);

  const signUp = useCallback((name, email, password) => {
    // Simulated sign-up — replace with real API call
    if (name && email && password) {
      setUser({ email, name });
      setIsAuthOpen(false);
      return { success: true };
    }
    return { success: false, error: 'Please fill in all fields' };
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthOpen,
      authMode,
      setAuthMode,
      setIsAuthOpen,
      openSignIn,
      openSignUp,
      signIn,
      signUp,
      signOut,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
