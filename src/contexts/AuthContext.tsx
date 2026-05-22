import React, { createContext, useEffect, useMemo, useState } from 'react';
import { AuthRole, AuthUser, StoredUser } from '../types';

interface RegisterClientData {
  name: string;
  email: string;
  password: string;
}

interface AuthContextValue {
  currentUser: AuthUser | null;
  login: (email: string, password: string) => AuthUser;
  registerClient: (data: RegisterClientData) => AuthUser;
  logout: () => void;
}

const SESSION_KEY = 'eventcore_session_user';
const CLIENT_USERS_KEY = 'eventcore_registered_clients';

const SYSTEM_USERS: StoredUser[] = [
  { email: 'admin@eventcore.pl', name: 'Administrator', role: 'admin', password: 'admin123' },
  { email: 'koordynator@eventcore.pl', name: 'Koordynator', role: 'coordinator', password: 'koord123' },
  { email: 'technik@eventcore.pl', name: 'Technik', role: 'technician', password: 'technik123' },
  { email: 'klient@eventcore.pl', name: 'Klient testowy', role: 'client', password: 'klient123' },
];

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function safeParse<T>(value: string | null, fallback: T): T {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function toSessionUser(user: StoredUser): AuthUser {
  return { email: user.email, name: user.name, role: user.role };
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() =>
    safeParse<AuthUser | null>(localStorage.getItem(SESSION_KEY), null)
  );
  const [clientUsers, setClientUsers] = useState<StoredUser[]>(() =>
    safeParse<StoredUser[]>(localStorage.getItem(CLIENT_USERS_KEY), [])
  );

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(CLIENT_USERS_KEY, JSON.stringify(clientUsers));
  }, [clientUsers]);

  const users = useMemo(() => [...SYSTEM_USERS, ...clientUsers], [clientUsers]);

  const login = (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find(
      u => u.email.toLowerCase() === normalizedEmail && u.password === password
    );

    if (!user) {
      throw new Error('Nieprawidłowy e-mail lub hasło.');
    }

    const sessionUser = toSessionUser(user);
    setCurrentUser(sessionUser);
    return sessionUser;
  };

  const registerClient = ({ name, email, password }: RegisterClientData) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!name.trim() || !normalizedEmail || !password) {
      throw new Error('Uzupełnij wszystkie pola.');
    }

    if (users.some(u => u.email.toLowerCase() === normalizedEmail)) {
      throw new Error('Konto o takim adresie e-mail już istnieje.');
    }

    const newUser: StoredUser = {
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'client' as AuthRole,
    };

    setClientUsers(prev => [...prev, newUser]);
    const sessionUser = toSessionUser(newUser);
    setCurrentUser(sessionUser);
    return sessionUser;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, registerClient, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

