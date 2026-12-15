import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BrainCircuit,
  Building2,
  Calendar,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  Layers,
  MapPin,
  Radio,
  ShieldCheck,
  Sparkles,
  Zap,
  Atom,
  Briefcase,
  Cog,
  Users,
  BookOpen,
  TrendingUp,
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import {
  DEPARTMENTS_CATALOG,
  INSTITUTION_INFO,
  PLACEMENT_HIGHLIGHTS_DEMO,
  SAMPLE_EVENTS_PREVIEW,
} from '../data/institutionData';

const ICON_MAP = {
  Cpu,
  BrainCircuit,
  Sparkles,
  Globe,
  Radio,
  Zap,
  Cog,
  Building2,
  Atom,
  Briefcase,
};

export function HomePage({ onOpenAi }) {
  const [deptFilter, setDeptFilter] = useState('ALL');

  const filteredDepartments = DEPARTMENTS_CATALOG.filter((dept) => {
    if (deptFilter === 'ALL') return true;
    if (deptFilter === 'NBA') return dept.accreditation === 'NBA Accredited';
    if (deptFilter === 'AI_COMPUTING') return ['CSE', 'AI & DS', 'AI & ML', 'IT'].includes(dept.code);
    if (deptFilter === 'CORE') return ['ECE', 'EEE', 'MECH', 'CIVIL'].includes(dept.code);
    return true;
  });

  return (
    <div className="relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/4 w-[540px] h-[540px] rounded-full bg-[#1E64D8]/20 blur-[140px]" />
      <div className="pointer-events-none absolute top-96 -right-32 w-[460px] h-[460px] rounded-full bg-cyan-500/15 blur-[130px]" />

      {/* 1. HERO SECTION */}
      <section className="relative tech-grid-bg border-b border-sky-400/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-sky-500/10 px-4 py-1.5 text-xs font-semibold text-sky-300 ring-1 ring-sky-400/30">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>IFET SMART CAMPUS 360 • EST. {INSTITUTION_INFO.establishedYear}</span>
                <span className="text-slate-500">•</span>
                <span className="text-amber-300">TNEA Code: {INSTITUTION_INFO.counsellingCode}</span>
              </div>

              <h1 className="font-display font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-white">
                Engineering Excellence Meets{' '}
                <span className="text-gradient-ifet">AI-Powered Campus Intelligence</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Welcome to <strong className="text-white">{INSTITUTION_INFO.name}</strong> ({INSTITUTION_INFO.status}),
                Villupuram. Managed by the {INSTITUTION_INFO.trust} and {INSTITUTION_INFO.affiliation} — uniting
                academics, portals, and Gemini-powered campus intelligence in one unified platform.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#0F3D91] to-[#1E64D8] hover:from-[#1852BC] hover:to-[#2A78F4] ring-1 ring-sky-300/30 shadow-glow transition-all"
                >
                  <span>Admission Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-100 glass-panel hover:border-sky-400/50 transition-all"
                >
                  <GraduationCap className="w-4 h-4 text-sky-400" />
                  <span>Student / Faculty / Admin Portal</span>
                </Link>

                <button
                  type="button"
                  onClick={onOpenAi}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-amber-200 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/30 transition-all"
                >
                  <BrainCircuit className="w-4 h-4 text-amber-300" />
                  <span>Ask IFET AI</span>
                </button>
              </div>

              {/* Verified Institutional Credentials Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4">
                {INSTITUTION_INFO.accreditations.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 text-xs sm:text-sm text-slate-200"
                  >
                    <Award className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Smart Campus Command Card */}
            <div className="lg:col-span-5">
              <GlassCard className="p-6 sm:p-7 relative overflow-hidden" hover={false}>
                <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-sky-500/20 blur-3xl pointer-events-none" />
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-sky-400 font-semibold">
                      Unified Digital Campus
                    </p>
                    <h2 className="font-display font-bold text-xl text-white mt-0.5">
                      Smart Campus 360 Hub
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Platform Ready
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      title: 'Student Portal',
                      desc: 'Attendance, Internal Marks, Results, Timetable & AI Study',
                      to: '/login?role=STUDENT',
                      icon: GraduationCap,
                      color: 'text-sky-400',
                    },
                    {
                      title: 'Faculty Portal',
                      desc: 'Attendance Entry, Marks, Study Materials & Reports',
                      to: '/login?role=FACULTY',
                      icon: Users,
                      color: 'text-amber-300',
                    },
                    {
                      title: 'Admin Governance',
                      desc: 'Departments, Admissions, Fees, Notices & Analytics',
                      to: '/login?role=ADMIN',
                      icon: ShieldCheck,
                      color: 'text-emerald-400',
                    },
                    {
                      title: 'Digital Library & Notices',
                      desc: 'E-Resources, Smart Notice Board, Events & Grievances',
                      to: '/notices',
                      icon: BookOpen,
                      color: 'text-cyan-300',
                    },
                  ].map((card) => {
                    const Icon = card.icon;
                    return (
                      <Link
                        key={card.title}
                        to={card.to}
                        className="group rounded-xl bg-white/[0.04] hover:bg-sky-500/10 border border-white/10 hover:border-sky-400/40 p-4 transition-all"
                      >
                        <Icon className={`w-5 h-5 ${card.color} mb-2.5`} />
                        <div className="font-semibold text-sm text-white group-hover:text-sky-200 flex items-center justify-between">
                          <span>{card.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{card.desc}</p>
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    IFET Nagar, Villupuram — 605108
                  </span>
                  <Link to="/contact" className="text-sky-300 hover:underline font-medium">
                    Campus Map & Contact →
                  </Link>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT IFET & VISION / MISSION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <GlassCard className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between" hover={false}>
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
                <Compass className="w-4 h-4" />
                <span>About IFET</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Legacy of Technical Education Since {INSTITUTION_INFO.establishedYear}
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Founded in {INSTITUTION_INFO.establishedYear} by eminent industrialists and supportive NRIs under the{' '}
                <strong className="text-white">{INSTITUTION_INFO.trust}</strong>, IFET College of Engineering has grown into a
                UGC-granted <strong className="text-sky-300">Autonomous Institution</strong> affiliated with Anna University,
                Chennai.
              </p>
              <p className="text-slate-400 leading-relaxed text-sm">
                Located at IFET Nagar, Gangarampalayam in Villupuram District, Tamil Nadu, the institution combines
                outcome-based autonomous curricula, NAAC institutional accreditation, and NBA-accredited core engineering
                programs with modern research and digital governance.
              </p>
            </div>

            <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-sky-300 hover:text-sky-200"
              >
                <span>Explore Full Institutional Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/vision-mission"
                className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200"
              >
                <span>Vision & Mission</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </GlassCard>

          <GlassCard className="lg:col-span-6 p-7 sm:p-9 space-y-6" hover={false}>
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-300">
                <Layers className="w-4 h-4" />
                <span>Institutional Vision</span>
              </span>
              <blockquote className="mt-3 text-base sm:text-lg font-medium text-white leading-relaxed border-l-2 border-amber-400 pl-4">
                “{INSTITUTION_INFO.vision}”
              </blockquote>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-sky-400 mb-3">
                Core Mission Pillars
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {INSTITUTION_INFO.mission.slice(0, 4).map((point, index) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-[11px] font-bold text-sky-300 ring-1 ring-sky-400/30">
                      {index + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* 3. DEPARTMENT CARDS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Academic Departments
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-1">
              Autonomous UG, PG & Foundation Programs
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Explore engineering, emerging AI specializations, foundational sciences, and management studies designed
              under IFET’s outcome-based autonomous framework.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { key: 'ALL', label: 'All (10)' },
              { key: 'AI_COMPUTING', label: 'Computing & AI' },
              { key: 'CORE', label: 'Core Engineering' },
              { key: 'NBA', label: 'NBA Accredited' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setDeptFilter(tab.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  deptFilter === tab.key
                    ? 'bg-sky-500/25 text-sky-200 ring-1 ring-sky-400/50'
                    : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredDepartments.map((dept) => {
            const Icon = ICON_MAP[dept.iconName] || Cpu;
            return (
              <GlassCard key={dept.code} className="p-6 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${dept.accent} border border-white/10 flex items-center justify-center text-sky-300`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                        dept.accreditation === 'NBA Accredited'
                          ? 'bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30'
                          : 'bg-sky-500/10 text-sky-300 ring-1 ring-sky-400/20'
                      }`}
                    >
                      {dept.accreditation}
                    </span>
                  </div>

                  <div className="text-xs font-mono text-sky-400 font-semibold">
                    {dept.degree} • {dept.code}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mt-1 group-hover:text-sky-200 transition-colors">
                    {dept.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-2.5 leading-relaxed">
                    {dept.focus}
                  </p>
                </div>

                <Link
                  to={`/departments?code=${encodeURIComponent(dept.code)}`}
                  className="mt-5 pt-4 border-t border-white/10 inline-flex items-center justify-between text-xs font-semibold text-sky-300 group-hover:text-sky-200"
                >
                  <span>Curriculum & Labs</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* 4. PLACEMENT HIGHLIGHTS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <GlassCard className="p-7 sm:p-10 relative overflow-hidden" hover={false}>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-300">
                <TrendingUp className="w-4 h-4" />
                <span>Training & Placement Cell</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
                Placement Readiness & Career Pathways
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-200 ring-1 ring-amber-400/30">
                Sample Demo Metrics — No Invented Statistics
              </span>
              <Link
                to="/placements"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:underline"
              >
                <span>Open Placement Portal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <p className="text-xs text-slate-400 mb-6 bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5">
            {PLACEMENT_HIGHLIGHTS_DEMO.notice}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {PLACEMENT_HIGHLIGHTS_DEMO.pillars.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white/[0.04] border border-white/10 p-5 space-y-2"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{item.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      item.verified
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {item.verified ? 'Verified Contact' : 'Placeholder'}
                  </span>
                </div>
                <div className="font-display font-bold text-lg text-white break-words">
                  {item.value}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLACEMENT_HIGHLIGHTS_DEMO.sampleTracks.map((track) => (
              <div
                key={track.role}
                className="rounded-xl bg-[#071128]/80 border border-sky-400/15 p-5"
              >
                <h3 className="font-semibold text-white text-sm">{track.role}</h3>
                <p className="text-xs text-slate-400 mt-1.5">{track.focus}</p>
                <p className="text-[11px] font-mono text-sky-300 mt-3">{track.departments}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      {/* 5. EVENTS & ACTIVITIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Campus Pulse
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
              Events, Workshops & Activities
            </h2>
          </div>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-300 hover:text-sky-200"
          >
            <span>View All & Register</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SAMPLE_EVENTS_PREVIEW.map((evt) => (
            <GlassCard key={evt.id} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/25">
                    {evt.category}
                  </span>
                  <span className="text-[11px] font-medium text-amber-300/90">Sample Demo</span>
                </div>
                <h3 className="font-display font-bold text-lg text-white">{evt.title}</h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">{evt.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 space-y-1.5 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-sky-400" />
                  <span>{evt.dateLabel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-300" />
                  <span>{evt.venue}</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
