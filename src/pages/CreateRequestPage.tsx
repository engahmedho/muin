import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft, ChevronRight, Car, ShoppingBag, HeartPulse, Users, Home,
  BookOpen, Wrench, Utensils, MapPin, Calendar, Clock, Mic, Check
} from 'lucide-react';
import { useAccessibility } from '@/context/AccessibilityContext';
import { useApp } from '@/context/AppContext';
import { useNotification } from '@/context/NotificationContext';
import { riyadhDistricts } from '@/lib/mockData';
import type { RequestCategory, UrgencyLevel } from '@/types';

const categories: { key: RequestCategory; icon: React.ElementType; color: string; label: string; labelAr: string }[] = [
  { key: 'transport', icon: Car, color: '#0F4C5C', label: 'Transportation', labelAr: 'مواصلات' },
  { key: 'shopping', icon: ShoppingBag, color: '#2D6A4F', label: 'Shopping', labelAr: 'تسوق' },
  { key: 'medical', icon: HeartPulse, color: '#D9534F', label: 'Medical', labelAr: 'طبي' },
  { key: 'companionship', icon: Users, color: '#7B5EA7', label: 'Companionship', labelAr: 'مرافقة' },
  { key: 'home', icon: Home, color: '#F0AD4E', label: 'Home Help', labelAr: 'منزلي' },
  { key: 'education', icon: BookOpen, color: '#4A90C2', label: 'Education', labelAr: 'تعليم' },
  { key: 'technical', icon: Wrench, color: '#2D2D2D', label: 'Technical', labelAr: 'تقني' },
  { key: 'meals', icon: Utensils, color: '#E8734A', label: 'Meals', labelAr: 'وجبات' },
];

const urgencyOptions: { key: UrgencyLevel; color: string; title: string; titleAr: string; desc: string; descAr: string }[] = [
  { key: 'emergency', color: '#D9534F', title: 'Urgent', titleAr: 'طارئ', desc: 'Within 1 hour', descAr: 'خلال ساعة' },
  { key: 'soon', color: '#F0AD4E', title: 'Soon', titleAr: 'قريب', desc: 'Within 24 hours', descAr: 'خلال 24 ساعة' },
  { key: 'flexible', color: '#28A745', title: 'Flexible', titleAr: 'مرن', desc: 'This week', descAr: 'هذا الأسبوع' },
];

