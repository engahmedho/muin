import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HandHeart, Users, Heart, ChevronDown, Accessibility, Check, Globe,
  Sun, Moon, Contrast, Wind, ArrowRight, ArrowLeft, Sparkles
} from 'lucide-react';
import { useAccessibility } from '@/context/AccessibilityContext';
import { useApp } from '@/context/AppContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import type { FontSize, ThemeMode, Language, UserRole } from '@/types';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.2, duration: 0.8, ease: [0.0, 0.0, 0.2, 1.0] as [number, number, number, number] } }),
};

export default function WelcomePage() {
  const { language, dir, setLanguage, setFontSize, setTheme, setReducedMotion, toggleLanguage } = useAccessibility();
  const { setRole, setOnboardingComplete } = useApp();
  const navigate = useNavigate();
  const isAr = language === 'ar';
  const t = (en: string, ar: string) => isAr ? ar : en;

  const [wizardStep, setWizardStep] = useState(0);
  const [selectedLang, setSelectedLang] = useState<Language>(language);
  const [selectedTheme, setSelectedTheme] = useState<ThemeMode>('light');
  const [selectedFontSize, setSelectedFontSize] = useState<FontSize>('default');
  const [reduceMotion, setReduceMotion] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const { ref: stepsRef, isVisible: stepsVisible } = useScrollReveal(0.15);
  const { ref: roleRef, isVisible: roleVisible } = useScrollReveal(0.15);

  const handleRoleSelect = (role: UserRole) => {
    setRole(role);
    setOnboardingComplete(true);
    navigate('/dashboard');
  };

  const handleWizardComplete = () => {
    setLanguage(selectedLang);
    setTheme(selectedTheme);
    setFontSize(selectedFontSize);
    setReducedMotion(reduceMotion);
    setShowConfetti(true);
    setTimeout(() => {
      setOnboardingComplete(true);
      navigate('/dashboard');
    }, 2500);
  };

  const fontSizeMap: Record<FontSize, string> = { small: '87.5%', default: '100%', large: '112.5%', 'extra-large': '125%' };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F7F4' }}>
      {/* Skip Link */}
      <a href="#main-content" className="sr-only">{t('Skip to main content', 'تخطي إلى المحتوى الرئيسي')}</a>

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1920&h=1080&fit=crop"
            alt=""
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(15,76,92,0.15) 0%, rgba(15,76,92,0.75) 100%)' }}
          />
        </div>

        {/* Content */}
        <div id="main-content" className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center"
          >
            {/* Badge */}
            <motion.div
              custom={0}
              variants={fadeUp}
              className="mb-6 px-4 py-2 rounded-full glass-panel text-white text-xs font-medium tracking-wide"
            >
              {t('Welcome to Mueen', 'مرحباً بك في معين')}
            </motion.div>

            {/* Headline */}
            <motion.h1
              custom={1}
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            >
              {t('A Community That Cares', 'مجتمع يهتم بك')}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              custom={2}
              variants={fadeUp}
              className="text-base sm:text-lg text-white/80 max-w-xl mb-8 leading-relaxed"
            >
              {t(
                'Connecting volunteers with People of Determination across Saudi Arabia. Accessible, immediate, and heartfelt support.',
                'ربط المتطوعين مع أصحاب الهمم في جميع أنحاء المملكة العربية السعودية. دعم سهل وفوري ومن القلب.'
              )}
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={3}
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href="#role-selection"
                className="btn-gold px-8 py-3.5 rounded-2xl font-semibold text-base inline-flex items-center justify-center gap-2"
              >
                {t('Get Started', 'ابدأ الآن')}
                {dir === 'rtl' ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
              </a>
              <a
                href="#how-it-works"
                className="px-8 py-3.5 rounded-2xl font-semibold text-base border-2 border-white/40 text-white hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
              >
                {t('Learn More', 'اعرف المزيد')}
              </a>
            </motion.div>
          </motion.div>

          {/* Language Toggle (hero) */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            onClick={toggleLanguage}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 glass-panel px-3 py-1.5 rounded-full text-white text-sm font-medium flex items-center gap-1.5 hover:bg-white/20 transition-colors"
          >
            <Globe size={14} />
            {isAr ? 'EN' : 'عربي'}
          </motion.button>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#how-it-works" aria-label={t('Scroll down', 'انتقل لأسفل')}>
            <ChevronDown size={28} className="text-white/50" style={{ animation: 'bounce-arrow 2s infinite ease-in-out' }} />
          </a>
        </motion.div>
      </section>

      {/* ===== TRUSTED BY BAR ===== */}
      <section className="py-8 sm:py-10 bg-white/60 dark:bg-black/20 border-b border-black/5">
        <div className="max-w-[800px] mx-auto px-4 text-center">
          <p className="text-xs sm:text-sm mb-4" style={{ color: '#9E9C98' }}>
            {t('Trusted by communities across', 'موثوق به من مجتمعات في')} 🇸🇦 {t('Saudi Arabia', 'المملكة العربية السعودية')}
          </p>
          <div className="flex items-center justify-center gap-6 sm:gap-10 opacity-40 grayscale">
            {['Ministry', 'Vision 2030', 'Red Crescent', 'Community Org', 'Saudi Health'].map((name, i) => (
              <div key={i} className="text-xs sm:text-sm font-semibold tracking-wider" style={{ color: '#2D2D2D' }}>
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how-it-works" className="py-16 sm:py-20 lg:py-24" style={{ backgroundColor: '#F8F7F4' }}>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-[0.1em] uppercase mb-3 block" style={{ color: '#0F4C5C' }}>
              {t('How It Works', 'كيف تعمل')}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3" style={{ color: '#2D2D2D' }}>
              {t('Three Simple Steps', 'ثلاث خطوات بسيطة')}
            </h2>
            <p className="text-sm sm:text-base max-w-md mx-auto" style={{ color: '#6B6964' }}>
              {t('Get the support you need or offer your help in minutes', 'احصل على الدعم الذي تحتاجه أو قدم مساعدتك في دقائق')}
            </p>
          </div>

          <div ref={stepsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative">
            {/* Connection lines (desktop) */}
            <div className="hidden md:block absolute top-16 left-[33%] right-[33%] h-px border-t-2 border-dashed" style={{ borderColor: '#9E9C98' }} />

            {[
              { num: '01', icon: HandHeart, color: '#0F4C5C', title: t('Request Help', 'اطلب المساعدة'), desc: t('Describe what you need, set urgency, and share your location. We\'ll handle the rest.', 'صف ما تحتاجه، وحدد مستوى الإلحاح، وشارك موقعك. سنقوم بالباقي.') },
              { num: '02', icon: Users, color: '#2D6A4F', title: t('Get Matched', 'تمت المطابقة'), desc: t('Our smart system finds the nearest available volunteer based on your needs and location.', 'يجد نظامنا الذكي أقرب متطوع متاح بناءً على احتياجاتك وموقعك.') },
              { num: '03', icon: Heart, color: '#7B5EA7', title: t('Receive Support', 'تلقّ الدعم'), desc: t('A verified volunteer arrives to help. Rate your experience and build community trust.', 'يصل متطوع موثوق لمساعدتك. قيّم تجربتك وابنِ ثقة المجتمع.') },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={stepsVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6, ease: 'easeOut' }}
                className="relative bg-white rounded-3xl p-6 lg:p-8 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1"
              >
                <span className="absolute top-4 right-4 text-lg font-bold" style={{ color: '#D4A853' }}>{step.num}</span>
                <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: step.color }}>
                  <step.icon size={28} className="text-white" />
                </div>
                <h3 className="text-lg lg:text-xl font-semibold mb-2" style={{ color: '#2D2D2D' }}>{step.title}</h3>
                <p className="text-sm" style={{ color: '#6B6964' }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ROLE SELECTION ===== */}
      <section id="role-selection" className="py-16 sm:py-20 lg:py-24" style={{ backgroundColor: '#0F4C5C' }}>
        <div ref={roleRef} className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 lg:mb-14">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">
              {t('I want to...', 'أريد أن...')}
            </h2>
            <p className="text-sm sm:text-base text-white/70">
              {t('Choose your path in the Mueen community', 'اختر مسارك في مجتمع معين')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-[900px] mx-auto">
            {/* Requester Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={roleVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
              className="group bg-white rounded-[2rem] overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              onClick={() => handleRoleSelect('requester')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleRoleSelect('requester')}
            >
              <div className="h-48 sm:h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&h=500&fit=crop"
                  alt={t('Person with disability in accessible home', 'شخص ذو إعاقة في منزل سهل الوصول')}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 lg:p-8">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: 'rgba(15,76,92,0.1)' }}>
                  <Accessibility size={24} style={{ color: '#0F4C5C' }} />
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#2D2D2D' }}>
                  {t('Request Assistance', 'اطلب المساعدة')}
                </h3>
                <p className="text-sm mb-4" style={{ color: '#6B6964' }}>
                  {t('Get help with transportation, errands, companionship, and daily tasks from caring volunteers near you.', 'احصل على مساعدة في النقل والمشتريات والمرافقة والمهام اليومية من متطوعين بالقرب منك.')}
                </p>
                <button className="w-full py-3 rounded-2xl font-semibold text-sm text-white transition-all hover:-translate-y-0.5 active:scale-[0.98]" style={{ backgroundColor: '#0F4C5C' }}>
                  {t('I Need Help', 'أحتاج مساعدة')}
                </button>
              </div>
            </motion.div>

            {/* Volunteer Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={roleVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.2 }}
              className="group bg-white rounded-[2rem] overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              onClick={() => handleRoleSelect('volunteer')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleRoleSelect('volunteer')}
            >
              <div className="h-48 sm:h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=500&fit=crop"
                  alt={t('Smiling volunteer helping someone', 'متطوع مبتسم يساعد شخصاً')}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 lg:p-8">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: 'rgba(45,106,79,0.1)' }}>
                  <HandHeart size={24} style={{ color: '#2D6A4F' }} />
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#2D2D2D' }}>
                  {t('Become a Volunteer', 'كن متطوعاً')}
                </h3>
                <p className="text-sm mb-4" style={{ color: '#6B6964' }}>
                  {t('Offer your time and skills to make a real difference. Flexible scheduling, verified profiles, and community recognition.', 'قدم وقتك ومهاراتك لإحداث فرق حقيقي. جدولة مرنة، ملفات شخصية موثقة، وتقدير مجتمعي.')}
                </p>
                <button className="w-full py-3 rounded-2xl font-semibold text-sm text-white transition-all hover:-translate-y-0.5 active:scale-[0.98]" style={{ backgroundColor: '#2D6A4F' }}>
                  {t('I Want to Help', 'أريد المساعدة')}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== ACCESSIBILITY WIZARD ===== */}
      <section className="py-16 sm:py-20 lg:py-24" style={{ backgroundColor: '#F8F7F4' }}>
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold tracking-[0.1em] uppercase mb-3 block" style={{ color: '#2D6A4F' }}>
              {t('Your Experience', 'تجربتك')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: '#2D2D2D' }}>
              {t('Personalize Your Accessibility', 'خصص إمكانية الوصول')}
            </h2>
            <p className="text-sm" style={{ color: '#6B6964' }}>
              {t('Set your preferences once. We\'ll remember them across every visit.', 'عيّن تفضيلاتك مرة واحدة. سنحفظها في كل زيارة.')}
            </p>
          </div>

          {/* Stepper */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8">
            {[0, 1, 2, 3].map(step => (
              <div key={step} className="flex items-center gap-2 sm:gap-4">
                <motion.div
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-colors"
                  style={{
                    backgroundColor: wizardStep > step ? '#2D6A4F' : wizardStep === step ? '#0F4C5C' : '#EDECE8',
                    color: wizardStep >= step ? '#FFFFFF' : '#9E9C98',
                  }}
                  animate={{ scale: wizardStep === step ? 1.1 : 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  {wizardStep > step ? <Check size={16} /> : step + 1}
                </motion.div>
                {step < 3 && (
                  <div
                    className="w-6 sm:w-10 h-0.5 rounded-full transition-colors"
                    style={{ backgroundColor: wizardStep > step ? '#2D6A4F' : '#EDECE8' }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Wizard Content */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 card-shadow min-h-[300px]">
            <AnimatePresence mode="wait">
              {wizardStep === 0 && (
                <motion.div
                  key="lang"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-lg font-semibold mb-6 text-center" style={{ color: '#2D2D2D' }}>
                    {t('Choose your language', 'اختر لغتك')}
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {([['en', 'English', '🇬🇧'], ['ar', 'العربية', '🇸🇦']] as [Language, string, string][]).map(([lang, label, flag]) => (
                      <button
                        key={lang}
                        onClick={() => setSelectedLang(lang)}
                        className="p-6 rounded-2xl border-2 transition-all text-center"
                        style={{
                          borderColor: selectedLang === lang ? '#0F4C5C' : '#EDECE8',
                          backgroundColor: selectedLang === lang ? 'rgba(15,76,92,0.05)' : 'transparent',
                        }}
                      >
                        <span className="text-3xl mb-2 block">{flag}</span>
                        <span className="font-semibold" style={{ color: '#2D2D2D' }}>{label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {wizardStep === 1 && (
                <motion.div
                  key="theme"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-lg font-semibold mb-6 text-center" style={{ color: '#2D2D2D' }}>
                    {t('Choose your theme', 'اختر مظهرك')}
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {([
                      ['light', Sun, t('Light', 'فاتح')],
                      ['dark', Moon, t('Dark', 'داكن')],
                      ['high-contrast', Contrast, t('High Contrast', 'تباين عالي')],
                    ] as [ThemeMode, typeof Sun, string][]).map(([mode, Icon, label]) => (
                      <button
                        key={mode}
                        onClick={() => setSelectedTheme(mode)}
                        className="p-4 rounded-2xl border-2 transition-all text-center flex flex-col items-center gap-2"
                        style={{
                          borderColor: selectedTheme === mode ? '#0F4C5C' : '#EDECE8',
                          backgroundColor: selectedTheme === mode ? 'rgba(15,76,92,0.05)' : 'transparent',
                        }}
                      >
                        <Icon size={24} style={{ color: '#0F4C5C' }} />
                        <span className="text-xs font-medium" style={{ color: '#2D2D2D' }}>{label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {wizardStep === 2 && (
                <motion.div
                  key="font"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-lg font-semibold mb-6 text-center" style={{ color: '#2D2D2D' }}>
                    {t('Choose font size', 'اختر حجم الخط')}
                  </h3>
                  <div className="flex gap-2 mb-6">
                    {(['small', 'default', 'large', 'extra-large'] as FontSize[]).map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedFontSize(size)}
                        className="flex-1 py-3 px-2 rounded-xl text-xs sm:text-sm font-medium transition-all"
                        style={{
                          backgroundColor: selectedFontSize === size ? '#0F4C5C' : '#EDECE8',
                          color: selectedFontSize === size ? '#FFFFFF' : '#6B6964',
                          fontSize: fontSizeMap[size],
                        }}
                      >
                        {size === 'small' ? (isAr ? 'ص' : 'A') : size === 'default' ? (isAr ? 'أ' : 'A') : size === 'large' ? (isAr ? 'آ' : 'A') : (isAr ? 'أَ' : 'A')}
                      </button>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl" style={{ backgroundColor: '#F8F7F4' }}>
                    <p style={{ fontSize: fontSizeMap[selectedFontSize], color: '#2D2D2D' }}>
                      {t('This is how your text will look throughout Mueen.', 'هكذا سيبدو نصك في جميع أنحاء معين.')}
                    </p>
                  </div>
                </motion.div>
              )}

              {wizardStep === 3 && (
                <motion.div
                  key="motion"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-lg font-semibold mb-6 text-center" style={{ color: '#2D2D2D' }}>
                    {t('Motion preferences', 'تفضيلات الحركة')}
                  </h3>
                  <div className="flex items-center justify-between p-4 rounded-2xl border-2 mb-4" style={{ borderColor: reduceMotion ? '#0F4C5C' : '#EDECE8' }}>
                    <div className="flex items-center gap-3">
                      <Wind size={20} style={{ color: '#0F4C5C' }} />
                      <span className="font-medium" style={{ color: '#2D2D2D' }}>{t('Reduce animations', 'تقليل الحركة')}</span>
                    </div>
                    <button
                      onClick={() => setReduceMotion(!reduceMotion)}
                      className="relative w-11 h-6 rounded-full transition-colors"
                      style={{ backgroundColor: reduceMotion ? '#0F4C5C' : '#D1D1D1' }}
                    >
                      <motion.div
                        className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow"
                        animate={{ left: reduceMotion ? '22px' : '2px' }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    </button>
                  </div>
                  <div className="p-4 rounded-xl text-center" style={{ backgroundColor: '#F8F7F4' }}>
                    <Sparkles size={24} className="mx-auto mb-2" style={{ color: '#D4A853' }} />
                    <p className="text-sm font-medium" style={{ color: '#2D2D2D' }}>
                      {t('You\'re all set!', 'أنت جاهز!')}
                    </p>
                    <p className="text-xs mt-1" style={{ color: '#6B6964' }}>
                      {t('Click Continue to start using Mueen.', 'اضغط متابعة للبدء في استخدام معين.')}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t" style={{ borderColor: '#EDECE8' }}>
              <button
                onClick={() => setWizardStep(Math.max(0, wizardStep - 1))}
                className="text-sm font-medium px-4 py-2 rounded-xl transition-colors hover:bg-black/5 disabled:opacity-30"
                style={{ color: '#6B6964' }}
                disabled={wizardStep === 0}
              >
                {t('Back', 'رجوع')}
              </button>
              {wizardStep < 3 ? (
                <button
                  onClick={() => setWizardStep(wizardStep + 1)}
                  className="text-sm font-semibold px-6 py-2.5 rounded-xl text-white transition-all hover:-translate-y-0.5"
                  style={{ backgroundColor: '#0F4C5C' }}
                >
                  {t('Next', 'التالي')}
                </button>
              ) : (
                <button
                  onClick={handleWizardComplete}
                  className="btn-gold text-sm font-semibold px-6 py-2.5 rounded-xl transition-all hover:-translate-y-0.5"
                >
                  {t('Continue to Mueen', 'الاستمرار إلى معين')}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Confetti overlay */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
          >
            {Array.from({ length: 40 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: '50vw',
                  y: '-10px',
                  rotate: 0,
                  opacity: 1,
                }}
                animate={{
                  x: `${20 + Math.random() * 60}vw`,
                  y: '110vh',
                  rotate: Math.random() * 720 - 360,
                  opacity: 0,
                }}
                transition={{
                  duration: 2 + Math.random() * 1.5,
                  delay: Math.random() * 0.5,
                  ease: 'easeIn',
                }}
                className="absolute w-2 h-2 rounded-sm"
                style={{
                  backgroundColor: ['#D4A853', '#2D6A4F', '#0F4C5C', '#7B5EA7', '#E8C87A'][i % 5],
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
