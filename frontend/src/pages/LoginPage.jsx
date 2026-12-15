import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { GraduationCap, Lock, ShieldCheck, Users } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { StatusAlert } from '../components/StatusAlert';
import { useAuth } from '../context/AuthContext';

const ROLES = [
  { id: 'STUDENT', label: 'Student Portal', icon: GraduationCap, demoEmail: 'student.demo@ifet.ac.in' },
  { id: 'FACULTY', label: 'Faculty Portal', icon: Users, demoEmail: 'faculty.demo@ifet.ac.in' },
  { id: 'ADMIN', label: 'Admin Portal', icon: ShieldCheck, demoEmail: 'admin.demo@ifet.ac.in' },
];

export function LoginPage() {
  const [searchParams] = useSearchParams();
  const initialRole = (searchParams.get('role') || 'STUDENT').toUpperCase();
  const [role, setRole] = useState(['STUDENT', 'FACULTY', 'ADMIN'].includes(initialRole) ? initialRole : 'STUDENT');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate(`/portal/${user.role.toLowerCase()}`, { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const loggedUser = await login({ email, password, role });
      navigate(`/portal/${loggedUser.role.toLowerCase()}`);
    } catch (err) {
      setError(err.message);
    }
  };

  const fillDemo = (demoRole, demoEmail) => {
    setRole(demoRole);
    setEmail(demoEmail);
    setPassword('Ifet@2026');
    setError('');
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-16">
      <GlassCard className="p-7 sm:p-9 space-y-6 bg-white" hover={false}>
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#0A224E] mx-auto flex items-center justify-center shadow-md">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#0A224E]">
            IFET Smart Campus 360 Login
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Role-based JWT authentication via Spring Security & MySQL
          </p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-3 gap-2">
          {ROLES.map((r) => {
            const Icon = r.icon;
            const active = role === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id)}
                className={`p-3 rounded-xl text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                  active
                    ? 'bg-[#0A224E] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:text-[#0A224E] hover:bg-blue-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{r.id}</span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Institutional Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g., student.demo@ifet.ac.in"
              className="w-full rounded-xl bg-slate-50 border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F3D91]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-xl bg-slate-50 border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F3D91]"
            />
          </div>

          <StatusAlert loading={loading ? 'Authenticating with Spring Security...' : false} error={error} />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#0A224E] to-[#0F3D91] hover:from-[#0F3D91] hover:to-[#1E64D8] shadow-md disabled:opacity-50"
          >
            Sign In to {role} Portal
          </button>
        </form>

        {/* Sample Demonstration Accounts Helper */}
        <div className="pt-4 border-t border-slate-200 space-y-2.5">
          <p className="text-[11px] uppercase tracking-wider font-bold text-amber-700">
            Sample Demonstration Accounts (Password: Ifet@2026)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => fillDemo(r.id, r.demoEmail)}
                className="px-3 py-2 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200 text-left text-[11px] text-slate-700"
              >
                <div className="font-semibold text-[#0A224E]">Fill {r.id}</div>
                <div className="truncate text-slate-500">{r.demoEmail}</div>
              </button>
            ))}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
