import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useAccessibility } from '@/context/AccessibilityContext';
import { Twitter, Instagram, Linkedin, Mail, HandHeart } from 'lucide-react';

export default function Footer() {
  const { isVisible, ref } = useScrollReveal(0.1);
  const { language } = useAccessibility();
  const isAr = language === 'ar';

  const quickLinks = [
    { label: isAr ? 'الرئيسية' : 'Home', to: '/' },
    { label: isAr ? 'لوحة التحكم' : 'Dashboard', to: '/dashboard' },
    { label: isAr ? 'الطلبات' : 'Requests', to: '/request/new' },
    { label: isAr ? 'المساعدة' : 'Help Center', to: '/help' },
  ];

  const supportLinks = [
    { label: isAr ? 'مركز المساعدة' : 'Help Center', to: '/help' },
    { label: isAr ? 'دليل إمكانية الوصول' : 'Accessibility Guide', to: '/help' },
    { label: isAr ? 'سياسة الخصوصية' : 'Privacy Policy', to: '#' },
    { label: isAr ? 'شروط الخدمة' : 'Terms of Service', to: '#' },
  ];

  return (
    <footer
      ref={ref}
      className="w-full mt-auto"
      style={{ backgroundColor: '#0F4C5C', borderRadius: '2rem 2rem 0 0' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-12 pb-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl mb-3">
              <HandHeart size={24} />
              {isAr ? 'معين' : 'Mueen'}
            </Link>
            <p className="text-white/60 text-sm mb-4">
              {isAr ? 'نربط القلوب، ونمكّن الحياة' : 'Connecting hearts, empowering lives'}
            </p>
            <div className="flex items-center gap-3">
              {[Twitter, Instagram, Linkedin, Mail].map((Icon, i) => (
                <a key={i} href="#" className="text-white/50 hover:text-white transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">{isAr ? 'روابط سريعة' : 'Quick Links'}</h4>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/60 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">{isAr ? 'الدعم' : 'Support'}</h4>
            <ul className="space-y-2">
              {supportLinks.map((link, i) => (
                <li key={i}>
                  <Link to={link.to} className="text-white/60 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">{isAr ? 'اتصل بنا' : 'Contact'}</h4>
            <div className="space-y-2 text-sm text-white/60">
              <p>support@mueen.sa</p>
              <p>+966 11 123 4567</p>
              <p>{isAr ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 text-center">
          <p className="text-white/40 text-xs">
            &copy; 2025 {isAr ? 'معين' : 'Mueen'}. {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
