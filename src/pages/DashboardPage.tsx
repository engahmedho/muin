import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Zap, Users, CheckCircle, Clock, MapPin, Calendar,
  Phone, TrendingUp, HandHeart, Star, Award, Target,
  Sun as SunIcon
} from 'lucide-react';
import { useAccessibility } from '@/context/AccessibilityContext';
import { useApp } from '@/context/AppContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCountUp } from '@/hooks/useCountUp';
import { useMockDelay } from '@/hooks/useMockDelay';
import { mockVolunteers, requesterStats, volunteerStats, mockRequests } from '@/lib/mockData';

const iconMap: Record<string, React.ElementType> = { Zap, Users, CheckCircle, Clock, HandHeart, Star, Award, TrendingUp };

export {}; // Ensure this is treated as a module
const statusColors: Record<string, string> = {
  pending: '#F0AD4E', matched: '#4A90C2', assigned: '#0F4C5C',
  'on-the-way': '#4A90C2', arrived: '#28A745', completed: '#28A745', cancelled: '#D9534F',
};
const urgencyColors: Record<string, string> = { emergency: '#D9534F', soon: '#F0AD4E', flexible: '#28A745' };

function StatCard({ stat, index }: { stat: typeof requesterStats[0]; index: number }) {
  const { language } = useAccessibility();
  const isAr = language === 'ar';
  const Icon = iconMap[stat.icon] || Zap;
  const numericValue = typeof stat.value === 'number' ? stat.value : 0;
  const count = useCountUp(numericValue, 1500, 0, true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-4 lg:p-5 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
          <Icon size={20} style={{ color: stat.color }} />
        </div>
      </div>
      <div className="text-2xl lg:text-3xl font-bold mb-1" style={{ color: stat.color }}>
        {typeof stat.value === 'number' ? count : stat.value}
      </div>
      <p className="text-xs font-medium mb-1" style={{ color: '#6B6964' }}>{isAr ? stat.labelAr : stat.label}</p>
      {stat.trend && <p className="text-[10px]" style={{ color: '#2D6A4F' }}>{isAr ? stat.trendAr : stat.trend}</p>}
    </motion.div>
  );
}

function RequestCard({ request, index, nav }: { request: typeof mockRequests[0]; index: number; nav: (p: string) => void }) {
  const { language } = useAccessibility();
  const isAr = language === 'ar';

  return (
    <motion.div
      initial={{ opacity: 0, x: isAr ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5, type: 'spring' }}
      className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-4 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-0.5"
    >
      <div className="flex items-center gap-3">
        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: urgencyColors[request.urgency] }} />
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${statusColors[request.status]}15` }}>
          <MapPin size={18} style={{ color: statusColors[request.status] }} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold truncate" style={{ color: '#2D2D2D' }}>{isAr ? (request as any).titleAr || request.title : request.title}</h4>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-[10px] flex items-center gap-1" style={{ color: '#9E9C98' }}>
              <MapPin size={10} /> {request.pickupLocation.split(',')[0]}
            </span>
            <span className="text-[10px] flex items-center gap-1" style={{ color: '#9E9C98' }}>
              <Calendar size={10} /> {request.scheduledDate}
            </span>
          </div>
        </div>
        <span
          className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: `${urgencyColors[request.urgency]}15`, color: urgencyColors[request.urgency] }}
        >
          {isAr
            ? request.urgency === 'emergency' ? 'طارئ' : request.urgency === 'soon' ? 'قريب' : 'مرن'
            : request.urgency.charAt(0).toUpperCase() + request.urgency.slice(1)}
        </span>
      </div>
      <div className="mt-3">
        <div className="h-1 rounded-full" style={{ backgroundColor: '#EDECE8' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${request.progress}%` }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-full rounded-full"
            style={{ backgroundColor: '#0F4C5C' }}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-3">
        <button
          onClick={() => nav(`/match/${request.id}`)}
          className="text-xs font-medium px-3 py-1.5 rounded-xl border-2 transition-colors hover:bg-[#0F4C5C] hover:text-white"
          style={{ borderColor: '#0F4C5C', color: '#0F4C5C' }}
        >
          {isAr ? 'تتبع' : 'Track'}
        </button>
        <button className="text-xs font-medium px-3 py-1.5 rounded-xl transition-colors hover:bg-red-50" style={{ color: '#D9534F' }}>
          {isAr ? 'إلغاء' : 'Cancel'}
        </button>
      </div>
    </motion.div>
  );
}

