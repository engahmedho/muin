import { motion } from 'framer-motion';
import { X, Type, Sun, Moon, Contrast, Wind, Focus, Eye } from 'lucide-react';
import { useAccessibility } from '@/context/AccessibilityContext';
import type { FontSize, ThemeMode } from '@/types';

export default function AccessibilityMenu({ onClose }: { onClose: () => void }) {
  const {
    fontSize, setFontSize, theme, setTheme, reducedMotion, setReducedMotion,
    enhancedFocus, setEnhancedFocus, screenReaderOptimized, setScreenReaderOptimized,
    language,
  } = useAccessibility();
  const isAr = language === 'ar';

  const t = (en: string, ar: string) => isAr ? ar : en;

  const fontSizeOptions: { value: FontSize; label: string; labelAr: string }[] = [
    { value: 'small', label: 'Small', labelAr: 'صغير' },
    { value: 'default', label: 'Default', labelAr: 'افتراضي' },
    { value: 'large', label: 'Large', labelAr: 'كبير' },
    { value: 'extra-large', label: 'Extra Large', labelAr: 'كبير جداً' },
  ];

  const themeOptions: { value: ThemeMode; icon: typeof Sun; label: string; labelAr: string }[] = [
    { value: 'light', icon: Sun, label: 'Light', labelAr: 'فاتح' },
    { value: 'dark', icon: Moon, label: 'Dark', labelAr: 'داكن' },
    { value: 'high-contrast', icon: Contrast, label: 'High Contrast', labelAr: 'تباين عالي' },
  ];

  const toggleOptions = [
    { key: 'reducedMotion', icon: Wind, label: 'Reduce Motion', labelAr: 'تقليل الحركة', value: reducedMotion, setter: setReducedMotion },
    { key: 'enhancedFocus', icon: Focus, label: 'Enhanced Focus', labelAr: 'تركيز محسّن', value: enhancedFocus, setter: setEnhancedFocus },
    { key: 'screenReader', icon: Eye, label: 'Screen Reader', labelAr: 'قارئ الشاشة', value: screenReaderOptimized, setter: setScreenReaderOptimized },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className="absolute right-0 top-full mt-2 w-80 rounded-2xl p-5 z-[80]"
      style={{
        backgroundColor: theme === 'dark' ? '#1A1A1A' : '#FFFFFF',
        boxShadow: '0 12px 48px rgba(0,0,0,0.12)',
      }}
      role="dialog"
      aria-label="Accessibility settings"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-sm" style={{ color: theme === 'dark' ? '#F0EFEA' : '#2D2D2D' }}>
          {t('Accessibility', 'إمكانية الوصول')}
        </h3>
        <button onClick={onClose} className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5" aria-label="Close">
          <X size={16} />
        </button>
      </div>

      {/* Font Size */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Type size={14} style={{ color: '#0F4C5C' }} />
          <span className="text-xs font-medium" style={{ color: theme === 'dark' ? '#9E9C98' : '#6B6964' }}>
            {t('Font Size', 'حجم الخط')}
          </span>
        </div>
        <div className="flex gap-1">
          {fontSizeOptions.map(opt => (
            <button
              key={opt.value}
              onClick={() => setFontSize(opt.value)}
              className="flex-1 py-1.5 px-2 rounded-lg text-xs font-medium transition-all"
              style={{
                backgroundColor: fontSize === opt.value ? '#0F4C5C' : theme === 'dark' ? '#242424' : '#EDECE8',
                color: fontSize === opt.value ? '#FFFFFF' : theme === 'dark' ? '#9E9C98' : '#6B6964',
              }}
            >
              {isAr ? opt.labelAr : opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Theme */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Sun size={14} style={{ color: '#0F4C5C' }} />
          <span className="text-xs font-medium" style={{ color: theme === 'dark' ? '#9E9C98' : '#6B6964' }}>
            {t('Theme', 'المظهر')}
          </span>
        </div>
        <div className="flex gap-1">
          {themeOptions.map(opt => (
            <button
              key={opt.value}
              onClick={() => setTheme(opt.value)}
              className="flex-1 py-1.5 px-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1"
              style={{
                backgroundColor: theme === opt.value ? '#0F4C5C' : theme === 'dark' ? '#242424' : '#EDECE8',
                color: theme === opt.value ? '#FFFFFF' : theme === 'dark' ? '#9E9C98' : '#6B6964',
              }}
            >
              <opt.icon size={12} />
              {isAr ? opt.labelAr : opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-2">
        {toggleOptions.map(opt => (
          <div key={opt.key} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <opt.icon size={14} style={{ color: '#0F4C5C' }} />
              <span className="text-xs" style={{ color: theme === 'dark' ? '#F0EFEA' : '#2D2D2D' }}>
                {isAr ? opt.labelAr : opt.label}
              </span>
            </div>
            <button
              onClick={() => opt.setter(!opt.value)}
              className="relative w-11 h-6 rounded-full transition-colors"
              style={{ backgroundColor: opt.value ? '#0F4C5C' : theme === 'dark' ? '#444' : '#D1D1D1' }}
              aria-pressed={opt.value}
            >
              <motion.div
                className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow"
                animate={{ left: opt.value ? '22px' : '2px' }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
