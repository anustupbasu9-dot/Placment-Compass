
export type UserRole = 'student' | 'admin' | 'faculty';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Application {
  id: string;
  company: string;
  position: string;
  status: 'Applied' | 'Screening' | 'Interview' | 'Offered' | 'Rejected';
  date: string;
  studentName: string;
}

export interface JobOpportunity {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  description: string;
}

export type PageType = 
  | 'dashboard' 
  | 'applications' 
  | 'opportunities' 
  | 'students' 
  | 'drives' 
  | 'reports' 
  | 'notifications' 
  | 'profile' 
  | 'resume-builder' 
  | 'resume-architect' 
  | 'ai-oracle' 
  | 'achievements' 
  | 'settings';
