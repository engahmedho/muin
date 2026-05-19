import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Accessibility, Search, Play, ChevronDown, Keyboard, Eye,
  Wind, Type, Contrast, FileText,
  HelpCircle, Settings, Volume2, MousePointer, Globe
} from 'lucide-react';
import { useAccessibility } from '@/context/AccessibilityContext';
import { faqItems, tutorialItems } from '@/lib/mockData';

const tabs = [
  { key: 'tutorials', icon: Play, label: 'Tutorials', labelAr: 'الدروس' },
  { key: 'keyboard', icon: Keyboard, label: 'Shortcuts', labelAr: 'اختصارات' },
  { key: 'screenreader', icon: Eye, label: 'Screen Reader', labelAr: 'قارئ الشاشة' },
  { key: 'features', icon: Settings, label: 'Features', labelAr: 'الميزات' },
  { key: 'faq', icon: HelpCircle, label: 'FAQ', labelAr: 'الأسئلة' },
];

const shortcuts = [
  { section: 'Navigation', sectionAr: 'التنقل', keys: [
    { key: 'Tab', desc: 'Navigate between elements', descAr: 'التنقل بين العناصر' },
    { key: 'Shift + Tab', desc: 'Navigate backwards', descAr: 'التنقل للخلف' },
    { key: 'Enter', desc: 'Activate selected element', descAr: 'تفعيل العنصر المحدد' },
    { key: 'Escape', desc: 'Close modals and menus', descAr: 'إغلاق النوافذ والقوائم' },
    { key: 'Arrow Keys', desc: 'Navigate within dropdowns', descAr: 'التنقل داخل القوائم' },
  ]},
  { section: 'Actions', sectionAr: 'الإجراءات', keys: [
    { key: '?', desc: 'Open keyboard shortcuts', descAr: 'فتح اختصارات لوحة المفاتيح' },
    { key: '/', desc: 'Focus search', descAr: 'تركيز البحث' },
    { key: 'N', desc: 'New request', descAr: 'طلب جديد' },
    { key: 'M', desc: 'Open messages', descAr: 'فتح الرسائل' },
  ]},
  { section: 'Accessibility', sectionAr: 'إمكانية الوصول', keys: [
    { key: 'Ctrl + +', desc: 'Zoom in', descAr: 'تكبير' },
    { key: 'Ctrl + -', desc: 'Zoom out', descAr: 'تصغير' },
    { key: 'Ctrl + 0', desc: 'Reset zoom', descAr: 'إعادة ضبط التكبير' },
    { key: 'Space', desc: 'Toggle checkboxes', descAr: 'تبديل مربعات الاختيار' },
  ]},
];

const screenReaderFeatures = [
  { icon: Globe, title: 'Full ARIA Label Support', titleAr: 'دعم كامل لتسميات ARIA', desc: 'All interactive elements have descriptive labels for screen readers.', descAr: 'جميع العناصر التفاعلية لها تسميات وصفية لقارئات الشاشة.' },
  { icon: FileText, title: 'Semantic HTML Structure', titleAr: 'بنية HTML الدلالية', desc: 'Proper heading hierarchy, landmarks, and regions throughout.', descAr: 'تسلسل هرمي صحيح للعناوين والمعالم والمناطق.' },
  { icon: Volume2, title: 'Live Region Announcements', titleAr: 'إعلامات المناطق الحية', desc: 'Status updates read aloud automatically.', descAr: 'تحديثات الحالة تقرأ تلقائياً بصوت عالٍ.' },
  { icon: MousePointer, title: 'Focus Management', titleAr: 'إدارة التركيز', desc: 'Logical tab order, focus trapping in modals.', descAr: 'ترتيب تبويب منطقي، مصيدة التركيز في النوافذ.' },
  { icon: Eye, title: 'Alt Text for All Images', titleAr: 'نص بديل لجميع الصور', desc: 'Every image has descriptive alternative text.', descAr: 'كل صورة لها نص بديل وصفي.' },
];

