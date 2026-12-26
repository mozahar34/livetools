export type Language = 'en' | 'bn';

export type PageView = 'tools' | 'contact' | 'reviews' | 'privacy' | 'terms';

export type ToolCategory = 'all' | 'image' | 'calc' | 'text' | 'converter' | 'developer';

export interface ToolItem {
  id: string;
  name: string;
  category: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  toolName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  helpfulCount: number;
  verified: boolean;
  avatarBg?: string;
}

export interface ToolMeta {
  id: string;
  nameEn: string;
  nameBn: string;
  descEn: string;
  descBn: string;
  category: ToolCategory;
  badge?: string;
  iconName: string;
  popular?: boolean;
}

export type ContactCategory = 'bug' | 'suggestion' | 'partnership' | 'support' | 'other';
export type PriorityLevel = 'normal' | 'high' | 'urgent';

export interface ContactFormData {
  fullName: string;
  email: string;
  category: ContactCategory;
  relatedTool: string;
  subject: string;
  priority: PriorityLevel;
  message: string;
  includeDiagnostics: boolean;
  attachments: {
    name: string;
    size: number;
    type: string;
    previewUrl?: string;
  }[];
}

export interface FaqItem {
  id: string;
  questionEn: string;
  questionBn: string;
  answerEn: string;
  answerBn: string;
  category: 'general' | 'bugs' | 'suggestions' | 'privacy';
}

export interface ToolStatus {
  service: string;
  status: 'operational' | 'degraded' | 'maintenance';
  latency: string;
  uptime: string;
}

export interface FeatureRequest {
  id: string;
  titleEn: string;
  titleBn: string;
  category: string;
  votes: number;
  status: 'completed' | 'in_progress' | 'planned' | 'reviewing';
  date: string;
}
