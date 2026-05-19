import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Clock, Star, Send, Check, CheckCheck,
  MessageCircle, Car, Shield
} from 'lucide-react';
import { useAccessibility } from '@/context/AccessibilityContext';
import { useApp } from '@/context/AppContext';
import { mockVolunteers } from '@/lib/mockData';

export default function MatchingPage() {
  const { id } = useParams<{ id: string }>();
  const { language } = useAccessibility();
  const { requests, chats, sendMessage } = useApp();
  const isAr = language === 'ar';
  const t = (en: string, ar: string) => isAr ? ar : en;

  const request = requests.find(r => r.id === id);
  const chat = chats.find(c => c.requestId === id);
  const volunteer = request?.volunteerId ? mockVolunteers.find(v => v.id === request.volunteerId) : null;

  const [phase, setPhase] = useState<'matching' | 'matched' | 'progress'>('matching');
  const [matchProgress, setMatchProgress] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [arrivalMin, setArrivalMin] = useState(8);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Matching animation
  useEffect(() => {
    if (phase === 'matching') {
      const interval = setInterval(() => {
        setMatchProgress(p => {
          if (p >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setPhase(volunteer ? 'matched' : 'matched');
              setShowConfetti(true);
              setTimeout(() => setShowConfetti(false), 2500);
            }, 300);
            return 100;
          }
          return p + (Math.random() * 4 + 1);
        });
      }, 80);
      return () => clearInterval(interval);
    }
  }, [phase, volunteer]);

  // Simulated countdown
  useEffect(() => {
    if (phase === 'progress' && arrivalMin > 0) {
      const timer = setTimeout(() => setArrivalMin(m => Math.max(0, m - 1)), 60000);
      return () => clearTimeout(timer);
    }
  }, [phase, arrivalMin]);

  const handleSendMessage = () => {
    if (!messageInput.trim() || !chat) return;
    sendMessage(chat.id, messageInput.trim());
    setMessageInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      if (chat) {
        const autoReplies = [
          t("I'm almost there! See you in a few minutes.", 'أنا على وشك الوصول! أراك خلال دقائق.'),
          t("No problem at all! I'm happy to help.", 'لا مشكلة على الإطلاق! يسعدني المساعدة.'),
          t('I have the wheelchair ramp ready. Everything is prepared.', 'لدي منحدر الكرسي المتحرك جاهز. كل شيء مستعد.'),
        ];
        sendMessage(chat.id, autoReplies[Math.floor(Math.random() * autoReplies.length)]);
      }
    }, 2000 + Math.random() * 3000);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.messages.length, typing]);

  if (!request) {
    return (
      <div className="min-h-screen pt-[72px] flex items-center justify-center" style={{ backgroundColor: '#F8F7F4' }}>
        <p style={{ color: '#6B6964' }}>{t('Request not found', 'الطلب غير موجود')}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-[72px] pb-8 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F8F7F4' }}>
      <div className="max-w-[900px] mx-auto">
        <AnimatePresence mode="wait">
          {/* PHASE 1: MATCHING */}
          {phase === 'matching' && (
            <motion.div
              key="matching"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="relative w-40 h-40 mb-8">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="#EDECE8" strokeWidth="8" />
                  <motion.circle
                    cx="60" cy="60" r="52" fill="none"
                    stroke="url(#matchGradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 52}
                    strokeDashoffset={2 * Math.PI * 52 * (1 - matchProgress / 100)}
                    style={{ transition: 'stroke-dashoffset 0.1s ease-out' }}
                  />
                  <defs>
                    <linearGradient id="matchGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#0F4C5C" />
                      <stop offset="100%" stopColor="#2D6A4F" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold" style={{ color: '#0F4C5C' }}>{Math.round(matchProgress)}%</span>
                </div>
              </div>
              <h2 className="text-xl font-semibold mb-2" style={{ color: '#2D2D2D' }}>{t('Finding your helper...', 'جاري البحث عن مساعد...')}</h2>
              <p className="text-sm mb-6" style={{ color: '#9E9C98' }}>{t('Searching nearby volunteers', 'البحث في المتطوعين القريبين')}</p>
              <div className="flex items-center gap-2">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: '#0F4C5C' }}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.4 }}
                  />
                ))}
              </div>
              {/* Flashing volunteer avatars */}
              <div className="relative w-64 h-20 mt-8">
                {mockVolunteers.slice(0, 5).map((v, i) => (
                  <motion.img
                    key={v.id}
                    src={v.avatar}
                    alt=""
                    className="absolute w-10 h-10 rounded-full border-2 border-white object-cover"
                    style={{
                      left: `${10 + i * 18}%`,
                      top: `${Math.sin(i * 1.5) * 10 + 10}px`,
                    }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0.8, 1, 0.8],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* PHASE 2: MATCHED */}
          {phase === 'matched' && volunteer && (
            <motion.div
              key="matched"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="py-6"
            >
              {/* Match Found Header */}
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: '#2D6A4F' }}
                >
                  <Check size={32} className="text-white" />
                </motion.div>
                <h2 className="text-2xl font-bold" style={{ color: '#2D6A4F' }}>{t('Match Found!', 'تم العثور على تطابق!')}</h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Volunteer Profile */}
                <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-6 card-shadow">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative">
                      <img src={volunteer.avatar} alt={volunteer.fullName} className="w-20 h-20 lg:w-24 lg:h-24 rounded-full object-cover border-4" style={{ borderColor: '#2D6A4F' }} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold" style={{ color: '#2D2D2D' }}>{volunteer.fullName}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: 'rgba(45,106,79,0.1)', color: '#2D6A4F' }}>
                          <Shield size={10} /> {t('Verified', 'موثق')}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: 'rgba(212,168,83,0.1)', color: '#D4A853' }}>
                          <Star size={10} fill="#D4A853" /> {volunteer.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs mb-3" style={{ color: '#6B6964' }}>
                    <span className="flex items-center gap-1"><MapPin size={12} /> {volunteer.distance} km</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {volunteer.responseTime}</span>
                  </div>
                  <p className="text-sm mb-4" style={{ color: '#6B6964' }}>{isAr ? t(volunteer.bio, volunteer.bio) : volunteer.bio}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {volunteer.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-medium px-2 py-1 rounded-full" style={{ backgroundColor: '#EDECE8', color: '#6B6964' }}>{tag}</span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setPhase('progress')}
                      className="flex-1 py-3 rounded-2xl font-semibold text-sm text-white transition-all hover:-translate-y-0.5"
                      style={{ backgroundColor: '#0F4C5C' }}
                    >
                      {t('Accept Match', 'قبول التطابق')}
                    </button>
                    <button className="px-4 py-3 rounded-2xl text-sm font-medium transition-colors hover:bg-black/5" style={{ color: '#6B6964' }}>
                      {t('Find Another', 'البحث عن آخر')}
                    </button>
                  </div>
                </div>

                {/* Confidence Score + Chat Preview */}
                <div className="space-y-6">
                  {/* Confidence */}
                  <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-5 card-shadow">
                    <h4 className="font-semibold mb-3" style={{ color: '#2D2D2D' }}>{t('Match Confidence', 'نسبة التطابق')}</h4>
                    <div className="flex items-center gap-4 mb-3">
                      <div className="relative w-16 h-16 flex-shrink-0">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 60 60">
                          <circle cx="30" cy="30" r="24" fill="none" stroke="#EDECE8" strokeWidth="5" />
                          <circle cx="30" cy="30" r="24" fill="none" stroke="url(#confGrad)" strokeWidth="5" strokeLinecap="round"
                            strokeDasharray={2 * Math.PI * 24} strokeDashoffset={2 * Math.PI * 24 * 0.05} />
                          <defs><linearGradient id="confGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#0F4C5C" /><stop offset="100%" stopColor="#2D6A4F" /></linearGradient></defs>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-sm font-bold" style={{ color: '#0F4C5C' }}>95%</span>
                        </div>
                      </div>
                      <p className="text-xs" style={{ color: '#6B6964' }}>{t('Based on location, skills, and availability', 'بناءً على الموقع والمهارات والتوفر')}</p>
                    </div>
                    <div className="space-y-2">
                      {[{ label: 'Location', val: 98 }, { label: 'Skills', val: 92 }, { label: 'Availability', val: 95 }, { label: 'Rating', val: 96 }].map(f => (
                        <div key={f.label} className="flex items-center gap-2">
                          <span className="text-[10px] w-20" style={{ color: '#6B6964' }}>{f.label}</span>
                          <div className="flex-1 h-1.5 rounded-full" style={{ backgroundColor: '#EDECE8' }}>
                            <motion.div initial={{ width: 0 }} animate={{ width: `${f.val}%` }} transition={{ duration: 1, delay: 0.3 }} className="h-full rounded-full" style={{ backgroundColor: '#0F4C5C' }} />
                          </div>
                          <span className="text-[10px] font-medium w-8 text-right" style={{ color: '#2D2D2D' }}>{f.val}%</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Chat Preview */}
                  {chat && (
                    <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-5 card-shadow">
                      <div className="flex items-center gap-2 mb-3">
                        <MessageCircle size={16} style={{ color: '#0F4C5C' }} />
                        <h4 className="font-semibold text-sm" style={{ color: '#2D2D2D' }}>{t('Chat with', 'الدردشة مع')} {volunteer.fullName.split(' ')[0]}</h4>
                      </div>
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {chat.messages.slice(-3).map(msg => (
                          <div key={msg.id} className={`text-xs p-2.5 rounded-xl ${msg.senderId === 'system' ? 'text-center' : msg.senderId === 'user-1' ? 'bg-[#0F4C5C] text-white ml-8' : 'bg-[#F8F7F4] mr-8'}`} style={msg.senderId === 'system' ? { color: '#9E9C98' } : {}}>
                            {msg.content}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* PHASE 3: IN PROGRESS */}
          {phase === 'progress' && volunteer && (
            <motion.div
              key="progress"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-6"
            >
              {/* Status Timeline */}
              <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-5 card-shadow mb-6">
                <h3 className="font-semibold mb-4" style={{ color: '#2D2D2D' }}>{t('Status', 'الحالة')}</h3>
                <div className="flex items-center justify-between">
                  {[
                    { key: 'sent', label: t('Sent', 'تم الإرسال'), done: true },
                    { key: 'assigned', label: t('Assigned', 'تم التعيين'), done: true },
                    { key: 'way', label: t('On the Way', 'في الطريق'), done: true, active: true },
                    { key: 'arrived', label: t('Arrived', 'وصل'), done: false },
                  ].map((s, i, arr) => (
                    <div key={s.key} className="flex items-center flex-1">
                      <div className="flex flex-col items-center">
                        <motion.div
                          className="w-8 h-8 rounded-full flex items-center justify-center"
                          style={{
                            backgroundColor: s.done ? '#2D6A4F' : s.active ? '#0F4C5C' : '#EDECE8',
                            boxShadow: s.active ? '0 0 0 4px rgba(15,76,92,0.2)' : 'none',
                          }}
                          animate={s.active ? { scale: [1, 1.1, 1] } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {s.done ? <Check size={14} className="text-white" /> : s.active ? <Car size={14} className="text-white" /> : <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#9E9C98' }} />}
                        </motion.div>
                        <span className="text-[10px] mt-1.5 font-medium" style={{ color: s.done || s.active ? '#2D2D2D' : '#9E9C98' }}>{s.label}</span>
                      </div>
                      {i < arr.length - 1 && (
                        <div className="flex-1 h-0.5 mx-2" style={{ backgroundColor: s.done ? '#2D6A4F' : '#EDECE8' }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Map + Chat */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Map */}
                <div className="lg:col-span-3 bg-white dark:bg-[#1A1A1A] rounded-3xl card-shadow overflow-hidden">
                  <div className="h-64 lg:h-80 relative">
                    <img
                      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=500&fit=crop"
                      alt={t('Map showing route', 'خريطة تظهر الطريق')}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <motion.div
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 glass-panel px-4 py-2 rounded-full flex items-center gap-2"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                    >
                      <Car size={14} className="text-white" />
                      <span className="text-white text-xs font-medium">{t('Arriving in', 'الوصول خلال')} {arrivalMin} {t('min', 'دقيقة')}</span>
                    </motion.div>
                    {/* Pulsing pin */}
                    <motion.div
                      className="absolute top-1/3 left-1/2 w-4 h-4 rounded-full"
                      style={{ backgroundColor: '#2D6A4F' }}
                      animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                </div>

                {/* Chat */}
                <div className="lg:col-span-2 bg-white dark:bg-[#1A1A1A] rounded-3xl card-shadow flex flex-col h-[400px] lg:h-auto">
                  <div className="p-4 border-b flex items-center gap-3" style={{ borderColor: '#EDECE8' }}>
                    <img src={volunteer.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-medium" style={{ color: '#2D2D2D' }}>{volunteer.fullName}</p>
                      <p className="text-[10px] flex items-center gap-1" style={{ color: '#2D6A4F' }}>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#28A745' }} /> {t('Online', 'متصل')}
                      </p>
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {chat?.messages.map(msg => (
                      <div key={msg.id} className={`${msg.senderId === 'system' ? 'text-center' : 'flex'}`}>
                        {msg.senderId === 'system' ? (
                          <span className="text-[10px] px-2 py-1 rounded-full" style={{ color: '#9E9C98', backgroundColor: '#F8F7F4' }}>{msg.content}</span>
                        ) : (
                          <div className={`max-w-[80%] ${msg.senderId === 'user-1' ? 'ml-auto' : 'mr-auto'}`}>
                            <div
                              className="px-3 py-2 rounded-2xl text-xs"
                              style={{
                                backgroundColor: msg.senderId === 'user-1' ? '#0F4C5C' : '#F8F7F4',
                                color: msg.senderId === 'user-1' ? '#FFFFFF' : '#2D2D2D',
                                borderBottomRightRadius: msg.senderId === 'user-1' ? '4px' : undefined,
                                borderBottomLeftRadius: msg.senderId !== 'user-1' ? '4px' : undefined,
                              }}
                            >
                              {msg.content}
                            </div>
                            <div className={`flex items-center gap-0.5 mt-0.5 ${msg.senderId === 'user-1' ? 'justify-end' : ''}`}>
                              <span className="text-[9px]" style={{ color: '#9E9C98' }}>
                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                              {msg.senderId === 'user-1' && <CheckCheck size={9} style={{ color: '#4A90C2' }} />}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                    {/* Typing indicator */}
                    <AnimatePresence>
                      {typing && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-1 p-2 rounded-2xl w-fit" style={{ backgroundColor: '#F8F7F4' }}>
                          {[0, 1, 2].map(i => (
                            <motion.div
                              key={i}
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: '#9E9C98' }}
                              animate={{ y: [0, -4, 0] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                            />
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div ref={messagesEndRef} />
                  </div>
                  <div className="p-3 border-t flex items-center gap-2" style={{ borderColor: '#EDECE8' }}>
                    <input
                      type="text"
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder={t('Type a message...', 'اكتب رسالة...')}
                      className="flex-1 h-10 px-3 rounded-xl border text-sm focus:outline-none focus:border-[#0F4C5C]"
                      style={{ borderColor: '#EDECE8', backgroundColor: '#F8F7F4' }}
                    />
                    <button
                      onClick={handleSendMessage}
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0 transition-all hover:scale-105 active:scale-95"
                      style={{ backgroundColor: '#0F4C5C' }}
                      aria-label={t('Send', 'إرسال')}
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Confetti */}
        <AnimatePresence>
          {showConfetti && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
              {Array.from({ length: 35 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: '50vw', y: '-10px', rotate: 0, opacity: 1 }}
                  animate={{ x: `${15 + Math.random() * 70}vw`, y: '110vh', rotate: Math.random() * 720 - 360, opacity: 0 }}
                  transition={{ duration: 2 + Math.random() * 1.5, delay: Math.random() * 0.5, ease: 'easeIn' }}
                  className="absolute w-2 h-2 rounded-sm"
                  style={{ backgroundColor: ['#D4A853', '#2D6A4F', '#0F4C5C', '#7B5EA7'][i % 4] }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
