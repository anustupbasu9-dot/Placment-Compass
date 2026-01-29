
import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginForm } from './components/Auth/LoginForm';
import { Sidebar } from './components/Layout/Sidebar';
import { AdminDashboard } from './components/Dashboard/AdminDashboard';
import { ApplicationsTable } from './components/Applications/ApplicationsTable';
import { ResumeArchitect } from './components/Student/ResumeArchitect';
import { AIOracle } from './components/Student/AIOracle';
import { PageType } from './types';
import { Compass } from 'lucide-react';

const DashboardContent: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        
        <LoginForm />
      </div>
    );
  }

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        if (user?.role === 'admin' || user?.role === 'faculty') {
          return <AdminDashboard />;
        }
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Welcome, {user?.name}!</h1>
                <p className="text-gray-500 mt-2 text-lg">Student Dashboard — Accelerate your career journey with AI tools.</p>
              </div>
              <div className="hidden lg:block">
                 <div className="w-32 h-32 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 animate-pulse">
                    <Compass className="w-16 h-16" />
                 </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl shadow-indigo-100">
                  <h3 className="text-xl font-bold mb-2">Next Steps</h3>
                  <p className="text-indigo-100 mb-4">You have 2 upcoming interviews this week. Ready to practice?</p>
                  <button 
                    onClick={() => setCurrentPage('ai-oracle')}
                    className="px-4 py-2 bg-white text-indigo-600 rounded-lg text-sm font-bold hover:bg-indigo-50"
                  >
                    Start Mock Interview
                  </button>
               </div>
               <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Resume Score</h3>
                  <div className="flex items-end gap-3">
                    <span className="text-5xl font-black text-emerald-500">82</span>
                    <span className="text-gray-400 mb-1 font-medium">/ 100</span>
                  </div>
                  <p className="text-gray-500 mt-2 text-sm italic">"Try tailoring your skills to 'Senior Dev' roles for a better match."</p>
               </div>
            </div>
          </div>
        );
      case 'applications':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {user?.role === 'student' ? 'My Applications' : 'Applications Management'}
              </h1>
              <p className="text-gray-500">
                {user?.role === 'student' 
                  ? 'Real-time status tracking for your professional pursuits' 
                  : 'Holistic oversight of student placement progress'
                }
              </p>
            </div>
            <ApplicationsTable />
          </div>
        );
      case 'opportunities':
        return (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
             <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                <Compass className="w-10 h-10" />
             </div>
             <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Opportunities</h1>
             <p className="text-gray-500 mb-8 max-w-md mx-auto">Discover AI-curated opportunities matching your unique profile and career goals.</p>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1,2,3].map(i => (
                  <div key={i} className="h-40 bg-gray-50 rounded-xl border border-dashed border-gray-300 animate-pulse"></div>
                ))}
             </div>
          </div>
        );
      case 'resume-architect':
        return <ResumeArchitect />;
      case 'ai-oracle':
        return <AIOracle />;
      case 'achievements':
        return (
          <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Milestones & Achievements</h1>
            <div className="space-y-4">
              {[
                { title: 'Top 5% Resume', date: 'Oct 2023', score: 'A+' },
                { title: 'Certification: AWS Cloud', date: 'Dec 2023', score: 'Verified' },
                { title: 'Problem Solver Gold', date: 'Jan 2024', score: '500+ solved' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold">{i+1}</div>
                    <div>
                      <h4 className="font-bold text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.date}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase">{item.score}</span>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Module Under Construction</h1>
            <p className="text-gray-500">We are architecting this page. Stay tuned!</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 w-full">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="flex-1 overflow-auto">
        <div className="p-4 sm:p-8 md:p-12 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <DashboardContent />
    </AuthProvider>
  );
};

export default App;
