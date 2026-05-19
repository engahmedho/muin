export type UserRole = 'requester' | 'volunteer' | 'admin';

export type ThemeMode = 'light' | 'dark' | 'high-contrast';

export type FontSize = 'small' | 'default' | 'large' | 'extra-large';

export type Language = 'en' | 'ar';

export type UrgencyLevel = 'emergency' | 'soon' | 'flexible';

export type RequestCategory =
  | 'transport'
  | 'shopping'
  | 'medical'
  | 'companionship'
  | 'home'
  | 'education'
  | 'technical'
  | 'meals';

export type RequestStatus =
  | 'pending'
  | 'matched'
  | 'assigned'
  | 'on-the-way'
  | 'arrived'
  | 'completed'
  | 'cancelled';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  avatar?: string;
  bio: string;
  dateOfBirth?: string;
  joinDate: string;
  preferredLanguage: Language;
  role: UserRole;
  verificationStatus: 'verified' | 'pending' | 'unverified';
  rating: number;
  totalRequests: number;
  totalHelped: number;
  hoursContributed: number;
  streak: number;
  badges: string[];
}

export interface AccessibilitySettings {
  fontSize: FontSize;
  theme: ThemeMode;
  reducedMotion: boolean;
  enhancedFocus: boolean;
  screenReaderOptimized: boolean;
}

export interface Request {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  category: RequestCategory;
  urgency: UrgencyLevel;
  status: RequestStatus;
  pickupLocation: string;
  destination?: string;
  scheduledDate: string;
  scheduledTime: string;
  isRecurring: boolean;
  recurringFrequency?: 'daily' | 'weekly' | 'monthly';
  requesterId: string;
  volunteerId?: string;
  createdAt: string;
  progress: number;
  subCategory?: string;
}

export interface Volunteer {
  id: string;
  fullName: string;
  avatar: string;
  rating: number;
  distance: number;
  responseTime: string;
  bio: string;
  tags: string[];
  isOnline: boolean;
  specialties: string[];
}

export interface ChatMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface Chat {
  id: string;
  requestId: string;
  volunteerId: string;
  requesterId: string;
  messages: ChatMessage[];
  status: 'active' | 'closed';
  volunteerTyping?: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  titleAr?: string;
  message: string;
  messageAr?: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface Achievement {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  color: string;
}

export interface StatItem {
  label: string;
  labelAr: string;
  value: string | number;
  icon: string;
  color: string;
  trend?: string;
  trendAr?: string;
}

export interface FaqItem {
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
}

export interface TutorialItem {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  duration: string;
  thumbnail: string;
}

export interface ToastItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface ModerationItem {
  id: string;
  reporterName: string;
  reporterAvatar: string;
  reason: string;
  contentSnippet: string;
  reportedAt: string;
  status: 'pending' | 'reviewed' | 'resolved';
}

export interface AppStorage {
  user: UserProfile;
  role: UserRole;
  requests: Request[];
  chats: Chat[];
  notifications: AppNotification[];
  accessibility: AccessibilitySettings;
  onboardingComplete: boolean;
}
