
import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  Users, 
  Truck, 
  BarChart, 
  Bell, 
  User, 
  Trophy, 
  Settings, 
  Wand2, 
  Sparkles, 
  Cpu 
} from 'lucide-react';

export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, roles: ['student', 'admin', 'faculty'] },
  { id: 'applications', label: 'Applications', icon: <FileText className="w-5 h-5" />, roles: ['student', 'admin', 'faculty'] },
  { id: 'opportunities', label: 'Opportunities', icon: <Briefcase className="w-5 h-5" />, roles: ['student', 'admin', 'faculty'] },
  { id: 'students', label: 'Students', icon: <Users className="w-5 h-5" />, roles: ['admin', 'faculty'] },
  { id: 'drives', label: 'Placement Drives', icon: <Truck className="w-5 h-5" />, roles: ['admin', 'faculty'] },
  { id: 'reports', label: 'AI Reports', icon: <BarChart className="w-5 h-5" />, roles: ['admin', 'faculty'] },
  { id: 'resume-architect', label: 'Resume Architect', icon: <Wand2 className="w-5 h-5 text-indigo-500" />, roles: ['student'] },
  { id: 'ai-oracle', label: 'AI Oracle', icon: <Sparkles className="w-5 h-5 text-purple-500" />, roles: ['student', 'faculty', 'admin'] },
  { id: 'achievements', label: 'Achievements', icon: <Trophy className="w-5 h-5" />, roles: ['student'] },
  { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" />, roles: ['student', 'admin', 'faculty'] },
  { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" />, roles: ['student', 'admin', 'faculty'] },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" />, roles: ['admin'] },
];

export const MOCK_APPLICATIONS = [
  { id: '1', company: 'Google', position: 'Software Engineer Intern', status: 'Interview', date: '2024-05-15', studentName: 'Alex Johnson' },
  { id: '2', company: 'Microsoft', position: 'PM Intern', status: 'Applied', date: '2024-05-18', studentName: 'Alex Johnson' },
  { id: '3', company: 'Meta', position: 'Data Science Intern', status: 'Rejected', date: '2024-05-10', studentName: 'Alex Johnson' },
  { id: '4', company: 'Amazon', position: 'Cloud Support Associate', status: 'Offered', date: '2024-05-20', studentName: 'Sarah Smith' },
  { id: '5', company: 'Netflix', position: 'Senior Frontend Dev', status: 'Screening', date: '2024-05-22', studentName: 'David Lee' },
];

export const MOCK_OPPORTUNITIES = [
  { id: '1', title: 'Frontend Developer', company: 'Vercel', location: 'Remote', type: 'Full-time', salary: '$120k - $150k', description: 'Experience with React and Next.js required.' },
  { id: '2', title: 'Backend Engineer', company: 'Supabase', location: 'Remote', type: 'Full-time', salary: '$130k - $160k', description: 'Proficiency in PostgreSQL and TypeScript.' },
  { id: '3', title: 'UX Designer', company: 'Airbnb', location: 'San Francisco', type: 'Contract', salary: '$100k - $130k', description: 'Design delightful experiences for travelers.' },
];
