
import React, { useState } from 'react';
import { architectResume } from '../../services/geminiService';
import { Wand2, Loader2, Sparkles, AlertCircle, Copy, Check } from 'lucide-react';

export const ResumeArchitect: React.FC = () => {
  const [resume, setResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleArchitect = async () => {
    if (!resume || !jobDescription) return;
    setIsLoading(true);
    try {
      const output = await architectResume(resume, jobDescription);
      setResult(output || '');
    } catch (error) {
      console.error('AI Error:', error);
      setResult('Failed to architect resume. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <Wand2 className="w-8 h-8 text-indigo-600" />
          Resume Architect
        </h1>
        <p className="text-gray-500 mt-1">Tailor your resume for any job description using advanced AI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Your Current Resume</label>
            <textarea
              className="w-full h-48 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm resize-none"
              placeholder="Paste your plain text resume here..."
              value={resume}
              onChange={(e) => setResume(e.target.value)}
            />
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Target Job Description</label>
            <textarea
              className="w-full h-48 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm resize-none"
              placeholder="Paste the job requirements and description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>

          <button
            onClick={handleArchitect}
            disabled={isLoading || !resume || !jobDescription}
            className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Architecting...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" /> Tailor My Resume
              </>
            )}
          </button>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6 shadow-2xl overflow-auto border border-slate-800 relative min-h-[500px]">
          {isLoading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 space-y-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-500/20 rounded-full animate-ping"></div>
                <div className="absolute inset-0 w-16 h-16 border-t-4 border-indigo-500 rounded-full animate-spin"></div>
              </div>
              <p className="font-medium animate-pulse">Analyzing matches and generating suggestions...</p>
            </div>
          ) : result ? (
            <div className="prose prose-invert max-w-none prose-sm text-slate-300">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-800">
                <span className="text-indigo-400 font-bold tracking-wider text-xs uppercase">AI Architecture Result</span>
                <button 
                  onClick={handleCopy}
                  className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="whitespace-pre-wrap">{result}</div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center px-8">
              <AlertCircle className="w-12 h-12 mb-4 opacity-20" />
              <h3 className="text-lg font-medium text-slate-300 mb-2">Ready to Architect</h3>
              <p className="text-sm">Enter your details on the left and our AI will generate optimized content for your target role.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
