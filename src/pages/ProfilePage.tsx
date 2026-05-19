import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Accessibility, Bell, Shield, Download, Award, ChevronDown,
  LogOut, Camera, Check, Eye, Focus, Wind, Type, Sun, Moon, Contrast
} from 'lucide-react';
import { useAccessibility } from '@/context/AccessibilityContext';
import { useApp } from '@/context/AppContext';
import { mockAchievements } from '@/lib/mockData';
import type { FontSize, ThemeMode } from '@/types';


function SettingsCard({ icon, title, titleAr, children, defaultOpen = false }: {
  icon: React.ElementType; title: string; titleAr: string; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const { language } = useAccessibility();
  const isAr = language === 'ar';
  const [open, setOpen] = useState(defaultOpen);
  const Icon = icon;

  return (
    <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl card-shadow overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 lg:p-5 text-left"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(15,76,92,0.1)' }}>
            <Icon size={18} style={{ color: '#0F4C5C' }} />
          </div>
          <span className="font-semibold text-sm" style={{ color: '#2D2D2D' }}>{isAr ? titleAr : title}</span>
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={16} style={{ color: '#9E9C98' }} />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="overflow-hidden"
          >
            <div className="px-4 lg:px-5 pb-4 lg:pb-5 border-t" style={{ borderColor: '#EDECE8' }}>
              <div className="pt-4">{children}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProfilePage() {
  const {
    language, fontSize, setFontSize, theme, setTheme,
    reducedMotion, setReducedMotion, enhancedFocus, setEnhancedFocus,
    screenReaderOptimized, setScreenReaderOptimized,
  } = useAccessibility();
  const { user, role } = useApp();
  const isAr = language === 'ar';
  const t = (en: string, ar: string) => isAr ? ar : en;

  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({ fullName: user.fullName, email: user.email, phone: user.phone, bio: user.bio });
  const [toggles, setToggles] = useState({ push: true, newReq: true, match: true, chat: true, weekly: false, emergency: true });

  const handleSave = () => {
    setSaved(true);
    // eslint-disable-next-line no-console
    console.log('Profile saved:', saved);
    setTimeout(() => setSaved(false), 2000);
  };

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

  return (
    <div className="min-h-screen pt-[72px] pb-8 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F8F7F4' }}>
      <div className="max-w-[800px] mx-auto">
        {/* Profile Header */}
        <div className="relative mb-20">
          <div className="h-44 sm:h-52 rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #0F4C5C, #1A6B7D)' }}>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)' }} />
          </div>
          <div className="absolute -bottom-14 left-1/2 -translate-x-1/2">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="relative"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white overflow-hidden" style={{ backgroundColor: '#0F4C5C' }}>
                <div className="w-full h-full flex items-center justify-center text-white text-2xl font-bold">
                  {user.fullName.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-white card-shadow flex items-center justify-center" aria-label={t('Change Photo', 'تغيير الصورة')}>
                <Camera size={14} style={{ color: '#0F4C5C' }} />
              </button>
            </motion.div>
          </div>
        </div>

        {/* Name & Info */}
        <div className="text-center mb-8">
          <h1 className="text-xl font-bold" style={{ color: '#2D2D2D' }}>{user.fullName}</h1>
          <span
            className="inline-block mt-1.5 px-3 py-0.5 rounded-full text-[10px] font-semibold"
            style={{ backgroundColor: role === 'volunteer' ? 'rgba(45,106,79,0.1)' : 'rgba(15,76,92,0.1)', color: role === 'volunteer' ? '#2D6A4F' : '#0F4C5C' }}
          >
            {isAr ? (role === 'volunteer' ? 'متطوع' : role === 'admin' ? 'مدير' : 'طالب مساعدة') : role.charAt(0).toUpperCase() + role.slice(1)}
          </span>
          <p className="text-xs mt-2" style={{ color: '#9E9C98' }}>
            {t('Member since', 'عضو منذ')} {new Date(user.joinDate).toLocaleDateString(isAr ? 'ar-SA' : 'en-US', { month: 'long', year: 'numeric' })}
          </p>
          <div className="flex items-center justify-center gap-4 mt-3 text-xs" style={{ color: '#6B6964' }}>
            <span>{user.totalRequests} {t('Requests', 'طلبات')}</span>
            <span>•</span>
            <span>{user.rating} {t('Rating', 'تقييم')}</span>
            <span>•</span>
            <span>{mockAchievements.filter(a => a.unlocked).length} {t('Badges', 'شارات')}</span>
          </div>
        </div>

        {/* Settings Accordion */}
        <div className="space-y-3">
          {/* Personal Info */}
          <SettingsCard icon={User} title="Personal Information" titleAr="المعلومات الشخصية" defaultOpen>
            <div className="space-y-3">
              {[
                { key: 'fullName', label: t('Full Name', 'الاسم الكامل'), type: 'text' },
                { key: 'email', label: t('Email', 'البريد الإلكتروني'), type: 'email' },
                { key: 'phone', label: t('Phone', 'الهاتف'), type: 'tel' },
              ].map(field => (
                <div key={field.key}>
                  <label className="text-xs font-medium mb-1 block" style={{ color: '#6B6964' }}>{field.label}</label>
                  <input
                    type={field.type}
                    value={(formData as any)[field.key]}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    className="w-full h-11 px-3 rounded-xl border text-sm focus:outline-none focus:border-[#0F4C5C]"
                    style={{ borderColor: '#EDECE8', backgroundColor: '#F8F7F4' }}
                  />
                </div>
              ))}
              <div>
                <label className="text-xs font-medium mb-1 block" style={{ color: '#6B6964' }}>{t('Bio', 'نبذة')}</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl border text-sm resize-y focus:outline-none focus:border-[#0F4C5C]"
                  style={{ borderColor: '#EDECE8', backgroundColor: '#F8F7F4' }}
                />
              </div>
              <button
                onClick={handleSave}
                className="w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
                style={{ backgroundColor: '#0F4C5C' }}
              >
                {saved ? (
                  <span className="flex items-center justify-center gap-1">
                    <Check size={14} /> {t('Saved!', 'تم الحفظ!')}
                  </span>
                ) : t('Save Changes', 'حفظ التغييرات')}
              </button>
            </div>
          </SettingsCard>

          {/* Accessibility */}
          <SettingsCard icon={Accessibility} title="Accessibility Preferences" titleAr="تفضيلات إمكانية الوصول">
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2"><Type size={14} style={{ color: '#0F4C5C' }} /><span className="text-xs font-medium" style={{ color: '#6B6964' }}>{t('Font Size', 'حجم الخط')}</span></div>
                <div className="flex gap-1">
                  {fontSizeOptions.map(opt => (
                    <button key={opt.value} onClick={() => setFontSize(opt.value)}
                      className="flex-1 py-2 rounded-xl text-xs font-medium transition-all"
                      style={{ backgroundColor: fontSize === opt.value ? '#0F4C5C' : '#EDECE8', color: fontSize === opt.value ? '#FFF' : '#6B6964' }}>
                      {isAr ? opt.labelAr : opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2"><Sun size={14} style={{ color: '#0F4C5C' }} /><span className="text-xs font-medium" style={{ color: '#6B6964' }}>{t('Theme', 'المظهر')}</span></div>
                <div className="flex gap-1">
                  {themeOptions.map(opt => (
                    <button key={opt.value} onClick={() => setTheme(opt.value)}
                      className="flex-1 py-2 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-1"
                      style={{ backgroundColor: theme === opt.value ? '#0F4C5C' : '#EDECE8', color: theme === opt.value ? '#FFF' : '#6B6964' }}>
                      <opt.icon size={12} /> {isAr ? opt.labelAr : opt.label}
                    </button>
                  ))}
                </div>
              </div>
              {[
                { key: 'reducedMotion', icon: Wind, label: 'Reduce Motion', labelAr: 'تقليل الحركة', value: reducedMotion, setter: setReducedMotion },
                { key: 'enhancedFocus', icon: Focus, label: 'Enhanced Focus', labelAr: 'تركيز محسّن', value: enhancedFocus, setter: setEnhancedFocus },
                { key: 'screenReader', icon: Eye, label: 'Screen Reader', labelAr: 'قارئ الشاشة', value: screenReaderOptimized, setter: setScreenReaderOptimized },
              ].map(tog => (
                <div key={tog.key} className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><tog.icon size={14} style={{ color: '#0F4C5C' }} /><span className="text-xs" style={{ color: '#2D2D2D' }}>{isAr ? tog.labelAr : tog.label}</span></div>
                  <button onClick={() => tog.setter(!tog.value)} className="relative w-11 h-6 rounded-full transition-colors" style={{ backgroundColor: tog.value ? '#0F4C5C' : '#D1D1D1' }}>
                    <motion.div className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow" animate={{ left: tog.value ? '22px' : '2px' }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
                  </button>
                </div>
              ))}
            </div>
          </SettingsCard>

          {/* Notifications */}
          <SettingsCard icon={Bell} title="Notification Settings" titleAr="إعدادات الإشعارات">
            <div className="space-y-3">
              {[
                { key: 'push', label: 'Push Notifications', labelAr: 'إشعارات الدفع' },
                { key: 'newReq', label: 'New Request Alerts', labelAr: 'تنبيهات الطلبات الجديدة' },
                { key: 'match', label: 'Match Updates', labelAr: 'تحديثات المطابقة' },
                { key: 'chat', label: 'Chat Messages', labelAr: 'رسائل الدردشة' },
                { key: 'weekly', label: 'Weekly Summary', labelAr: 'الملخص الأسبوعي' },
                { key: 'emergency', label: 'Emergency Alerts', labelAr: 'تنبيهات الطوارئ', disabled: true },
              ].map((n: any) => (
                <div key={n.key} className="flex items-center justify-between">
                  <div>
                    <span className="text-xs block" style={{ color: '#2D2D2D' }}>{isAr ? n.labelAr : n.label}</span>
                  </div>
                  <button
                    onClick={() => !n.disabled && setToggles({ ...toggles, [n.key]: !(toggles as any)[n.key] })}
                    className="relative w-11 h-6 rounded-full transition-colors flex-shrink-0"
                    style={{ backgroundColor: (toggles as any)[n.key] ? '#0F4C5C' : '#D1D1D1', opacity: n.disabled ? 0.5 : 1 }}
                    disabled={n.disabled}
                  >
                    <motion.div className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow" animate={{ left: (toggles as any)[n.key] ? '22px' : '2px' }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
                  </button>
                </div>
              ))}
            </div>
          </SettingsCard>

          {/* Privacy */}
          <SettingsCard icon={Shield} title="Privacy Controls" titleAr="ضوابط الخصوصية">
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium mb-2 block" style={{ color: '#6B6964' }}>{t('Profile Visibility', 'رؤية الملف الشخصي')}</label>
                <div className="flex gap-1">
                  {[
                    { value: 'public', label: 'Public', labelAr: 'عام' },
                    { value: 'volunteers', label: 'Volunteers Only', labelAr: 'المتطوعون فقط' },
                    { value: 'private', label: 'Private', labelAr: 'خاص' },
                  ].map(opt => (
                    <button key={opt.value} className="flex-1 py-2 rounded-xl text-xs font-medium transition-all" style={{ backgroundColor: '#EDECE8', color: '#6B6964' }}>
                      {isAr ? opt.labelAr : opt.label}
                    </button>
                  ))}
                </div>
              </div>
              {[
                { label: 'Share Location', labelAr: 'مشاركة الموقع' },
                { label: 'Show Online Status', labelAr: 'إظهار حالة الاتصال' },
                { label: 'Allow Photo Sharing', labelAr: 'السماح بمشاركة الصور' },
              ].map(p => (
                <div key={p.label} className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: '#2D2D2D' }}>{isAr ? p.labelAr : p.label}</span>
                  <button className="relative w-11 h-6 rounded-full transition-colors" style={{ backgroundColor: '#0F4C5C' }}>
                    <motion.div className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow" animate={{ left: '22px' }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
                  </button>
                </div>
              ))}
            </div>
          </SettingsCard>

          {/* Data Export */}
          <SettingsCard icon={Download} title="Data & Export" titleAr="البيانات والتصدير">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl" style={{ backgroundColor: '#F8F7F4' }}>
                <div>
                  <p className="text-xs font-medium" style={{ color: '#2D2D2D' }}>{t('Export Your Data', 'تصدير بياناتك')}</p>
                  <p className="text-[10px]" style={{ color: '#9E9C98' }}>{t('Download a copy of all your Mueen data', 'تحميل نسخة من جميع بياناتك')}</p>
                </div>
                <button className="px-4 py-2 rounded-xl text-xs font-semibold border-2 transition-colors hover:bg-[#0F4C5C] hover:text-white" style={{ borderColor: '#0F4C5C', color: '#0F4C5C' }}>
                  {t('Download', 'تحميل')}
                </button>
              </div>
              <button className="w-full py-2.5 rounded-xl text-xs font-medium transition-colors hover:bg-red-50" style={{ color: '#D9534F' }}>
                {t('Clear Chat History', 'مسح سجل الدردشة')}
              </button>
              <button className="w-full py-2.5 rounded-xl text-xs font-medium transition-colors hover:bg-red-50" style={{ color: '#D9534F' }}>
                {t('Delete Account', 'حذف الحساب')}
              </button>
            </div>
          </SettingsCard>

          {/* Verification */}
          <SettingsCard icon={Award} title="Verification" titleAr="التوثيق">
            <div className="text-center py-4">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: 'rgba(45,106,79,0.1)' }}>
                <Shield size={24} style={{ color: '#2D6A4F' }} />
              </div>
              <p className="text-sm font-semibold" style={{ color: '#2D6A4F' }}>{t('Verified', 'موثق')}</p>
              <div className="grid grid-cols-3 gap-3 mt-4">
                {mockAchievements.filter(a => a.unlocked).slice(0, 3).map(ach => (
                  <div key={ach.id} className="text-center">
                    <div className="w-10 h-10 rounded-full mx-auto flex items-center justify-center mb-1" style={{ backgroundColor: `${ach.color}15` }}>
                      <Award size={16} style={{ color: ach.color }} />
                    </div>
                    <p className="text-[10px] font-medium" style={{ color: '#2D2D2D' }}>{isAr ? ach.nameAr : ach.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </SettingsCard>
        </div>

        {/* Logout */}
        <button className="w-full mt-6 py-3 rounded-2xl text-sm font-medium border-2 transition-colors flex items-center justify-center gap-2 hover:bg-red-50" style={{ borderColor: '#D9534F', color: '#D9534F' }}>
          <LogOut size={16} /> {t('Logout', 'تسجيل الخروج')}
        </button>
      </div>
    </div>
  );
}
