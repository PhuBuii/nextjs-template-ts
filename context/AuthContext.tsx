'use client';

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';

type User = {
  id: string | number;
  email?: string;
  [key: string]: any;
};

type AuthState = {
  user: User | null;
  loading: boolean;
};

type LoginPayload = {
  email: string;
  password: string;
};

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
};

type AuthAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: AuthState = {
  user: null,
  loading: true,
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Lấy user hiện tại từ cookie (me endpoint)
  useEffect(() => {
    const fetchMe = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        const res = await fetch('/api/auth/me', {
          credentials: 'include',
        });

        if (!res.ok) {
          dispatch({ type: 'SET_USER', payload: null });
          return;
        }

        const data = await res.json();
        dispatch({ type: 'SET_USER', payload: data.user || null });
      } catch (error) {
        console.error(error);
        dispatch({ type: 'SET_USER', payload: null });
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    fetchMe();
  }, []);

  const login = async (payload: LoginPayload) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error('Login failed');
    }

    const data = await res.json();
    dispatch({ type: 'SET_USER', payload: data.user || null });
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error(error);
    } finally {
      dispatch({ type: 'SET_USER', payload: null });
    }
  };

  const value: AuthContextValue = {
    user: state.user,
    loading: state.loading,
    isAuthenticated: !!state.user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
