
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { ShieldCheck, User, Users, GraduationCap } from 'lucide-react';

export const LoginForm: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('student');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      login(email, role);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-xl mb-4 text-white shadow-lg">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">PlacementCompass AI</h1>
        <p className="text-gray-500 mt-2">Sign in to your career dashboard</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'student', label: 'Student', icon: <GraduationCap className="w-4 h-4" /> },
              { id: 'faculty', label: 'Faculty', icon: <Users className="w-4 h-4" /> },
              { id: 'admin', label: 'Admin', icon: <User className="w-4 h-4" /> },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setRole(item.id as UserRole)}
                className={`flex flex-col items-center justify-center p-3 rounded-lg border text-sm transition-all ${
                  role === item.id 
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-semibold ring-2 ring-indigo-200' 
                    : 'border-gray-200 text-gray-600 hover:border-indigo-300 hover:bg-gray-50'
                }`}
              >
                {item.icon}
                <span className="mt-1">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            placeholder="name@university.edu"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transform transition-active active:scale-[0.98] shadow-lg shadow-indigo-200"
        >
          Sign In
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-gray-500">
        Need help? Contact <a href="#" className="text-indigo-600 hover:underline">Support Office</a>
      </p>
    </div>
  );
};
