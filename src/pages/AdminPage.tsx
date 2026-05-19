import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, Zap, Clock, Star, TrendingUp,
  AlertTriangle, CheckCircle
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart as RPieChart, Pie, Cell, BarChart, Bar,
} from 'recharts';
import { useAccessibility } from '@/context/AccessibilityContext';
import { useCountUp } from '@/hooks/useCountUp';
import { adminStats, userGrowthData, requestCategoryData, complianceData, recentActivity, moderationQueue } from '@/lib/mockData';

const iconMap: Record<string, React.ElementType> = { Users, Zap, Clock, Star };

function StatCard({ stat, index }: { stat: typeof adminStats[0]; index: number }) {
  const { language } = useAccessibility();
  const isAr = language === 'ar';
  const Icon = iconMap[stat.icon] || Users;
  const numericValue = typeof stat.value === 'string' ? parseFloat(stat.value.replace(/[^0-9.]/g, '')) || 0 : stat.value;
  const count = useCountUp(numericValue, 2000, 0, true);

  const displayValue = typeof stat.value === 'string' && stat.value.includes('%')
    ? `${count.toFixed(1)}%`
    : typeof stat.value === 'string' && stat.value.includes('min')
      ? `${count.toFixed(1)} min`
      : count;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-4 lg:p-5 card-shadow"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${stat.color}12` }}>
          <Icon size={20} style={{ color: stat.color }} />
        </div>
        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: `${stat.color}10`, color: stat.color }}>
          <TrendingUp size={10} /> {isAr ? stat.trendAr : stat.trend}
        </span>
      </div>
      <div className="text-2xl lg:text-3xl font-bold mb-1" style={{ color: stat.color }}>
        {typeof stat.value === 'string' ? displayValue : count}
      </div>
      <p className="text-xs" style={{ color: '#6B6964' }}>{isAr ? stat.labelAr : stat.label}</p>
    </motion.div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-panel px-3 py-2 rounded-xl text-xs">
      <p className="font-medium text-white">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }}>{p.name}: {p.value}</p>
      ))}
    </div>
  );
};

