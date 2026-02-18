import { createContext, useContext, useState, ReactNode } from 'react';

type Theme = 'purple' | 'blue' | 'green' | 'orange' | 'sunset' | 'ocean' | 'forest' | 'midnight' | 'rose' | 'cyber';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  colors: {
    primary: string;
    background: string;
    card: string;
    text: string;
    muted: string;
    gradient?: string;
  };
}

const themeColors = {
  purple: {
    primary: '#8B5CF6',
    background: '#0F0F14',
    card: '#1A1A24',
    text: '#E5E7EB',
    muted: '#9CA3AF',
  },
  blue: {
    primary: '#3B82F6',
    background: '#0F1419',
    card: '#1A1F2E',
    text: '#E5E7EB',
    muted: '#9CA3AF',
  },
  green: {
    primary: '#10B981',
    background: '#0F1410',
    card: '#1A241C',
    text: '#E5E7EB',
    muted: '#9CA3AF',
  },
  orange: {
    primary: '#F59E0B',
    background: '#14100F',
    card: '#241E1A',
    text: '#E5E7EB',
    muted: '#9CA3AF',
  },
  sunset: {
    primary: '#F59E0B',
    background: '#0F0F14',
    card: '#1A1A24',
    text: '#E5E7EB',
    muted: '#9CA3AF',
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 50%, #EC4899 100%)',
  },
  ocean: {
    primary: '#06B6D4',
    background: '#0A0E1A',
    card: '#141B2E',
    text: '#E5E7EB',
    muted: '#9CA3AF',
    gradient: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 50%, #8B5CF6 100%)',
  },
  forest: {
    primary: '#10B981',
    background: '#0C0F0C',
    card: '#1A241C',
    text: '#E5E7EB',
    muted: '#9CA3AF',
    gradient: 'linear-gradient(135deg, #10B981 0%, #059669 50%, #047857 100%)',
  },
  midnight: {
    primary: '#6366F1',
    background: '#050510',
    card: '#0F0F1E',
    text: '#E5E7EB',
    muted: '#9CA3AF',
    gradient: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #A855F7 100%)',
  },
  rose: {
    primary: '#EC4899',
    background: '#14050F',
    card: '#24141E',
    text: '#E5E7EB',
    muted: '#9CA3AF',
    gradient: 'linear-gradient(135deg, #EC4899 0%, #F472B6 50%, #FBBF24 100%)',
  },
  cyber: {
    primary: '#00D9FF',
    background: '#0A0A0F',
    card: '#14141F',
    text: '#E5E7EB',
    muted: '#9CA3AF',
    gradient: 'linear-gradient(135deg, #00D9FF 0%, #7C3AED 50%, #FF0080 100%)',
  },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('purple');

  const value = {
    theme,
    setTheme,
    colors: themeColors[theme],
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}