import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ThemeMode, FontSize, Language } from '@/types';

interface AccessibilityState {
  fontSize: FontSize;
  theme: ThemeMode;
  reducedMotion: boolean;
  enhancedFocus: boolean;
  screenReaderOptimized: boolean;
  language: Language;
  dir: 'ltr' | 'rtl';
}

interface AccessibilityContextType extends AccessibilityState {
  setFontSize: (size: FontSize) => void;
  setTheme: (theme: ThemeMode) => void;
  setReducedMotion: (val: boolean) => void;
  setEnhancedFocus: (val: boolean) => void;
  setScreenReaderOptimized: (val: boolean) => void;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const defaultState: AccessibilityState = {
  fontSize: 'default',
  theme: 'light',
  reducedMotion: false,
  enhancedFocus: false,
  screenReaderOptimized: false,
  language: 'en',
  dir: 'ltr',
};

const AccessibilityContext = createContext<AccessibilityContextType | null>(null);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AccessibilityState>(() => {
    try {
      const saved = localStorage.getItem('mueen-accessibility');
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...defaultState, ...parsed, dir: parsed.language === 'ar' ? 'rtl' : 'ltr' };
      }
    } catch { /* ignore */ }
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const browserLang = navigator.language.startsWith('ar') ? 'ar' : 'en';
    return {
      ...defaultState,
      theme: prefersDark ? 'dark' : 'light',
      language: browserLang as Language,
      dir: browserLang === 'ar' ? 'rtl' : 'ltr',
    };
  });

  useEffect(() => {
    localStorage.setItem('mueen-accessibility', JSON.stringify({
      fontSize: state.fontSize,
      theme: state.theme,
      reducedMotion: state.reducedMotion,
      enhancedFocus: state.enhancedFocus,
      screenReaderOptimized: state.screenReaderOptimized,
      language: state.language,
    }));
  }, [state.fontSize, state.theme, state.reducedMotion, state.enhancedFocus, state.screenReaderOptimized, state.language]);

  useEffect(() => {
    document.documentElement.dir = state.dir;
    document.documentElement.lang = state.language;

    const fontSizeMap = { small: '87.5%', default: '100%', large: '112.5%', 'extra-large': '125%' };
    document.documentElement.style.fontSize = fontSizeMap[state.fontSize];

    document.documentElement.classList.remove('light', 'dark', 'high-contrast');
    document.documentElement.classList.add(state.theme);
  }, [state.dir, state.language, state.fontSize, state.theme]);

  const setFontSize = useCallback((fontSize: FontSize) => setState(s => ({ ...s, fontSize })), []);
  const setTheme = useCallback((theme: ThemeMode) => setState(s => ({ ...s, theme })), []);
  const setReducedMotion = useCallback((reducedMotion: boolean) => {
    setState(s => ({ ...s, reducedMotion }));
    localStorage.setItem('mueen-reduced-motion', String(reducedMotion));
  }, []);
  const setEnhancedFocus = useCallback((enhancedFocus: boolean) => setState(s => ({ ...s, enhancedFocus })), []);
  const setScreenReaderOptimized = useCallback((screenReaderOptimized: boolean) => setState(s => ({ ...s, screenReaderOptimized })), []);
  const setLanguage = useCallback((language: Language) => {
    setState(s => ({ ...s, language, dir: language === 'ar' ? 'rtl' : 'ltr' }));
  }, []);
  const toggleLanguage = useCallback(() => {
    setState(s => {
      const language = s.language === 'en' ? 'ar' : 'en';
      return { ...s, language, dir: language === 'ar' ? 'rtl' : 'ltr' };
    });
  }, []);

  return (
    <AccessibilityContext.Provider value={{
      ...state,
      setFontSize, setTheme, setReducedMotion, setEnhancedFocus,
      setScreenReaderOptimized, setLanguage, toggleLanguage,
    }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error('useAccessibility must be inside AccessibilityProvider');
  return ctx;
}
