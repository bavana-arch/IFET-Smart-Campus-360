import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GlassCard } from '../components/GlassCard';
import { StatusAlert } from '../components/StatusAlert';
import { apiRequest } from '../services/apiClient';
import {
  DEPARTMENTS_CATALOG,
  INSTITUTION_INFO,
  PLACEMENT_HIGHLIGHTS_DEMO,
} from '../data/institutionData';

export function AboutPage() {
  return (
    <div>
      <PageHeader
        badge="About IFET"
        title="IFET College of Engineering (Autonomous)"
        subtitle={`Founded in ${INSTITUTION_INFO.establishedYear} by the ${INSTITUTION_INFO.trust}, dedicated to engineering excellence, ethical values, and industry-aligned autonomous education in Villupuram, Tamil Nadu.`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <GlassCard className="lg:col-span-2 p-7 space-y-4" hover={false}>
            <h2 className="font-display font-bold text-2xl text-white">Institutional Heritage & Governance</h2>
            <p className="text-slate-300 leading-relaxed">
              {INSTITUTION_INFO.name} was established in {INSTITUTION_INFO.establishedYear} by eminent industrialists and
              Non-Resident Indians under the {INSTITUTION_INFO.trust}. Situated at {INSTITUTION_INFO.location.fullAddress},
              the institution holds UGC-conferred <strong className="text-sky-300">Autonomous Status</strong> and is{' '}
              {INSTITUTION_INFO.affiliation}.
            </p>
            <p className="text-slate-400 leading-relaxed text-sm">
              Autonomous governance empowers IFET to continuously update syllabi, integrate emerging technologies such as
              Artificial Intelligence, Cloud Systems, Cyber Security, and Embedded IoT, and conduct transparent outcome-based
              evaluations.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <div className="text-xs text-sky-400 font-semibold uppercase">TNEA Counselling Code</div>
                <div className="font-display font-bold text-2xl text-white mt-1">{INSTITUTION_INFO.counsellingCode}</div>
              </div>
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <div className="text-xs text-amber-300 font-semibold uppercase">Founded</div>
                <div className="font-display font-bold text-2xl text-white mt-1">{INSTITUTION_INFO.establishedYear}</div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-7 space-y-4" hover={false}>
            <h3 className="font-display font-bold text-xl text-white">Accreditations & Recognition</h3>
            <ul className="space-y-3">
              {INSTITUTION_INFO.accreditations.map((acc) => (
                <li key={acc} className="flex items-start gap-3 text-sm text-slate-200">
                  <Award className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <span>{acc}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-white/10 text-xs text-slate-400">
              Note: Verified institutional profile details are shown here. Specific leadership/faculty directories can be
              updated directly via the Admin Portal.
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

export function VisionMissionPage() {
  return (
    <div>
      <PageHeader
        badge="Guiding Philosophy"
        title="Vision & Mission"
        subtitle="Official institutional vision and mission commitments of IFET College of Engineering (Autonomous)."
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <GlassCard className="p-8 border-amber-400/30" hover={false}>
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">Our Vision</span>
          <blockquote className="mt-3 font-display font-bold text-2xl sm:text-3xl text-white leading-snug">
            “{INSTITUTION_INFO.vision}”
          </blockquote>
        </GlassCard>

        <GlassCard className="p-8 space-y-5" hover={false}>
          <span className="text-xs font-semibold uppercase tracking-widest text-sky-400">Our Mission</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INSTITUTION_INFO.mission.map((item, idx) => (
              <div key={item} className="rounded-xl bg-white/[0.04] border border-white/10 p-5 flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-300 font-bold flex items-center justify-center shrink-0">
                  M{idx + 1}
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

export function AcademicsPage() {
  const regulations = [
    {
      title: 'Outcome-Based Autonomous Curriculum',
      desc: 'Continuous internal assessment (CIA-1, CIA-2, Model Exam, Assignments) paired with End-Semester Autonomous Examinations.',
    },
    {
      title: 'Choice Based Credit System (CBCS)',
      desc: 'Flexible open electives, professional electives, industry-certified credit courses, and project-based learning.',
    },
    {
      title: 'Academic Calendar & Digital Tracking',
      desc: 'Students track attendance, internal marks, examination grades, and downloadable study resources inside the Student Portal.',
    },
  ];

  return (
    <div>
      <PageHeader
        badge="Academics"
        title="Autonomous Academic Framework"
        subtitle={`${INSTITUTION_INFO.status} • ${INSTITUTION_INFO.affiliation}`}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {regulations.map((reg) => (
            <GlassCard key={reg.title} className="p-6 space-y-3">
              <BookOpen className="w-6 h-6 text-sky-400" />
              <h2 className="font-display font-bold text-lg text-white">{reg.title}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{reg.desc}</p>
            </GlassCard>
          ))}
        </div>

        <GlassCard className="p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4" hover={false}>
          <div>
            <h3 className="font-display font-bold text-xl text-white">Access Semester Timetable, Marks & Study Materials</h3>
            <p className="text-sm text-slate-400 mt-1">
              Sign in with your IFET Student or Faculty credentials to view live MySQL academic records.
            </p>
          </div>
          <Link
            to="/login?role=STUDENT"
            className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#0F3D91] to-[#1E64D8]"
          >
            Open Student Portal
          </Link>
        </GlassCard>
      </div>
    </div>
  );
}

export function DepartmentsPage() {
  const [searchParams] = useSearchParams();
  const selectedCode = searchParams.get('code');
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [backendNotice, setBackendNotice] = useState('');

  useEffect(() => {
    apiRequest('/api/public/departments')
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setDepartments(data);
        } else {
          setDepartments(DEPARTMENTS_CATALOG);
        }
      })
      .catch(() => {
        setDepartments(DEPARTMENTS_CATALOG);
        setBackendNotice('Showing verified static department catalog (start Spring Boot backend for live DB records).');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader
        badge="Departments"
        title="Engineering, Computing & Management"
        subtitle="Explore all 10 academic departments at IFET College of Engineering (Autonomous), Villupuram."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <StatusAlert loading={loading ? 'Loading departments...' : false} />
        {backendNotice && (
          <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 px-4 py-2.5 text-xs text-amber-200">
            {backendNotice}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {departments.map((dept) => {
            const isHighlighted = selectedCode && dept.code?.toLowerCase() === selectedCode.toLowerCase();
            return (
              <GlassCard
                key={dept.code}
                className={`p-6 space-y-3 ${isHighlighted ? 'ring-2 ring-sky-400 shadow-glow' : ''}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-sky-400">
                    {dept.degree} • {dept.code}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-200">
                    {dept.accreditation}
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl text-white">{dept.name}</h2>
                <p className="text-sm text-slate-300 leading-relaxed">{dept.description || dept.focus}</p>
                {dept.labsSummary && (
                  <p className="text-xs text-slate-400">
                    <strong className="text-slate-200">Key Labs:</strong> {dept.labsSummary}
                  </p>
                )}
                {dept.hodName && (
                  <p className="text-xs text-amber-300/90">
                    HOD: {dept.hodName} {dept.intakeCapacity > 0 ? `• Sample Intake: ${dept.intakeCapacity}` : ''}
                  </p>
                )}
              </GlassCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function AdmissionsPage() {
  const [form, setForm] = useState({
    applicantName: '',
    email: '',
    phone: '',
    preferredDepartment: 'CSE',
    qualification: 'HSC / 12th Standard',
    cutoffOrScore: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await apiRequest('/api/public/admissions', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setSuccess(`${res.message} Reference Enquiry ID: #${res.enquiryId}`);
      setForm({
        applicantName: '',
        email: '',
        phone: '',
        preferredDepartment: 'CSE',
        qualification: 'HSC / 12th Standard',
        cutoffOrScore: '',
        message: '',
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        badge={`TNEA Counselling Code: ${INSTITUTION_INFO.counsellingCode}`}
        title="Admissions & Online Enquiry"
        subtitle="Submit an online admission enquiry directly to the IFET Admissions Cell database."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <GlassCard className="p-6 space-y-4" hover={false}>
            <h2 className="font-display font-bold text-xl text-white">Programs Open for Enquiry</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400" /> B.E. / B.Tech. (4-Year UG Autonomous)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400" /> Lateral Entry B.E. / B.Tech. (Diploma)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400" /> M.B.A. (Postgraduate Management Studies)
              </li>
            </ul>
            <div className="pt-4 border-t border-white/10 text-xs text-slate-400 space-y-1.5">
              <div>Official Helpline: {INSTITUTION_INFO.contact.phones.join(' | ')}</div>
              <div>Email: {INSTITUTION_INFO.contact.emails.general}</div>
              <div>Note: Exact fee structures and scholarships are confirmed by the Admissions Office.</div>
            </div>
          </GlassCard>
        </div>

        <GlassCard className="lg:col-span-7 p-7" hover={false}>
          <h2 className="font-display font-bold text-2xl text-white mb-5">Online Admission Enquiry Form</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                required
                type="text"
                value={form.applicantName}
                onChange={(e) => setForm({ ...form, applicantName: e.target.value })}
                placeholder="Applicant Full Name *"
                className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email Address *"
                className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Mobile Number *"
                className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
              <select
                value={form.preferredDepartment}
                onChange={(e) => setForm({ ...form, preferredDepartment: e.target.value })}
                className="rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
              >
                {DEPARTMENTS_CATALOG.filter((d) => d.code !== 'S&H').map((d) => (
                  <option key={d.code} value={d.code}>
                    {d.degree} {d.name} ({d.code})
                  </option>
                ))}
              </select>
              <input
                required
                type="text"
                value={form.qualification}
                onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                placeholder="Qualification (e.g., 12th / Diploma / UG)"
                className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
              <input
                type="text"
                value={form.cutoffOrScore}
                onChange={(e) => setForm({ ...form, cutoffOrScore: e.target.value })}
                placeholder="TNEA Cutoff / Score (Optional)"
                className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
            </div>

            <textarea
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Any specific questions about admissions, hostel, or transport..."
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
            />

            <StatusAlert loading={loading ? 'Submitting enquiry to MySQL...' : false} error={error} success={success} />

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#0F3D91] to-[#1E64D8] hover:from-[#164EB3] hover:to-[#2874F0] disabled:opacity-50"
            >
              Submit Admission Enquiry
            </button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}

export function PlacementsPage({ onOpenAi }) {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/api/public/placements')
      .then(setDrives)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader
        badge="Training & Placement Cell"
        title="Placement & Internship Portal"
        subtitle={`Contact Placement Cell: ${INSTITUTION_INFO.contact.emails.placement} | Recruitment: ${INSTITUTION_INFO.contact.emails.recruitment}`}
        action={
          <button
            type="button"
            onClick={onOpenAi}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-amber-500/15 text-amber-200 border border-amber-400/30"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Career Guidance</span>
          </button>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 px-4 py-3 text-xs text-amber-200">
          {PLACEMENT_HIGHLIGHTS_DEMO.notice}
        </div>

        <StatusAlert loading={loading ? 'Loading placement drives...' : false} error={error} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {drives.map((d) => (
            <GlassCard key={d.id} className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-300">
                  {d.internship ? 'Internship' : 'Full-Time Drive'}
                </span>
                <span className="text-xs text-slate-400">{d.driveDate}</span>
              </div>
              <h2 className="font-display font-bold text-lg text-white">{d.roleTitle}</h2>
              <p className="text-sm font-semibold text-amber-300">{d.companyName}</p>
              <p className="text-xs text-slate-300">{d.description}</p>
              <div className="pt-3 border-t border-white/10 text-xs text-slate-400 space-y-1">
                <div>Package / Stipend: <strong className="text-white">{d.packageLpa}</strong></div>
                <div>Eligible: {d.eligibleDepartments} (Min CGPA: {d.minCgpa})</div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FacilitiesPage() {
  const facilities = [
    { icon: FlaskConical, title: 'Department Laboratories & Innovation Centres', desc: 'Dedicated labs for Computing, AI & Data Science, VLSI, Embedded IoT, Power Electronics, CAD/CAM, and Structural Testing.' },
    { icon: BookOpen, title: 'Central & Digital Library', desc: 'Physical reference collections combined with Smart Campus Digital Library catalog search and academic e-resources.' },
    { icon: Wifi, title: 'Smart Classrooms & Campus Network', desc: 'ICT-enabled lecture halls, seminar auditoriums, and campus-wide digital connectivity.' },
    { icon: Building2, title: 'Hostels, Dining & Campus Transport', desc: 'Residential hostel facilities and college bus routes serving Villupuram and surrounding regions.' },
    { icon: Cpu, title: 'Computing & AI Studios', desc: 'Modern workstations supporting software engineering, simulation, and applied machine learning projects.' },
    { icon: HeartHandshake, title: 'Student Support & Wellness', desc: 'Counselling, NSS/NCC outreach, grievance redressal, and career mentoring facilities.' },
  ];

  return (
    <div>
      <PageHeader
        badge="Infrastructure"
        title="Campus Facilities"
        subtitle="State-of-the-art learning infrastructure at IFET Nagar, Gangarampalayam, Villupuram."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {facilities.map((f) => {
          const Icon = f.icon;
          return (
            <GlassCard key={f.title} className="p-6 space-y-3">
              <Icon className="w-7 h-7 text-sky-400" />
              <h2 className="font-display font-bold text-lg text-white">{f.title}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{f.desc}</p>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}

export function CampusLifePage() {
  const clubs = [
    'Technical Coding & AI Innovation Clubs',
    'IEEE / ISTE / CSI Student Chapters (Autonomous Activities)',
    'National Service Scheme (NSS) & Social Outreach',
    'Entrepreneurship & Startup Cell',
    'Sports, Athletics & Cultural Associations',
    'Alumni Mentorship & Peer Learning Circles',
  ];

  return (
    <div>
      <PageHeader
        badge="Student Experience"
        title="Campus Life at IFET"
        subtitle="Holistic student development combining technical societies, leadership, entrepreneurship, and cultural vibrancy."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {clubs.map((c) => (
          <GlassCard key={c} className="p-6 flex items-start gap-3">
            <GraduationCap className="w-6 h-6 text-amber-300 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display font-bold text-base text-white">{c}</h2>
              <p className="text-xs text-slate-400 mt-1.5">
                Active student participation coordinated with faculty advisors and campus event portals.
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [regForm, setRegForm] = useState({ participantName: '', participantEmail: '', departmentCode: 'CSE' });
  const [regStatus, setRegStatus] = useState({ loading: false, error: '', success: '' });

  useEffect(() => {
    apiRequest('/api/public/events')
      .then(setEvents)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegStatus({ loading: true, error: '', success: '' });
    try {
      const res = await apiRequest(`/api/public/events/${selectedEvent.id}/register`, {
        method: 'POST',
        body: JSON.stringify(regForm),
      });
      setRegStatus({ loading: false, error: '', success: `${res.message} (ID #${res.registrationId})` });
      setRegForm({ participantName: '', participantEmail: '', departmentCode: 'CSE' });
    } catch (err) {
      setRegStatus({ loading: false, error: err.message, success: '' });
    }
  };

  return (
    <div>
      <PageHeader
        badge="Events & Activities"
        title="Campus Events & Online Registration"
        subtitle="Register directly for technical symposiums, workshops, and career conclaves."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <StatusAlert loading={loading ? 'Loading events...' : false} error={error} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((evt) => (
            <GlassCard key={evt.id} className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-300">
                    {evt.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {evt.eventDate}
                  </span>
                </div>
                <h2 className="font-display font-bold text-lg text-white">{evt.title}</h2>
                <p className="text-sm text-slate-300">{evt.description}</p>
                <div className="text-xs text-slate-400">
                  Venue: {evt.venue} • Organizer: {evt.organizer}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedEvent(evt);
                  setRegStatus({ loading: false, error: '', success: '' });
                }}
                className="w-full py-2.5 rounded-xl font-semibold text-xs text-white bg-[#0F3D91] hover:bg-[#1E64D8] transition-colors"
              >
                Register Now
              </button>
            </GlassCard>
          ))}
        </div>

        {selectedEvent && (
          <GlassCard className="p-6 max-w-xl mx-auto border-sky-400/40" hover={false}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg text-white">Register: {selectedEvent.title}</h3>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="text-xs text-slate-400 hover:text-white"
              >
                Close
              </button>
            </div>
            <form onSubmit={handleRegister} className="space-y-3">
              <input
                required
                type="text"
                value={regForm.participantName}
                onChange={(e) => setRegForm({ ...regForm, participantName: e.target.value })}
                placeholder="Full Name *"
                className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white"
              />
              <input
                required
                type="email"
                value={regForm.participantEmail}
                onChange={(e) => setRegForm({ ...regForm, participantEmail: e.target.value })}
                placeholder="Email Address *"
                className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white"
              />
              <select
                value={regForm.departmentCode}
                onChange={(e) => setRegForm({ ...regForm, departmentCode: e.target.value })}
                className="w-full rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2.5 text-sm text-white"
              >
                {DEPARTMENTS_CATALOG.map((d) => (
                  <option key={d.code} value={d.code}>{d.code} - {d.name}</option>
                ))}
              </select>
              <StatusAlert
                loading={regStatus.loading ? 'Submitting registration...' : false}
                error={regStatus.error}
                success={regStatus.success}
              />
              <button
                type="submit"
                disabled={regStatus.loading}
                className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#0F3D91] to-[#1E64D8]"
              >
                Confirm Registration
              </button>
            </form>
          </GlassCard>
        )}
      </div>
    </div>
  );
}

export function ContactPage() {
  return (
    <div>
      <PageHeader
        badge="Contact Us"
        title="Reach IFET College of Engineering"
        subtitle={INSTITUTION_INFO.location.fullAddress}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="p-6 space-y-3">
          <MapPin className="w-6 h-6 text-sky-400" />
          <h2 className="font-display font-bold text-lg text-white">Campus Address</h2>
          <p className="text-sm text-slate-300 leading-relaxed">{INSTITUTION_INFO.location.fullAddress}</p>
        </GlassCard>
        <GlassCard className="p-6 space-y-3">
          <Phone className="w-6 h-6 text-amber-300" />
          <h2 className="font-display font-bold text-lg text-white">Official Phone Lines</h2>
          <ul className="text-sm text-slate-300 space-y-1">
            {INSTITUTION_INFO.contact.phones.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </GlassCard>
        <GlassCard className="p-6 space-y-3">
          <Mail className="w-6 h-6 text-emerald-400" />
          <h2 className="font-display font-bold text-lg text-white">Official Email Directory</h2>
          <ul className="text-sm text-slate-300 space-y-1">
            <li>General: {INSTITUTION_INFO.contact.emails.general}</li>
            <li>Placement: {INSTITUTION_INFO.contact.emails.placement}</li>
            <li>Recruitment: {INSTITUTION_INFO.contact.emails.recruitment}</li>
            <li>Alumni: {INSTITUTION_INFO.contact.emails.alumni}</li>
          </ul>
          <a
            href={INSTITUTION_INFO.contact.website}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-sky-300 hover:underline pt-2"
          >
            <Globe className="w-3.5 h-3.5" /> www.ifet.ac.in
          </a>
        </GlassCard>
      </div>
    </div>
  );
}