function VolunteerCardMini({ v, index }: { v: typeof mockVolunteers[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex items-center gap-3 p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
    >
      <div className="relative flex-shrink-0">
        <img src={v.avatar} alt={v.fullName} className="w-8 h-8 rounded-full object-cover" loading="lazy" />
        {v.isOnline && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium truncate" style={{ color: '#2D2D2D' }}>{v.fullName}</p>
        <p className="text-[10px]" style={{ color: '#9E9C98' }}>{v.distance} km</p>
      </div>
      <div className="flex items-center gap-0.5 flex-shrink-0">
        <Star size={10} style={{ color: '#D4A853' }} fill="#D4A853" />
        <span className="text-[10px] font-medium">{v.rating}</span>
      </div>
    </motion.div>
  );
}

export default function DashboardPage() {
  const { language } = useAccessibility();
  const { role, requests, user } = useApp();
  const isAr = language === 'ar';
  const t = (en: string, ar: string) => isAr ? ar : en;
  const loading = useMockDelay(400, 800);
  const navigate = useNavigate();
  const { ref: schedRef, isVisible: schedVisible } = useScrollReveal(0.1);

  const [filter, setFilter] = useState('all');
  const stats = role === 'volunteer' ? volunteerStats : requesterStats;
  const activeRequests = requests.filter(r => r.status !== 'completed' && r.status !== 'cancelled');
  const upcomingRequests = activeRequests.filter(r => r.status === 'matched' || r.status === 'assigned');

  const hour = new Date().getHours();
  const greeting = hour < 12 ? t('Good morning', 'صباح الخير') : hour < 17 ? t('Good afternoon', 'مساء الخير') : t('Good evening', 'مساء الخير');

  if (loading) {
    return (
      <div className="min-h-screen pt-[72px] px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F8F7F4' }}>
        <div className="max-w-[1200px] mx-auto py-8">
          <div className="h-8 w-48 rounded-lg shimmer mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map(i => <div key={i} className="h-28 rounded-2xl shimmer" />)}
          </div>
          <div className="h-96 rounded-2xl shimmer" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-[72px] pb-8 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F8F7F4' }}>
      <div className="max-w-[1200px] mx-auto">
        {/* Welcome Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold" style={{ color: '#2D2D2D' }}>
              {greeting}, {user.fullName.split(' ')[0]}
            </h1>
            <p className="text-sm mt-1" style={{ color: '#9E9C98' }}>
              {new Date().toLocaleDateString(isAr ? 'ar-SA' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white card-shadow text-sm" style={{ color: '#6B6964' }}>
            <SunIcon size={16} style={{ color: '#D4A853' }} />
            <span>34°C Riyadh</span>
          </div>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6">
          {stats.map((stat, i) => <StatCard key={stat.label} stat={stat} index={i} />)}
        </div>

        {role === 'requester' ? (
          <>
            {/* Active Requests */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold" style={{ color: '#2D2D2D' }}>{t('Your Active Requests', 'طلباتك النشطة')}</h2>
                <button className="text-xs font-medium px-3 py-1.5 rounded-xl transition-colors hover:bg-[#0F4C5C] hover:text-white" style={{ color: '#0F4C5C' }}>
                  {t('View All', 'عرض الكل')}
                </button>
              </div>
              <div className="space-y-3">
                {activeRequests.map((req, i) => <RequestCard key={req.id} request={req} index={i} nav={navigate} />)}
              </div>
            </div>

            {/* Emergency Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="rounded-3xl p-5 lg:p-6 mb-6 flex items-center justify-between pulse-glow"
              style={{ background: 'linear-gradient(to right, #D9534F, #C0392B)' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Phone size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{t('Emergency Assistance', 'المساعدة الطارئة')}</h3>
                  <p className="text-xs text-white/70">{t('Immediate help for urgent situations', 'مساعدة فورية للحالات الطارئة')}</p>
                </div>
              </div>
              <button className="px-5 py-2.5 bg-white text-red-600 rounded-2xl text-sm font-semibold transition-all hover:scale-105 active:scale-95">
                {t('Call Now', 'اتصل الآن')}
              </button>
            </motion.div>

            {/* Two Column: Schedule + Volunteers */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Schedule */}
              <div ref={schedRef} className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-5 card-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar size={18} style={{ color: '#0F4C5C' }} />
                  <h3 className="font-semibold" style={{ color: '#2D2D2D' }}>{t('Upcoming', 'القادم')}</h3>
                </div>
                <div className="space-y-4">
                  {upcomingRequests.length === 0 ? (
                    <p className="text-sm text-center py-8" style={{ color: '#9E9C98' }}>{t('No upcoming events', 'لا توجد أحداث قادمة')}</p>
                  ) : (
                    upcomingRequests.map((req, i) => (
                      <motion.div
                        key={req.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={schedVisible ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="flex flex-col items-center">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#0F4C5C' }} />
                          {i < upcomingRequests.length - 1 && <div className="w-0.5 h-10 mt-1" style={{ backgroundColor: '#EDECE8' }} />}
                        </div>
                        <div className="pb-2">
                          <p className="text-xs font-medium" style={{ color: '#0F4C5C' }}>{req.scheduledTime}</p>
                          <p className="text-sm font-medium" style={{ color: '#2D2D2D' }}>{req.title}</p>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>

              {/* Nearby Volunteers */}
              <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-5 card-shadow">
                <h3 className="font-semibold mb-3" style={{ color: '#2D2D2D' }}>{t('Nearby Volunteers', 'متطوعون قريبون')}</h3>
                <div className="h-40 rounded-2xl overflow-hidden mb-3 relative">
                  <img
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=300&fit=crop"
                    alt={t('Map preview', 'معاينة الخريطة')}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="glass-panel px-3 py-1.5 rounded-full text-white text-xs font-medium">
                      {mockVolunteers.filter(v => v.isOnline).length} {t('online now', 'متصل الآن')}
                    </div>
                  </div>
                </div>
                <div className="space-y-1">
                  {mockVolunteers.slice(0, 3).map((v, i) => <VolunteerCardMini key={v.id} v={v} index={i} />)}
                </div>
                <button className="w-full mt-3 py-2.5 rounded-xl text-xs font-semibold border-2 transition-colors hover:bg-[#0F4C5C] hover:text-white" style={{ borderColor: '#0F4C5C', color: '#0F4C5C' }}>
                  {t('View Full Map', 'عرض الخريطة الكاملة')}
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Volunteer Dashboard */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold" style={{ color: '#2D2D2D' }}>{t('Requests Near You', 'طلبات بالقرب منك')}</h2>
                <div className="flex items-center gap-1 p-0.5 rounded-xl" style={{ backgroundColor: '#EDECE8' }}>
                  {(['all', 'urgent', 'today'] as const).map(f => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className="px-3 py-1 rounded-lg text-xs font-medium transition-colors"
                      style={{
                        backgroundColor: filter === f ? '#0F4C5C' : 'transparent',
                        color: filter === f ? '#FFFFFF' : '#6B6964',
                      }}
                    >
                      {f === 'all' ? t('All', 'الكل') : f === 'urgent' ? t('Urgent', 'طارئ') : t('Today', 'اليوم')}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                {requests.filter(r => r.status === 'pending').map((req, i) => (
                  <motion.div
                    key={req.id}
                    initial={{ opacity: 0, x: isAr ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-4 card-shadow flex items-center gap-3"
                  >
                    <div className="w-1 h-12 rounded-full flex-shrink-0" style={{ backgroundColor: urgencyColors[req.urgency] }} />
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${urgencyColors[req.urgency]}15` }}>
                      <MapPin size={18} style={{ color: urgencyColors[req.urgency] }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold truncate" style={{ color: '#2D2D2D' }}>{req.title}</h4>
                      <p className="text-[10px] mt-0.5" style={{ color: '#9E9C98' }}>{req.pickupLocation} • {req.scheduledDate}</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button className="px-3 py-1.5 rounded-xl text-xs font-semibold text-white" style={{ backgroundColor: '#0F4C5C' }}>
                        {t('Accept', 'قبول')}
                      </button>
                      <button className="px-3 py-1.5 rounded-xl text-xs font-medium" style={{ color: '#6B6964' }}>
                        {t('Details', 'تفاصيل')}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Daily Mission + Achievements */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-3xl p-5 card-shadow">
                <div className="flex items-center gap-2 mb-3">
                  <Target size={18} style={{ color: '#2D6A4F' }} />
                  <h3 className="font-semibold" style={{ color: '#2D2D2D' }}>{t('Today\'s Mission', 'مهمة اليوم')}</h3>
                </div>
                <p className="text-sm font-medium mb-3" style={{ color: '#2D2D2D' }}>{t('Help 3 people today', 'ساعد 3 أشخاص اليوم')}</p>
                <div className="h-2 rounded-full mb-2" style={{ backgroundColor: 'rgba(45,106,79,0.15)' }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: '66%' }} transition={{ duration: 1 }} className="h-full rounded-full" style={{ backgroundColor: '#2D6A4F' }} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: '#6B6964' }}>2/3</span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(212,168,83,0.15)', color: '#D4A853' }}>+50 pts</span>
                </div>
              </div>

              <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-5 card-shadow">
                <div className="flex items-center gap-2 mb-3">
                  <Award size={18} style={{ color: '#0F4C5C' }} />
                  <h3 className="font-semibold" style={{ color: '#2D2D2D' }}>{t('Achievements', 'الإنجازات')}</h3>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: HandHeart, color: '#2D6A4F', unlocked: true },
                    { icon: Zap, color: '#D4A853', unlocked: true },
                    { icon: Users, color: '#7B5EA7', unlocked: true },
                    { icon: Star, color: '#D4A853', unlocked: true },
                    { icon: TrendingUp, color: '#0F4C5C', unlocked: false },
                    { icon: Target, color: '#F0AD4E', unlocked: false },
                  ].map((ach, i) => (
                    <div
                      key={i}
                      className="w-12 h-12 mx-auto rounded-full flex items-center justify-center transition-all hover:scale-110"
                      style={{
                        backgroundColor: ach.unlocked ? `${ach.color}15` : '#EDECE8',
                        opacity: ach.unlocked ? 1 : 0.3,
                      }}
                      title={ach.unlocked ? t('Unlocked', 'مفتوح') : t('Locked', 'مغلق')}
                    >
                      <ach.icon size={20} style={{ color: ach.color }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
