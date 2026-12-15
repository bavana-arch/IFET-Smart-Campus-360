import React, { useState } from 'react';
import { Sparkles, X, Send, BookOpen, Compass, BarChart3, HelpCircle, Bot } from 'lucide-react';
import { apiRequest } from '../services/apiClient';
import { useAuth } from '../context/AuthContext';
import { StatusAlert } from './StatusAlert';

const MODES = [
  { id: 'college', label: 'College Assistant', icon: Bot, endpoint: '/api/ai/college-assistant' },
  { id: 'study', label: 'Study Assistant', icon: BookOpen, endpoint: '/api/ai/study-assistant' },
  { id: 'career', label: 'Career Guidance', icon: Compass, endpoint: '/api/ai/career-guidance' },
  { id: 'insights', label: 'Academic Insights', icon: BarChart3, endpoint: '/api/ai/academic-insights' },
  { id: 'faq', label: 'Smart FAQ', icon: HelpCircle, endpoint: '/api/ai/smart-faq' },
];

export function AiAssistantModal({ open, onClose }) {
  const { user } = useAuth();
  const [mode, setMode] = useState('college');
  const [prompt, setPrompt] = useState('');
  const [subject, setSubject] = useState('Computer Science & Engineering');
  const [interests, setInterests] = useState('');
  const [skills, setSkills] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Welcome to IFET Smart Campus 360 AI. Choose an assistant mode above to ask about departments, admissions, academic concepts, career guidance, or authorized academic insights.',
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const activeMode = MODES.find((m) => m.id === mode) || MODES[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'insights' && !user) {
      setError('Please sign in to Student, Faculty, or Admin Portal to analyze authorized academic data.');
      return;
    }

    let body = { prompt };
    let displayPrompt = prompt;

    if (mode === 'study') {
      if (!prompt.trim()) return;
      body = { prompt, subject };
    } else if (mode === 'career') {
      if (!interests.trim() && !skills.trim()) {
        setError('Enter your interests or skills for career guidance.');
        return;
      }
      body = {
        interests,
        skills,
        department: user?.department || 'Engineering',
      };
      displayPrompt = `Interests: ${interests || 'N/A'} | Skills: ${skills || 'N/A'}`;
    } else if (mode === 'insights') {
      body = { prompt: prompt.trim() || 'Analyze my authorized academic performance and suggest improvements.' };
      displayPrompt = body.prompt;
    } else if (!prompt.trim()) {
      return;
    }

    setMessages((prev) => [...prev, { role: 'user', text: displayPrompt }]);
    setLoading(true);
    try {
      const res = await apiRequest(activeMode.endpoint, {
        method: 'POST',
        body: JSON.stringify(body),
      });
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: res.reply,
          meta: res.configured === false ? 'Backend GEMINI_API_KEY not configured' : `Model: ${res.model}`,
        },
      ]);
      setPrompt('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-xl bg-white border-l border-slate-200 h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-[#F8FAFC]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#0F3D91]" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base text-[#0A224E]">IFET Smart Campus AI</h2>
              <p className="text-xs text-slate-500">Server-side Gemini API Proxy • Zero Exposed Keys</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-[#0A224E] hover:bg-slate-200/70"
            aria-label="Close AI assistant"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap gap-1.5 bg-[#EFF6FF]">
          {MODES.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMode(m.id);
                  setError('');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  mode === m.id
                    ? 'bg-[#0A224E] text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-blue-100/70 border border-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Conversation Feed */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#F8FAFC]">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-4 text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-[#0A224E] text-white ml-8 shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-800 mr-6 shadow-sm'
              }`}
            >
              {msg.text}
              {msg.meta && (
                <div className="mt-2 pt-2 border-t border-slate-200 text-[11px] text-[#0F3D91] font-medium">
                  {msg.meta}
                </div>
              )}
            </div>
          ))}
          <StatusAlert loading={loading ? 'Consulting Gemini AI via Spring Boot...' : false} error={error} />
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 bg-white space-y-3">
          {mode === 'study' && (
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject (e.g., Compiler Design, Machine Learning)"
              className="w-full rounded-xl bg-slate-50 border border-slate-300 px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F3D91]"
            />
          )}

          {mode === 'career' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                placeholder="Interests (e.g., Backend, AI, VLSI)"
                className="rounded-xl bg-slate-50 border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F3D91]"
              />
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="Skills (e.g., Java, Python, SQL)"
                className="rounded-xl bg-slate-50 border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F3D91]"
              />
            </div>
          ) : (
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                mode === 'insights'
                  ? 'Ask about your attendance, marks, or improvement plan...'
                  : 'Ask IFET Smart Campus AI...'
              }
              className="w-full rounded-xl bg-slate-50 border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F3D91]"
            />
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#0A224E] to-[#0F3D91] hover:from-[#0F3D91] hover:to-[#1E64D8] disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>Send to {activeMode.label}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