export default function AdminPage() {
  const { language } = useAccessibility();
  const isAr = language === 'ar';
  const t = (en: string, ar: string) => isAr ? ar : en;
  const [timeRange, setTimeRange] = useState('month');
  const [modItems, setModItems] = useState(moderationQueue);

  const handleModeration = (id: string, _action: string) => {
    setModItems(prev => prev.filter(m => m.id !== id));
  };

  return (
    <div className="min-h-screen pt-[72px] pb-8 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F8F7F4' }}>
      <div className="max-w-[1200px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-2xl font-bold" style={{ color: '#2D2D2D' }}>{t('Admin Dashboard', 'لوحة الإدارة')}</h1>
          <p className="text-sm mt-1" style={{ color: '#9E9C98' }}>{t('Overview of platform activity and compliance', 'نظرة عامة على نشاط المنصة والامتثال')}</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6">
          {adminStats.map((stat, i) => <StatCard key={stat.label} stat={stat} index={i} />)}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* User Growth */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-5 card-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm" style={{ color: '#2D2D2D' }}>{t('User Growth', 'نمو المستخدمين')}</h3>
              <div className="flex gap-1 p-0.5 rounded-lg" style={{ backgroundColor: '#EDECE8' }}>
                {(['week', 'month', 'year'] as const).map(r => (
                  <button key={r} onClick={() => setTimeRange(r)}
                    className="px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors"
                    style={{ backgroundColor: timeRange === r ? '#0F4C5C' : 'transparent', color: timeRange === r ? '#FFF' : '#6B6964' }}>
                    {t(r.charAt(0).toUpperCase() + r.slice(1), r === 'week' ? 'أسبوع' : r === 'month' ? 'شهر' : 'سنة')}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={userGrowthData}>
                <defs>
                  <linearGradient id="reqGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0F4C5C" stopOpacity={0.2} /><stop offset="95%" stopColor="#0F4C5C" stopOpacity={0} /></linearGradient>
                  <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2D6A4F" stopOpacity={0.2} /><stop offset="95%" stopColor="#2D6A4F" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDECE8" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9E9C98' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9E9C98' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="requesters" name={t('Requesters', 'طالبون')} stroke="#0F4C5C" fill="url(#reqGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="volunteers" name={t('Volunteers', 'متطوعون')} stroke="#2D6A4F" fill="url(#volGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Compliance + Request Categories */}
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-5 card-shadow">
              <h3 className="font-semibold text-sm mb-3" style={{ color: '#2D2D2D' }}>{t('Accessibility Compliance', 'الامتثال لإمكانية الوصول')}</h3>
              <div className="flex items-center gap-6">
                <ResponsiveContainer width={140} height={140}>
                  <RPieChart>
                    <Pie data={complianceData} cx="50%" cy="50%" innerRadius={42} outerRadius={60} dataKey="value" strokeWidth={0}>
                      {complianceData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                  </RPieChart>
                </ResponsiveContainer>
                <div className="text-center">
                  <div className="text-3xl font-bold" style={{ color: '#2D6A4F' }}>92%</div>
                  <p className="text-[10px]" style={{ color: '#6B6964' }}>{t('AA Compliant', 'متوافق AA')}</p>
                </div>
                <div className="flex-1 space-y-1.5">
                  {[
                    { label: 'Keyboard Nav', status: 'pass', labelAr: 'تنقل لوحة المفاتيح' },
                    { label: 'Screen Reader', status: 'pass', labelAr: 'قارئ الشاشة' },
                    { label: 'Color Contrast', status: 'pass', labelAr: 'تباين الألوان' },
                    { label: 'Focus Mgmt', status: 'pass', labelAr: 'إدارة التركيز' },
                    { label: 'Alt Text', status: 'warn', labelAr: 'نص بديل' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      {item.status === 'pass' ? <CheckCircle size={12} style={{ color: '#28A745' }} /> : <AlertTriangle size={12} style={{ color: '#F0AD4E' }} />}
                      <span style={{ color: '#2D2D2D' }}>{isAr ? item.labelAr : item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-5 card-shadow">
              <h3 className="font-semibold text-sm mb-3" style={{ color: '#2D2D2D' }}>{t('Request Categories', 'فئات الطلبات')}</h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={requestCategoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#EDECE8" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 10, fill: '#9E9C98' }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="category" type="category" tick={{ fontSize: 10, fill: '#9E9C98' }} axisLine={false} tickLine={false} width={70} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" fill="#0F4C5C" radius={[0, 8, 8, 0]} barSize={14} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        </div>

        {/* Recent Activity Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-5 card-shadow mb-6">
          <h3 className="font-semibold text-sm mb-4" style={{ color: '#2D2D2D' }}>{t('Recent Activity', 'النشاط الأخير')}</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left" style={{ borderBottom: '1px solid #EDECE8' }}>
                  {['User', 'Action', 'Type', 'Time', 'Status'].map(h => (
                    <th key={h} className="pb-2 pr-4 text-[10px] font-semibold uppercase" style={{ color: '#9E9C98' }}>{t(h, h === 'User' ? 'المستخدم' : h === 'Action' ? 'الإجراء' : h === 'Type' ? 'النوع' : h === 'Time' ? 'الوقت' : 'الحالة')}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentActivity.slice(0, 8).map((row, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="hover:bg-black/[0.02] transition-colors"
                    style={{ borderBottom: '1px solid #F8F7F4' }}
                  >
                    <td className="py-2.5 pr-4">
                      <div className="flex items-center gap-2">
                        <img src={row.avatar} alt="" className="w-6 h-6 rounded-full object-cover" />
                        <span className="text-xs font-medium" style={{ color: '#2D2D2D' }}>{row.user}</span>
                      </div>
                    </td>
                    <td className="py-2.5 pr-4 text-xs" style={{ color: '#6B6964' }}>{isAr ? row.actionAr : row.action}</td>
                    <td className="py-2.5 pr-4">
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: '#EDECE8', color: '#6B6964' }}>{row.type}</span>
                    </td>
                    <td className="py-2.5 pr-4 text-[10px]" style={{ color: '#9E9C98' }}>{isAr ? row.timeAr : row.time}</td>
                    <td className="py-2.5">
                      <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: row.status === 'success' ? '#28A745' : row.status === 'warning' ? '#F0AD4E' : '#4A90C2' }} />
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Moderation Queue */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-5 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm" style={{ color: '#2D2D2D' }}>{t('Moderation Queue', 'قائمة المراجعة')}</h3>
            {modItems.length > 0 && (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: '#F0AD4E15', color: '#F0AD4E' }}>
                {modItems.length} {t('pending', 'معلق')}
              </span>
            )}
          </div>
          <div className="space-y-3">
            {modItems.length === 0 ? (
              <p className="text-xs text-center py-6" style={{ color: '#9E9C98' }}>{t('Queue is empty', 'القائمة فارغة')}</p>
            ) : (
              modItems.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  exit={{ x: -100, opacity: 0 }}
                  className="flex items-center gap-3 p-3 rounded-xl border"
                  style={{ borderColor: '#EDECE8' }}
                >
                  <img src={item.reporterAvatar} alt="" className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium" style={{ color: '#2D2D2D' }}>{item.reason}</p>
                    <p className="text-[10px] truncate" style={{ color: '#9E9C98' }}>{item.contentSnippet}</p>
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <button onClick={() => handleModeration(item.id, 'approve')} className="px-3 py-1.5 rounded-lg text-[10px] font-medium transition-colors hover:bg-emerald-50" style={{ color: '#28A745' }}>{t('Approve', 'موافقة')}</button>
                    <button onClick={() => handleModeration(item.id, 'review')} className="px-3 py-1.5 rounded-lg text-[10px] font-medium transition-colors hover:bg-amber-50" style={{ color: '#F0AD4E' }}>{t('Review', 'مراجعة')}</button>
                    <button onClick={() => handleModeration(item.id, 'remove')} className="px-3 py-1.5 rounded-lg text-[10px] font-medium transition-colors hover:bg-red-50" style={{ color: '#D9534F' }}>{t('Remove', 'إزالة')}</button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
