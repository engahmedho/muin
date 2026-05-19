import React, { createContext, useContext, useState, useCallback } from 'react';
import type { UserRole, Request, Chat, AppNotification, UserProfile } from '@/types';
import { currentUser, mockRequests, mockChats, mockNotifications } from '@/lib/mockData';

interface AppState {
  user: UserProfile;
  role: UserRole;
  requests: Request[];
  chats: Chat[];
  notifications: AppNotification[];
  onboardingComplete: boolean;
}

interface AppContextType extends AppState {
  setRole: (role: UserRole) => void;
  setOnboardingComplete: (val: boolean) => void;
  addRequest: (request: Request) => void;
  updateRequest: (id: string, updates: Partial<Request>) => void;
  sendMessage: (chatId: string, content: string) => void;
  addNotification: (notification: AppNotification) => void;
  markNotificationRead: (id: string) => void;
  updateUser: (updates: Partial<UserProfile>) => void;
}

const defaultState: AppState = {
  user: currentUser,
  role: 'requester',
  requests: mockRequests,
  chats: mockChats,
  notifications: mockNotifications,
  onboardingComplete: false,
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem('mueen-app-state');
      if (saved) return { ...defaultState, ...JSON.parse(saved) };
    } catch { /* ignore */ }
    return defaultState;
  });

  const persist = useCallback((updates: Partial<AppState>) => {
    setState(prev => {
      const next = { ...prev, ...updates };
      localStorage.setItem('mueen-app-state', JSON.stringify(next));
      return next;
    });
  }, []);

  const setRole = useCallback((role: UserRole) => persist({ role }), [persist]);
  const setOnboardingComplete = useCallback((onboardingComplete: boolean) => persist({ onboardingComplete }), [persist]);

  const addRequest = useCallback((request: Request) => {
    setState(prev => {
      const next = { ...prev, requests: [request, ...prev.requests] };
      localStorage.setItem('mueen-app-state', JSON.stringify(next));
      return next;
    });
  }, []);

  const updateRequest = useCallback((id: string, updates: Partial<Request>) => {
    setState(prev => {
      const next = {
        ...prev,
        requests: prev.requests.map(r => r.id === id ? { ...r, ...updates } : r),
      };
      localStorage.setItem('mueen-app-state', JSON.stringify(next));
      return next;
    });
  }, []);

  const sendMessage = useCallback((chatId: string, content: string) => {
    const newMsg = {
      id: `msg-${Date.now()}`,
      senderId: state.user.id,
      content,
      timestamp: new Date().toISOString(),
      isRead: true,
    };
    setState(prev => {
      const next = {
        ...prev,
        chats: prev.chats.map(c =>
          c.id === chatId ? { ...c, messages: [...c.messages, newMsg] } : c
        ),
      };
      localStorage.setItem('mueen-app-state', JSON.stringify(next));
      return next;
    });
  }, [state.user.id]);

  const addNotification = useCallback((notification: AppNotification) => {
    setState(prev => {
      const next = { ...prev, notifications: [notification, ...prev.notifications] };
      localStorage.setItem('mueen-app-state', JSON.stringify(next));
      return next;
    });
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState(prev => {
      const next = {
        ...prev,
        notifications: prev.notifications.map(n => n.id === id ? { ...n, read: true } : n),
      };
      localStorage.setItem('mueen-app-state', JSON.stringify(next));
      return next;
    });
  }, []);

  const updateUser = useCallback((updates: Partial<UserProfile>) => {
    setState(prev => {
      const next = { ...prev, user: { ...prev.user, ...updates } };
      localStorage.setItem('mueen-app-state', JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <AppContext.Provider value={{
      ...state,
      setRole, setOnboardingComplete, addRequest, updateRequest,
      sendMessage, addNotification, markNotificationRead, updateUser,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
