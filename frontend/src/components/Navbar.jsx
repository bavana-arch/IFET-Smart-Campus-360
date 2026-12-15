import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Sparkles,
  LogIn,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { IfetLogo } from './IfetLogo';

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'Departments', to: '/departments' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Placements', to: '/placements' },
  { label: 'Events', to: '/events' },
  { label: 'Contact', to: '/contact' },
];

const MORE_CAMPUS_LINKS = [
  { label: 'Vision & Mission', to: '/vision-mission' },
  { label: 'Campus Facilities', to: '/facilities' },
  { label: 'Campus Life', to: '/campus-life' },
  { label: 'Smart Notice Board', to: '/notices' },
  { label: 'Digital Library', to: '/library' },
  { label: 'Alumni Network', to: '/alumni' },
  { label: 'Grievance Portal', to: '/grievance' },
  { label: 'Lost & Found', to: '/lost-found' },
  { label: 'Smart FAQ', to: '/faq' },
];

export function Navbar({ onOpenAi }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [portalMenuOpen, setPortalMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
      isActive
        ? 'text-[#0F3D91] bg-blue-50 ring-1 ring-blue-200'
        : 'text-slate-700 hover:text-[#0A224E] hover:bg-slate-100'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/90 backdrop-blur-xl shadow-sm">
      {/* Top Institutional Status Strip */}
      <div className="hidden lg:block bg-[#0A224E] text-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span>IFET College of Engineering (Autonomous) • Affiliated to Anna University</span>
            <span className="text-sky-300/60">|</span>
            <span className="text-amber-300 font-medium">
              NAAC Accredited • NBA Accredited Programs (CSE, ECE, EEE)
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span>
              TNEA Counselling Code: <strong className="text-white">1408</strong>
            </span>
            <span className="text-sky-300/60">|</span>
            <a href="mailto:college@ifet.ac.in" className="hover:text-sky-200 transition-colors">
              college@ifet.ac.in
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0 focus:outline-none">
          <IfetLogo size={42} />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
          {PRIMARY_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}

          {/* Campus Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCampusMenuOpen(true)}
            onMouseLeave={() => setCampusMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCampusMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0A224E] hover:bg-slate-100 transition-colors"
            >
              Campus <ChevronDown className="w-4 h-4" />
            </button>
            {campusMenuOpen && (
              <div className="absolute right-0 mt-1 w-56 bg-white rounded-xl p-2 shadow-xl border border-slate-200">
                {MORE_CAMPUS_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setCampusMenuOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-[#0A224E] hover:bg-blue-50 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenAi}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold text-[#0F3D91] bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-all"
          >
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>IFET AI</span>
          </button>

          {/* Portals Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setPortalMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0A224E] to-[#0F3D91] hover:from-[#0F3D91] hover:to-[#1E64D8] shadow-md transition-all"
            >
              <LogIn className="w-4 h-4" />
              <span>Campus Portals</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {portalMenuOpen && (
              <div className="absolute right-0 mt-2 w-60 bg-white rounded-xl p-2 shadow-xl border border-slate-200">
                <Link
                  to="/login?role=STUDENT"
                  onClick={() => setPortalMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-800 hover:bg-blue-50 transition-colors"
                >
                  <GraduationCap className="w-4 h-4 text-[#0F3D91]" />
                  <div>
                    <div className="font-semibold text-[#0A224E]">Student Portal</div>
                    <div className="text-xs text-slate-500">Attendance, Marks, AI Study</div>
                  </div>
                </Link>
                <Link
                  to="/login?role=FACULTY"
                  onClick={() => setPortalMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-800 hover:bg-blue-50 transition-colors"
                >
                  <Users className="w-4 h-4 text-amber-600" />
                  <div>
                    <div className="font-semibold text-[#0A224E]">Faculty Portal</div>
                    <div className="text-xs text-slate-500">Classes, Marks, Uploads</div>
                  </div>
                </Link>
                <Link
                  to="/login?role=ADMIN"
                  onClick={() => setPortalMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-800 hover:bg-blue-50 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <div>
                    <div className="font-semibold text-[#0A224E]">Admin Portal</div>
                    <div className="text-xs text-slate-500">Governance & Analytics</div>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="xl:hidden p-2 rounded-lg text-slate-700 hover:text-[#0A224E] hover:bg-slate-100"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 max-h-[82vh] overflow-y-auto shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {[...PRIMARY_LINKS, ...MORE_CAMPUS_LINKS].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAi?.();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0F3D91] bg-blue-50 border border-blue-200"
            >
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Open IFET AI Assistant</span>
            </button>
            <div className="grid grid-cols-3 gap-2">
              <Link
                to="/login?role=STUDENT"
                onClick={() => setMobileOpen(false)}
                className="text-center px-3 py-2 rounded-lg bg-[#0A224E] text-white text-xs font-semibold"
              >
                Student Login
              </Link>
              <Link
                to="/login?role=FACULTY"
                onClick={() => setMobileOpen(false)}
                className="text-center px-3 py-2 rounded-lg bg-amber-50 text-amber-900 text-xs font-semibold border border-amber-200"
              >
                Faculty Login
              </Link>
              <Link
                to="/login?role=ADMIN"
                onClick={() => setMobileOpen(false)}
                className="text-center px-3 py-2 rounded-lg bg-emerald-50 text-emerald-900 text-xs font-semibold border border-emerald-200"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