export default function CreateRequestPage() {
  const { language, dir } = useAccessibility();
  const { addRequest } = useApp();
  const { addToast } = useNotification();
  const navigate = useNavigate();
  const isAr = language === 'ar';
  const t = (en: string, ar: string) => isAr ? ar : en;

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<RequestCategory | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState<UrgencyLevel>('soon');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('10:00');
  const [isRecurring, setIsRecurring] = useState(false);
  const [frequency, setFrequency] = useState('weekly');
  const [recording, setRecording] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const steps = [t('Category', 'الفئة'), t('Details', 'التفاصيل'), t('Urgency & Location', 'الإلحاح والموقع'), t('Review', 'المراجعة')];

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      const newRequest = {
        id: `req-${Date.now()}`,
        title: title || 'Untitled Request',
        titleAr: title || 'طلب بدون عنوان',
        description,
        category: category!,
        urgency,
        status: 'pending' as const,
        pickupLocation: pickup || 'Riyadh',
        destination: destination || undefined,
        scheduledDate: date,
        scheduledTime: time,
        isRecurring,
        recurringFrequency: isRecurring ? (frequency as 'daily' | 'weekly' | 'monthly') : undefined,
        requesterId: 'user-1',
        createdAt: new Date().toISOString(),
        progress: 0,
      };
      addRequest(newRequest);
      setSubmitting(false);
      setSubmitted(true);
      addToast({
        title: t('Success', 'نجاح'),
        message: t('Request created successfully!', 'تم إنشاء الطلب بنجاح!'),
        type: 'success',
      });
      setTimeout(() => navigate('/dashboard'), 1500);
    }, 1200);
  };

  const canNext = () => {
    if (step === 0) return category !== null;
    if (step === 1) return title.length >= 3;
    if (step === 2) return pickup.length >= 2;
    return true;
  };

  return (
    <div className="min-h-screen pt-[72px] pb-8 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F8F7F4' }}>
      <div className="max-w-[800px] mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-xs font-medium flex items-center gap-1 mb-4 transition-colors hover:text-[#0F4C5C]"
            style={{ color: '#6B6964' }}
          >
            {dir === 'rtl' ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            {t('Back to Dashboard', 'العودة للوحة التحكم')}
          </button>
          <h1 className="text-2xl font-bold" style={{ color: '#2D2D2D' }}>{t('Create a Request', 'إنشاء طلب')}</h1>
          <p className="text-sm mt-1" style={{ color: '#6B6964' }}>{t('Tell us what you need. We\'ll match you with the right volunteer.', 'أخبرنا بما تحتاج. سنوفر لك المتطوع المناسب.')}</p>
        </motion.div>

        {/* Stepper */}
        <div className="flex items-center justify-between mb-8 sticky top-[72px] z-30 bg-[#F8F7F4] py-3 border-b" style={{ borderColor: '#EDECE8' }}>
          {steps.map((s, i) => (
            <div key={i} className="flex items-center flex-1">
              <motion.div
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{
                  backgroundColor: step > i ? '#2D6A4F' : step === i ? '#0F4C5C' : '#EDECE8',
                  color: step >= i ? '#FFFFFF' : '#9E9C98',
                }}
                animate={{ scale: step === i ? 1.1 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                {step > i ? <Check size={16} /> : i + 1}
              </motion.div>
              <span className="hidden sm:block text-xs font-medium ml-2 mr-2" style={{ color: step === i ? '#0F4C5C' : step > i ? '#2D6A4F' : '#9E9C98' }}>{s}</span>
              {i < 3 && <div className="flex-1 h-0.5 mx-2 rounded-full" style={{ backgroundColor: step > i ? '#2D6A4F' : '#EDECE8' }} />}
            </div>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: '#2D6A4F' }}
              >
                <Check size={36} className="text-white" />
              </motion.div>
              <h2 className="text-xl font-bold" style={{ color: '#2D2D2D' }}>{t('Request Submitted!', 'تم إرسال الطلب!')}</h2>
              <p className="text-sm mt-2" style={{ color: '#6B6964' }}>{t('We\'re finding the best volunteer for you...', 'نبحث عن أفضل متطوع لك...')}</p>
            </motion.div>
          ) : (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Step 1: Category */}
              {step === 0 && (
                <div>
                  <h2 className="text-lg font-semibold mb-4" style={{ color: '#2D2D2D' }}>{t('What do you need help with?', 'بماذا تحتاج المساعدة؟')}</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {categories.map((cat) => (
                      <button
                        key={cat.key}
                        onClick={() => setCategory(cat.key)}
                        className="p-4 sm:p-5 rounded-2xl border-2 transition-all text-center flex flex-col items-center gap-2 hover:-translate-y-0.5"
                        style={{
                          borderColor: category === cat.key ? cat.color : '#EDECE8',
                          backgroundColor: category === cat.key ? `${cat.color}08` : 'white',
                        }}
                      >
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: category === cat.key ? cat.color : `${cat.color}15` }}>
                          <cat.icon size={24} style={{ color: category === cat.key ? '#FFF' : cat.color }} />
                        </div>
                        <span className="text-xs font-medium" style={{ color: '#2D2D2D' }}>{isAr ? cat.labelAr : cat.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Details */}
              {step === 1 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold" style={{ color: '#2D2D2D' }}>{t('Tell us more', 'أخبرنا المزيد')}</h2>
                  <div>
                    <label className="text-xs font-medium mb-1.5 block" style={{ color: '#6B6964' }}>{t('Request title', 'عنوان الطلب')}</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder={t('e.g., Ride to Al-Noor Hospital', 'مثال: توصيل إلى مستشفى النور')}
                      className="w-full h-[52px] px-4 rounded-2xl border-2 bg-transparent text-sm transition-all focus:outline-none"
                      style={{ borderColor: title.length >= 3 ? '#0F4C5C' : '#EDECE8' }}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium mb-1.5 block" style={{ color: '#6B6964' }}>{t('Describe what you need', 'صف ما تحتاجه')}</label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder={t('Please provide details about your request...', 'يرجى تقديم تفاصيل حول طلبك...')}
                      rows={4}
                      className="w-full px-4 py-3 rounded-2xl border-2 bg-transparent text-sm transition-all resize-y focus:outline-none"
                      style={{ borderColor: '#EDECE8', minHeight: '120px' }}
                    />
                  </div>
                  <button
                    onClick={() => setRecording(!recording)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 transition-all text-sm font-medium"
                    style={{ borderColor: recording ? '#0F4C5C' : '#EDECE8', color: '#0F4C5C' }}
                  >
                    <Mic size={16} />
                    {t('Add Voice Note (Optional)', 'إضافة ملاحظة صوتية (اختياري)')}
                  </button>
                  {recording && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex items-center gap-1 py-2">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-1 rounded-full transition-all"
                          style={{
                            height: `${8 + Math.sin(Date.now() / 200 + i) * 16}px`,
                            backgroundColor: '#0F4C5C',
                            animation: `wave ${0.5 + Math.random() * 0.5}s ease-in-out infinite alternate`,
                          }}
                        />
                      ))}
                    </motion.div>
                  )}
                </div>
              )}

              {/* Step 3: Urgency & Location */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Urgency */}
                    <div>
                      <h2 className="text-lg font-semibold mb-4" style={{ color: '#2D2D2D' }}>{t('How urgent is this?', 'ما مستوى الإلحاح؟')}</h2>
                      <div className="space-y-3">
                        {urgencyOptions.map((u) => (
                          <button
                            key={u.key}
                            onClick={() => setUrgency(u.key)}
                            className="w-full p-4 rounded-2xl border-2 text-left transition-all hover:-translate-y-0.5"
                            style={{
                              borderColor: urgency === u.key ? u.color : '#EDECE8',
                              borderLeftWidth: urgency === u.key ? 4 : 2,
                              borderLeftColor: u.color,
                              backgroundColor: urgency === u.key ? `${u.color}08` : 'white',
                            }}
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: u.color }} />
                              <span className="text-sm font-semibold" style={{ color: '#2D2D2D' }}>{isAr ? u.titleAr : u.title}</span>
                            </div>
                            <p className="text-xs mt-1 ml-4" style={{ color: '#6B6964' }}>{isAr ? u.descAr : u.desc}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Location */}
                    <div className="space-y-4">
                      <h2 className="text-lg font-semibold mb-4" style={{ color: '#2D2D2D' }}>{t('Location', 'الموقع')}</h2>
                      <div>
                        <label className="text-xs font-medium mb-1.5 block" style={{ color: '#6B6964' }}>{t('Pickup location', 'موقع الالتقاط')}</label>
                        <div className="relative">
                          <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9E9C98' }} />
                          <input
                            type="text"
                            value={pickup}
                            onChange={(e) => setPickup(e.target.value)}
                            placeholder={t('Search district...', 'البحث في الحي...')}
                            list="districts"
                            className="w-full h-[52px] pl-10 pr-4 rounded-2xl border-2 bg-transparent text-sm focus:outline-none"
                            style={{ borderColor: pickup.length >= 2 ? '#0F4C5C' : '#EDECE8' }}
                          />
                          <datalist id="districts">
                            {riyadhDistricts.map(d => <option key={d} value={`${d}, Riyadh`} />)}
                          </datalist>
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-medium mb-1.5 block" style={{ color: '#6B6964' }}>{t('Destination (optional)', 'الوجهة (اختياري)')}</label>
                        <input
                          type="text"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                          placeholder={t('Where do you need to go?', 'إلى أين تحتاج الذهاب؟')}
                          className="w-full h-[52px] px-4 rounded-2xl border-2 bg-transparent text-sm focus:outline-none"
                          style={{ borderColor: '#EDECE8' }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-medium mb-1.5 block" style={{ color: '#6B6964' }}><Calendar size={12} className="inline mr-1" />{t('Date', 'التاريخ')}</label>
                          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full h-[44px] px-3 rounded-2xl border-2 bg-transparent text-sm focus:outline-none" style={{ borderColor: '#EDECE8' }} />
                        </div>
                        <div>
                          <label className="text-xs font-medium mb-1.5 block" style={{ color: '#6B6964' }}><Clock size={12} className="inline mr-1" />{t('Time', 'الوقت')}</label>
                          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full h-[44px] px-3 rounded-2xl border-2 bg-transparent text-sm focus:outline-none" style={{ borderColor: '#EDECE8' }} />
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: '#F8F7F4' }}>
                        <button
                          onClick={() => setIsRecurring(!isRecurring)}
                          className="relative w-11 h-6 rounded-full transition-colors flex-shrink-0"
                          style={{ backgroundColor: isRecurring ? '#0F4C5C' : '#D1D1D1' }}
                        >
                          <motion.div className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow" animate={{ left: isRecurring ? '22px' : '2px' }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
                        </button>
                        <span className="text-sm" style={{ color: '#2D2D2D' }}>{t('Recurring request', 'طلب متكرر')}</span>
                      </div>
                      {isRecurring && (
                        <motion.select initial={{ opacity: 0 }} animate={{ opacity: 1 }} value={frequency} onChange={(e) => setFrequency(e.target.value)} className="w-full h-[44px] px-3 rounded-2xl border-2 bg-transparent text-sm focus:outline-none" style={{ borderColor: '#EDECE8' }}>
                          <option value="daily">{t('Daily', 'يومي')}</option>
                          <option value="weekly">{t('Weekly', 'أسبوعي')}</option>
                          <option value="monthly">{t('Monthly', 'شهري')}</option>
                        </motion.select>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Review */}
              {step === 3 && (
                <div>
                  <h2 className="text-lg font-semibold mb-4" style={{ color: '#2D2D2D' }}>{t('Review your request', 'راجع طلبك')}</h2>
                  <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-5 card-shadow space-y-4">
                    <div className="flex items-center gap-3">
                      {category && (() => { const cat = categories.find(c => c.key === category); return cat ? (
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${cat.color}15` }}>
                          <cat.icon size={20} style={{ color: cat.color }} />
                        </div>
                      ) : null; })()}
                      <span className="font-medium" style={{ color: '#2D2D2D' }}>{category ? (isAr ? categories.find(c => c.key === category)!.labelAr : categories.find(c => c.key === category)!.label) : ''}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold" style={{ color: '#2D2D2D' }}>{title}</h3>
                      {description && <p className="text-sm mt-1" style={{ color: '#6B6964' }}>{description}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ backgroundColor: `${urgencyOptions.find(u => u.key === urgency)?.color}15`, color: urgencyOptions.find(u => u.key === urgency)?.color }}>
                        {isAr ? urgencyOptions.find(u => u.key === urgency)?.titleAr : urgencyOptions.find(u => u.key === urgency)?.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm" style={{ color: '#6B6964' }}>
                      <MapPin size={14} /> {pickup} {destination && `→ ${destination}`}
                    </div>
                    <div className="flex items-center gap-2 text-sm" style={{ color: '#6B6964' }}>
                      <Calendar size={14} /> {date} <Clock size={14} className="ml-2" /> {time}
                    </div>
                    {isRecurring && (
                      <div className="text-xs px-2 py-1 rounded-full inline-block" style={{ backgroundColor: '#EDECE8', color: '#6B6964' }}>
                        {t('Recurring:', 'متكرر:')} {frequency}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        {!submitted && (
          <div className="flex items-center justify-between mt-8 pt-4 border-t" style={{ borderColor: '#EDECE8' }}>
            <button
              onClick={() => step > 0 ? setStep(step - 1) : navigate('/dashboard')}
              className="text-sm font-medium px-4 py-2.5 rounded-2xl transition-colors hover:bg-black/5"
              style={{ color: '#6B6964' }}
            >
              {step === 0 ? t('Cancel', 'إلغاء') : t('Back', 'رجوع')}
            </button>
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canNext()}
                className="text-sm font-semibold px-6 py-2.5 rounded-2xl text-white transition-all hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0"
                style={{ backgroundColor: '#0F4C5C' }}
              >
                {t('Next', 'التالي')}
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="btn-gold text-sm font-semibold px-6 py-2.5 rounded-2xl transition-all hover:-translate-y-0.5 disabled:opacity-60 flex items-center gap-2"
              >
                {submitting ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                ) : null}
                {t('Submit Request', 'إرسال الطلب')}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