export default function HelpPage() {
  const { language, fontSize, reducedMotion } = useAccessibility();
  const isAr = language === 'ar';
  const t = (en: string, ar: string) => isAr ? ar : en;

  const [activeTab, setActiveTab] = useState('tutorials');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [demoFontSize, setDemoFontSize] = useState(fontSize);
  const [demoContrast, setDemoContrast] = useState(false);
  const [demoMotion, setDemoMotion] = useState(!reducedMotion);

  const filteredFaq = faqItems.filter(f =>
    searchQuery === '' ||
    f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.questionAr.includes(searchQuery) ||
    f.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const fontSizeMap: Record<string, string> = { small: '87.5%', default: '100%', large: '112.5%', 'extra-large': '125%' };

  return (
    <div className="min-h-screen pt-[72px] pb-8" style={{ backgroundColor: '#F8F7F4' }}>
      {/* Hero Banner */}
      <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 mb-8" style={{ background: 'linear-gradient(135deg, #7B5EA7, #9B7EC7)' }}>
        <div className="max-w-[800px] mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
              <Accessibility size={28} className="text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">{t('Accessibility Help Center', 'مركز مساعدة إمكانية الوصول')}</h1>
            <p className="text-sm text-white/70 mb-6">{t('Learn how to make Mueen work best for you', 'تعرف على كيفية جعل معين يناسبك best')}</p>
            <div className="relative w-full max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('Search help topics...', 'البحث في مواضيع المساعدة...')}
                className="w-full h-12 pl-10 pr-4 rounded-2xl bg-white/20 backdrop-blur text-white placeholder-white/50 text-sm focus:outline-none focus:bg-white/30 transition-colors"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tab Navigation */}
        <div className="flex gap-1 p-1 rounded-2xl mb-8 overflow-x-auto" style={{ backgroundColor: '#EDECE8' }}>
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => { setActiveTab(tab.key); setOpenFaq(null); }}
              className="relative flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors flex-shrink-0 whitespace-nowrap"
              style={{ color: activeTab === tab.key ? '#FFF' : '#6B6964' }}
            >
              {activeTab === tab.key && (
                <motion.div
                  layoutId="activeHelpTab"
                  className="absolute inset-0 rounded-xl"
                  style={{ backgroundColor: '#0F4C5C' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <tab.icon size={14} className="relative z-10" />
              <span className="relative z-10">{isAr ? tab.labelAr : tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {/* Tutorials */}
          {activeTab === 'tutorials' && (
            <motion.div key="tutorials" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tutorialItems.map((tut, i) => (
                <motion.div
                  key={tut.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-white dark:bg-[#1A1A1A] rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <div className="relative h-36 overflow-hidden">
                    <img src={tut.thumbnail} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play size={20} style={{ color: '#0F4C5C' }} className="ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-sm font-semibold mb-1" style={{ color: '#2D2D2D' }}>{isAr ? tut.titleAr : tut.title}</h4>
                    <p className="text-[11px] mb-2 line-clamp-2" style={{ color: '#6B6964' }}>{isAr ? tut.descriptionAr : tut.description}</p>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: '#EDECE8', color: '#9E9C98' }}>{tut.duration}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Keyboard Shortcuts */}
          {activeTab === 'keyboard' && (
            <motion.div key="keyboard" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {shortcuts.map(section => (
                <div key={section.section} className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-5 card-shadow">
                  <h3 className="font-semibold text-sm mb-4" style={{ color: '#2D2D2D' }}>{isAr ? section.sectionAr : section.section}</h3>
                  <div className="space-y-3">
                    {section.keys.map((k, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span className="text-xs" style={{ color: '#6B6964' }}>{isAr ? k.descAr : k.desc}</span>
                        <kbd className="px-2 py-1 rounded-lg text-[10px] font-mono font-semibold border flex-shrink-0 ml-3" style={{ backgroundColor: '#F8F7F4', borderColor: '#EDECE8', color: '#2D2D2D' }}>
                          {k.key}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Screen Reader */}
          {activeTab === 'screenreader' && (
            <motion.div key="screenreader" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              {screenReaderFeatures.map((feat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-5 card-shadow flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(123,94,167,0.1)' }}>
                    <feat.icon size={20} style={{ color: '#7B5EA7' }} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-1" style={{ color: '#2D2D2D' }}>{isAr ? feat.titleAr : feat.title}</h4>
                    <p className="text-xs" style={{ color: '#6B6964' }}>{isAr ? feat.descAr : feat.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Features Showcase */}
          {activeTab === 'features' && (
            <motion.div key="features" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              {/* Font Size Demo */}
              <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-5 card-shadow">
                <div className="flex items-center gap-2 mb-3">
                  <Type size={16} style={{ color: '#0F4C5C' }} />
                  <h4 className="text-sm font-semibold" style={{ color: '#2D2D2D' }}>{t('Font Size Preview', 'معاينة حجم الخط')}</h4>
                </div>
                <div className="flex gap-1 mb-3">
                  {(['small', 'default', 'large', 'extra-large'] as const).map(s => (
                    <button key={s} onClick={() => setDemoFontSize(s)}
                      className="flex-1 py-2 rounded-xl text-xs font-medium transition-all"
                      style={{ backgroundColor: demoFontSize === s ? '#0F4C5C' : '#EDECE8', color: demoFontSize === s ? '#FFF' : '#6B6964' }}>
                      {isAr ? (s === 'small' ? 'صغير' : s === 'default' ? 'افتراضي' : s === 'large' ? 'كبير' : 'كبير جداً') : s}
                    </button>
                  ))}
                </div>
                <p className="p-3 rounded-xl" style={{ fontSize: fontSizeMap[demoFontSize], backgroundColor: '#F8F7F4', color: '#2D2D2D' }}>
                  {t('This is how your text will look in Mueen. Adjust the size to find what works best for you.', 'هكذا سيبدو نصك في معين. اضبط الحجم للعثور على ما يناسبك best.')}
                </p>
              </div>

              {/* Contrast Demo */}
              <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-5 card-shadow">
                <div className="flex items-center gap-2 mb-3">
                  <Contrast size={16} style={{ color: '#0F4C5C' }} />
                  <h4 className="text-sm font-semibold" style={{ color: '#2D2D2D' }}>{t('Contrast Tester', 'اختبار التباين')}</h4>
                </div>
                <button onClick={() => setDemoContrast(!demoContrast)} className="relative w-11 h-6 rounded-full transition-colors mb-3" style={{ backgroundColor: demoContrast ? '#0F4C5C' : '#D1D1D1' }}>
                  <motion.div className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow" animate={{ left: demoContrast ? '22px' : '2px' }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
                </button>
                <div className="p-4 rounded-xl transition-all" style={{
                  backgroundColor: demoContrast ? '#FFFFFF' : '#F8F7F4',
                  border: demoContrast ? '2px solid #000' : '2px solid transparent',
                }}>
                  <p style={{ color: demoContrast ? '#000' : '#2D2D2D', fontWeight: demoContrast ? 700 : 400 }}>
                    {t('High contrast mode provides maximum readability with pure black text on white background.', 'وضع التباين العالي يوفر أقصى قابلية للقراءة بنص أسود خالص على خلفية بيضاء.')}
                  </p>
                </div>
              </div>

              {/* Motion Demo */}
              <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-5 card-shadow">
                <div className="flex items-center gap-2 mb-3">
                  <Wind size={16} style={{ color: '#0F4C5C' }} />
                  <h4 className="text-sm font-semibold" style={{ color: '#2D2D2D' }}>{t('Motion Preview', 'معاينة الحركة')}</h4>
                </div>
                <button onClick={() => setDemoMotion(!demoMotion)} className="relative w-11 h-6 rounded-full transition-colors mb-3" style={{ backgroundColor: demoMotion ? '#0F4C5C' : '#D1D1D1' }}>
                  <motion.div className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow" animate={{ left: demoMotion ? '22px' : '2px' }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
                </button>
                <div className="flex items-center justify-center p-6 rounded-xl" style={{ backgroundColor: '#F8F7F4' }}>
                  <motion.div
                    animate={demoMotion ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] } : { scale: 1, rotate: 0 }}
                    transition={demoMotion ? { duration: 2, repeat: Infinity } : { duration: 0 }}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: '#0F4C5C' }}
                  >
                    <Accessibility size={28} className="text-white" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {/* FAQ */}
          {activeTab === 'faq' && (
            <motion.div key="faq" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-[700px] mx-auto space-y-3">
              {filteredFaq.length === 0 ? (
                <p className="text-center text-sm py-10" style={{ color: '#9E9C98' }}>{t('No results found', 'لم يتم العثور على نتائج')}</p>
              ) : (
                filteredFaq.map((faq, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white dark:bg-[#1A1A1A] rounded-2xl overflow-hidden card-shadow"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 text-left"
                    >
                      <span className="text-sm font-medium pr-4" style={{ color: '#2D2D2D' }}>{isAr ? faq.questionAr : faq.question}</span>
                      <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown size={16} style={{ color: '#9E9C98' }} />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4">
                            <div className="pt-2 border-t" style={{ borderColor: '#EDECE8' }}>
                              <p className="text-xs leading-relaxed pt-3" style={{ color: '#6B6964' }}>{isAr ? faq.answerAr : faq.answer}</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
