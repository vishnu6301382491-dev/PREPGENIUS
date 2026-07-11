import {
  LayoutDashboard,
  Map,
  BookOpen,
  Code2,
  Award,
  Sparkles,
  LibraryBig,
  Trophy,
  BriefcaseBusiness,
  GraduationCap,
  BookText
} from 'lucide-react';

export const topNavItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'roadmap', label: 'DSA Roadmap' },
  { id: 'qbank', label: 'Question Bank' },
  { id: 'mock', label: 'Mock Assessments' },
  { id: 'ai', label: 'AI Prep Coach' },
  { id: 'resources', label: 'Resource Hub' },
  { id: 'leaderboard', label: 'Leaderboard' },
];

export const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'roadmap', label: 'DSA Roadmap', icon: Map },
  { id: 'qbank', label: 'Question Bank', icon: BookOpen },
  { id: 'workspace', label: 'Coding Workspace', icon: Code2 },
  { id: 'mock', label: 'Mock Assessments', icon: Award },
  { id: 'ai', label: 'AI Prep Coach', icon: Sparkles },
  { id: 'resources', label: 'Resource Hub', icon: LibraryBig },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'company-prep', label: 'Company Prep', icon: BriefcaseBusiness },
  { id: 'aptitude-prep', label: 'Aptitude Prep', icon: GraduationCap },
  { id: 'subject-prep', label: 'Subject Prep', icon: BookText },
];

export const mobileNavItems = [
  { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
  { id: 'roadmap', label: 'Roadmap', icon: Map },
  { id: 'workspace', label: 'Workspace', icon: Code2 },
  { id: 'mock', label: 'Assessments', icon: Award },
  { id: 'resources', label: 'Resources', icon: LibraryBig },
];
