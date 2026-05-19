import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun, Moon, Globe, Accessibility, Bell, Menu, X, User,
  HandHeart, LayoutDashboard, FileText, HelpCircle, ShieldCheck
} from 'lucide-react';
import { useAccessibility } from '@/context/AccessibilityContext';
import { useApp } from '@/context/AppContext';
import AccessibilityMenu from '@/components/shared/AccessibilityMenu';

export default function Navbar() {
  const { theme, toggleLanguage, language, dir } = useAccessibility();
  const { role, notifications } = useApp();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accOpen, setAccOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;
  const isDark = theme === 'dark';

  const navLinks = [
    { to: '/', label: language === 'en' ? 'Home' : 'الرئيسية', labelEn: 'Home', icon: HandHeart },
    { to: '/dashboard', label: language === 'en' ? 'Dashboard' : 'لوحة التحكم', labelEn: 'Dashboard', icon: LayoutDashboard },
    { to: '/request/new', label: language === 'en' ? 'Requests' : 'الطلبات', labelEn: 'Requests', icon: FileText },
    { to: '/help', label: language === 'en' ? 'Help' : 'المساعدة', labelEn: 'Help', icon: HelpCircle },
  ];

  if (role === 'admin') {
    navLinks.push({ to: '/admin', label: language === 'en' ? 'Admin' : 'الإدارة', labelEn: 'Admin', icon: ShieldCheck });
  }

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center border-b transition-colors duration-300"
        style={{
          backgroundColor: isDark ? 'rgba(10,10,10,0.85)' : 'rgba(248,247,244,0.85)',
          borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl lg:text-2xl" style={{ color: '#0F4C5C' }}>
            <span className="relative">
              {language === 'en' ? 'Mueen' : 'معين'}
              <span className="absolute -top-1 right-0 w-2 h-2 rounded-full bg-emerald-500" />
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="px-3 py-2 rounded-xl text-sm font-medium transition-colors relative"
                style={{
                  color: isActive(link.to) ? '#0F4C5C' : isDark ? '#9E9C98' : '#6B6964',
                  fontWeight: isActive(link.to) ? 600 : 500,
                }}
              >
                {link.label}
                {isActive(link.to) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                    style={{ backgroundColor: '#0F4C5C' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors"
              style={{
                backgroundColor: isDark ? '#242424' : '#EDECE8',
                color: isDark ? '#F0EFEA' : '#2D2D2D',
              }}
              aria-label={`Switch to ${language === 'en' ? 'Arabic' : 'English'}`}
            >
              <Globe size={14} />
              <span>{language === 'en' ? 'عربي' : 'EN'}</span>
            </button>

            {/* Theme Toggle */}
            <button
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors"
              style={{ backgroundColor: isDark ? '#242424' : '#EDECE8' }}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              {isDark ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {/* Accessibility Menu */}
            <div className="relative">
              <button
                onClick={() => setAccOpen(!accOpen)}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: isDark ? '#242424' : '#EDECE8' }}
                aria-label="Accessibility settings"
                aria-expanded={accOpen}
              >
                <Accessibility size={18} />
              </button>
              <AnimatePresence>
                {accOpen && <AccessibilityMenu onClose={() => setAccOpen(false)} />}
              </AnimatePresence>
            </div>

            {/* Notification Bell */}
            <Link
              to="/dashboard"
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors"
              style={{ backgroundColor: isDark ? '#242424' : '#EDECE8' }}
              aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center badge-pulse">
                  {unreadCount}
                </span>
              )}
            </Link>

            {/* Avatar */}
            <Link
              to="/profile"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white/20"
              aria-label="Profile"
            >
              <div className="w-full h-full rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: '#0F4C5C' }}>
                <User size={16} />
              </div>
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? -300 : 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir === 'rtl' ? -300 : 300 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-[60] lg:hidden"
            style={{ backgroundColor: '#0F4C5C' }}
          >
            <div className="flex flex-col h-full p-6">
              <div className="flex justify-between items-center mb-8">
                <span className="text-white font-bold text-xl">{language === 'en' ? 'Mueen' : 'معين'}</span>
                <button onClick={() => setMobileOpen(false)} className="text-white p-2" aria-label="Close menu">
                  <X size={24} />
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: dir === 'rtl' ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/90 hover:bg-white/10 transition-colors text-lg"
                    >
                      <link.icon size={20} />
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mt-auto">
                <button
                  onClick={() => { toggleLanguage(); setMobileOpen(false); }}
                  className="flex items-center gap-2 px-4 py-3 text-white/70 hover:text-white transition-colors"
                >
                  <Globe size={18} />
                  {language === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
