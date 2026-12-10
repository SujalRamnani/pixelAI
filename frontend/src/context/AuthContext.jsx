import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

const DEFAULT_USER = {
  id: 'usr_demo_01',
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  plan: 'free',
  credits: 10,
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('pixelai_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return Boolean(localStorage.getItem('pixelai_token')) || localStorage.getItem('pixelai_auth') !== 'false';
  });

  const [loading, setLoading] = useState(false);

  const [images, setImages] = useState(() => {
    const saved = localStorage.getItem('pixelai_images');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const token = localStorage.getItem('pixelai_token');
    if (!token) return;

    setLoading(true);
    api
      .get('/auth/me')
      .then((res) => {
        if (res.data?.user) {
          setUser(res.data.user);
          localStorage.setItem('pixelai_user', JSON.stringify(res.data.user));
          setIsAuthenticated(true);
        }
      })
      .catch(() => {
        localStorage.removeItem('pixelai_token');
        localStorage.setItem('pixelai_auth', 'false');
        setIsAuthenticated(false);
      })
      .finally(() => setLoading(false));
  }, []);

  const loginWithGoogle = async (idToken) => {
    if (idToken) {
      const res = await api.post('/auth/google', { idToken });
      const { token, user: loggedInUser } = res.data;
      localStorage.setItem('pixelai_token', token);
      localStorage.setItem('pixelai_user', JSON.stringify(loggedInUser));
      localStorage.setItem('pixelai_auth', 'true');
      setUser(loggedInUser);
      setIsAuthenticated(true);
      return loggedInUser;
    }

    localStorage.setItem('pixelai_auth', 'true');
    localStorage.setItem('pixelai_user', JSON.stringify(user || DEFAULT_USER));
    setIsAuthenticated(true);
    if (!user) setUser(DEFAULT_USER);
    return user || DEFAULT_USER;
  };

  const logout = async () => {
    try {
      if (localStorage.getItem('pixelai_token')) {
        await api.post('/auth/logout');
      }
    } catch {
      // Ignore network errors on logout
    } finally {
      localStorage.removeItem('pixelai_token');
      localStorage.setItem('pixelai_auth', 'false');
      setIsAuthenticated(false);
    }
  };

  const updateProfile = async (updates) => {
    if (localStorage.getItem('pixelai_token') && updates.name) {
      try {
        const res = await api.put('/users/profile', { name: updates.name });
        if (res.data?.user) {
          setUser(res.data.user);
          localStorage.setItem('pixelai_user', JSON.stringify(res.data.user));
          return;
        }
      } catch {
        // Fallback to local state if offline
      }
    }

    setUser((prev) => {
      const next = { ...prev, ...updates };
      localStorage.setItem('pixelai_user', JSON.stringify(next));
      return next;
    });
  };

  const deductCredit = (amount = 1) => {
    if (!user || user.credits < amount) return false;
    updateProfile({ credits: user.credits - amount });
    return true;
  };

  const addHistoryImage = (item) => {
    setImages((prev) => {
      const next = [{ id: Date.now().toString(), createdAt: new Date().toISOString(), ...item }, ...prev];
      localStorage.setItem('pixelai_images', JSON.stringify(next.slice(0, 30)));
      return next;
    });
  };

  const deleteHistoryImage = (id) => {
    setImages((prev) => {
      const next = prev.filter((img) => img.id !== id);
      localStorage.setItem('pixelai_images', JSON.stringify(next));
      return next;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        images,
        loginWithGoogle,
        logout,
        updateProfile,
        deductCredit,
        addHistoryImage,
        deleteHistoryImage,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
