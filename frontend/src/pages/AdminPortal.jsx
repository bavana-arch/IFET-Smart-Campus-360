import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  Bell,
  Building2,
  Calendar,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  ShieldAlert,
  UserCheck,
  Users,
} from 'lucide-react';
import { PortalShell } from '../components/PortalShell';
import { GlassCard } from '../components/GlassCard';
import { StatusAlert } from '../components/StatusAlert';
import { apiRequest } from '../services/apiClient';

const TABS = [
  { id: 'analytics', label: 'Analytics Dashboard', icon: LayoutDashboard },
  { id: 'students', label: 'Student Management', icon: GraduationCap },
  { id: 'faculty', label: 'Faculty Management', icon: Users },
  { id: 'departments', label: 'Departments', icon: Building2 },
  { id: 'admissions', label: 'Admissions', icon: UserCheck },
  { id: 'fees', label: 'Fee Management', icon: CreditCard },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'notices', label: 'Notices', icon: Bell },
  { id: 'grievances', label: 'Grievances & Reports', icon: ShieldAlert },
];

export function AdminPortal({ onOpenAi }) {
  const [activeTab, setActiveTab] = useState('analytics');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  const [analytics, setAnalytics] = useState(null);
  const [students, setStudents] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [admissions, setAdmissions] = useState([]);
  const [fees, setFees] = useState([]);
  const [events, setEvents] = useState([]);
  const [notices, setNotices] = useState([]);
  const [grievances, setGrievances] = useState([]);

  const [studentForm, setStudentForm] = useState({ fullName: '', email: '', registerNumber: '', departmentCode: 'CSE', semester: '1' });
  const [facultyForm, setFacultyForm] = useState({ fullName: '', email: '', employeeCode: '', departmentCode: 'CSE', designation: 'Assistant Professor' });
  const [eventForm, setEventForm] = useState({ title: '', category: 'Technical', eventDate: '', venue: 'IFET Auditorium', organizer: 'IFET Campus', description: '' });
  const [noticeForm, setNoticeForm] = useState({ title: '', category: 'General', targetRole: 'ALL', content: '', isPinned: true });

  const loadAdminData = async () => {
    setLoading(true);
    setError('');
    try {
      const [an, st, fa, dp, ad, fe, ev, no, gr] = await Promise.all([
        apiRequest('/api/admin/analytics'),
        apiRequest('/api/admin/students'),
        apiRequest('/api/admin/faculty'),
        apiRequest('/api/admin/departments'),
        apiRequest('/api/admin/admissions'),
        apiRequest('/api/admin/fees'),
        apiRequest('/api/admin/events'),
        apiRequest('/api/admin/notices'),
        apiRequest('/api/admin/grievances'),
      ]);
      setAnalytics(an);
      setStudents(st);
      setFaculty(fa);
      setDepartments(dp);
      setAdmissions(ad);
      setFees(fe);
      setEvents(ev);
      setNotices(no);
      setGrievances(gr);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const runAction = async (path, method, body, successMsg) => {
    setStatus({ loading: true, error: '', success: '' });
    try {
      await apiRequest(path, { method, body: JSON.stringify(body) });
      setStatus({ loading: false, error: '', success: successMsg });
      await loadAdminData();
    } catch (err) {
      setStatus({ loading: false, error: err.message, success: '' });
    }
  };

  return (
    <PortalShell
      title="Campus Governance & Admin Portal"
      roleLabel="Admin Portal"
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={(t) => {
        setActiveTab(t);
        setStatus({ loading: false, error: '', success: '' });
      }}
      onOpenAi={onOpenAi}
    >
      <StatusAlert loading={loading ? 'Loading admin analytics...' : false} error={error} />
      <StatusAlert loading={status.loading} error={status.error} success={status.success} />

      {!loading && analytics && activeTab === 'analytics' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ['Total Students', analytics.totalStudents, 'text-sky-300'],
            ['Total Faculty', analytics.totalFaculty, 'text-amber-300'],
            ['Departments', analytics.totalDepartments, 'text-emerald-300'],
            ['New Admissions', analytics.pendingAdmissions, 'text-cyan-300'],
            ['Campus Events', analytics.totalEvents, 'text-white'],
            ['Active Notices', analytics.totalNotices, 'text-sky-200'],
            ['Open Grievances', analytics.openGrievances, 'text-rose-300'],
          ].map(([label, val, cls]) => (
            <GlassCard key={label} className="p-5">
              <div className="text-xs text-slate-400">{label}</div>
              <div className={`font-display font-bold text-3xl mt-1 ${cls}`}>{val}</div>
            </GlassCard>
          ))}
        </div>
      )}

      {!loading && activeTab === 'students' && (
        <div className="space-y-6">
          <GlassCard className="p-6 space-y-4" hover={false}>
            <h2 className="font-display font-bold text-lg text-white">Enroll New Student</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runAction('/api/admin/students', 'POST', studentForm, 'Student enrolled successfully (default password: Ifet@2026).');
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <input required type="text" value={studentForm.fullName} onChange={(e) => setStudentForm({ ...studentForm, fullName: e.target.value })} placeholder="Full Name *" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <input required type="email" value={studentForm.email} onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })} placeholder="Email *" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <input required type="text" value={studentForm.registerNumber} onChange={(e) => setStudentForm({ ...studentForm, registerNumber: e.target.value })} placeholder="Register Number *" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <select value={studentForm.departmentCode} onChange={(e) => setStudentForm({ ...studentForm, departmentCode: e.target.value })} className="rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2 text-sm text-white">
                {departments.map((d) => <option key={d.id} value={d.code}>{d.code} — {d.name}</option>)}
              </select>
              <button type="submit" className="sm:col-span-2 py-2.5 rounded-xl bg-[#0F3D91] text-white text-sm font-semibold">
                Create Student Account
              </button>
            </form>
          </GlassCard>

          <GlassCard className="p-6" hover={false}>
            <h3 className="font-display font-bold text-base text-white mb-3">Registered Students ({students.length})</h3>
            <div className="space-y-2 text-sm">
              {students.map((s) => (
                <div key={s.id} className="flex flex-wrap justify-between rounded-xl bg-white/[0.03] border border-white/10 px-4 py-2.5">
                  <span className="text-white font-medium">{s.user?.fullName} ({s.registerNumber})</span>
                  <span className="text-sky-300 text-xs">{s.user?.department?.code} • Sem {s.semester}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {!loading && activeTab === 'faculty' && (
        <div className="space-y-6">
          <GlassCard className="p-6 space-y-4" hover={false}>
            <h2 className="font-display font-bold text-lg text-white">Add Faculty Member</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runAction('/api/admin/faculty', 'POST', facultyForm, 'Faculty account created.');
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <input required type="text" value={facultyForm.fullName} onChange={(e) => setFacultyForm({ ...facultyForm, fullName: e.target.value })} placeholder="Full Name *" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <input required type="email" value={facultyForm.email} onChange={(e) => setFacultyForm({ ...facultyForm, email: e.target.value })} placeholder="Email *" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <input required type="text" value={facultyForm.employeeCode} onChange={(e) => setFacultyForm({ ...facultyForm, employeeCode: e.target.value })} placeholder="Employee Code *" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <select value={facultyForm.departmentCode} onChange={(e) => setFacultyForm({ ...facultyForm, departmentCode: e.target.value })} className="rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2 text-sm text-white">
                {departments.map((d) => <option key={d.id} value={d.code}>{d.code} — {d.name}</option>)}
              </select>
              <button type="submit" className="sm:col-span-2 py-2.5 rounded-xl bg-[#0F3D91] text-white text-sm font-semibold">
                Create Faculty Account
              </button>
            </form>
          </GlassCard>

          <GlassCard className="p-6 space-y-2" hover={false}>
            {faculty.map((f) => (
              <div key={f.id} className="flex justify-between rounded-xl bg-white/[0.03] border border-white/10 px-4 py-2.5 text-sm">
                <span className="text-white">{f.user?.fullName} ({f.employeeCode})</span>
                <span className="text-amber-300 text-xs">{f.designation}</span>
              </div>
            ))}
          </GlassCard>
        </div>
      )}

      {!loading && activeTab === 'departments' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {departments.map((d) => (
            <GlassCard key={d.id} className="p-5 space-y-1.5">
              <div className="text-xs font-mono text-sky-300">{d.degree} • {d.code}</div>
              <div className="font-bold text-white">{d.name}</div>
              <div className="text-xs text-slate-400">HOD: {d.hodName} • {d.accreditation}</div>
            </GlassCard>
          ))}
        </div>
      )}

      {!loading && activeTab === 'admissions' && (
        <GlassCard className="p-6 space-y-3" hover={false}>
          <h2 className="font-display font-bold text-lg text-white">Admission Enquiries ({admissions.length})</h2>
          {admissions.map((ad) => (
            <div key={ad.id} className="rounded-xl bg-white/[0.04] border border-white/10 p-4 flex flex-wrap justify-between gap-4">
              <div>
                <div className="font-semibold text-white">{ad.applicantName} • {ad.preferredDepartment}</div>
                <div className="text-xs text-slate-400">{ad.email} • {ad.phone} • {ad.qualification}</div>
              </div>
              <select
                value={ad.status}
                onChange={(e) =>
                  runAction(`/api/admin/admissions/${ad.id}/status`, 'PATCH', { status: e.target.value }, 'Admission status updated.')
                }
                className="rounded-lg bg-[#0B1630] border border-white/15 px-3 py-1.5 text-xs text-sky-200"
              >
                <option value="NEW">NEW</option>
                <option value="REVIEWED">REVIEWED</option>
                <option value="COUNSELLING_SCHEDULED">COUNSELLING_SCHEDULED</option>
                <option value="ADMITTED">ADMITTED</option>
                <option value="CLOSED">CLOSED</option>
              </select>
            </div>
          ))}
        </GlassCard>
      )}

      {!loading && activeTab === 'fees' && (
        <GlassCard className="p-6 space-y-3" hover={false}>
          <h2 className="font-display font-bold text-lg text-white">Fee Records ({fees.length})</h2>
          {fees.map((f) => (
            <div key={f.id} className="flex justify-between rounded-xl bg-white/[0.04] border border-white/10 p-4 text-sm">
              <div>
                <div className="text-white font-semibold">{f.student?.user?.fullName} ({f.student?.registerNumber})</div>
                <div className="text-xs text-slate-400">{f.academicYear} • Sem {f.semester}</div>
              </div>
              <div className="text-right">
                <div className="text-emerald-300 font-bold">₹{f.paidAmount}</div>
                <div className="text-xs text-slate-400">{f.status}</div>
              </div>
            </div>
          ))}
        </GlassCard>
      )}

      {!loading && activeTab === 'events' && (
        <div className="space-y-6">
          <GlassCard className="p-6 space-y-4" hover={false}>
            <h2 className="font-display font-bold text-lg text-white">Create Campus Event</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runAction('/api/admin/events', 'POST', eventForm, 'Event published.');
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <input required type="text" value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} placeholder="Event Title *" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <input required type="date" value={eventForm.eventDate} onChange={(e) => setEventForm({ ...eventForm, eventDate: e.target.value })} className="rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <input required type="text" value={eventForm.venue} onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })} placeholder="Venue" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <input required type="text" value={eventForm.category} onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })} placeholder="Category" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <textarea rows={2} value={eventForm.description} onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })} placeholder="Description..." className="sm:col-span-2 rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <button type="submit" className="sm:col-span-2 py-2.5 rounded-xl bg-[#0F3D91] text-white text-sm font-semibold">
                Publish Event
              </button>
            </form>
          </GlassCard>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {events.map((ev) => (
              <GlassCard key={ev.id} className="p-4">
                <div className="text-xs text-sky-300">{ev.eventDate} • {ev.venue}</div>
                <div className="font-bold text-white">{ev.title}</div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {!loading && activeTab === 'notices' && (
        <div className="space-y-6">
          <GlassCard className="p-6 space-y-4" hover={false}>
            <h2 className="font-display font-bold text-lg text-white">Publish Official Notice</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runAction('/api/admin/notices', 'POST', noticeForm, 'Notice published to Smart Notice Board.');
              }}
              className="space-y-3"
            >
              <input required type="text" value={noticeForm.title} onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })} placeholder="Notice Title *" className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <textarea required rows={3} value={noticeForm.content} onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })} placeholder="Notice Content *" className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white" />
              <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#0F3D91] text-white text-sm font-semibold">
                Publish Notice
              </button>
            </form>
          </GlassCard>
          <div className="space-y-2">
            {notices.map((n) => (
              <GlassCard key={n.id} className="p-4">
                <div className="font-semibold text-white text-sm">{n.title}</div>
                <div className="text-xs text-slate-400">{n.content}</div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {!loading && activeTab === 'grievances' && (
        <GlassCard className="p-6 space-y-3" hover={false}>
          <div className="flex items-center gap-2 font-display font-bold text-lg text-white">
            <BarChart3 className="w-5 h-5 text-sky-400" />
            <span>Grievance Resolution Queue ({grievances.length})</span>
          </div>
          {grievances.map((g) => (
            <div key={g.id} className="rounded-xl bg-white/[0.04] border border-white/10 p-4 flex flex-wrap justify-between gap-3">
              <div>
                <div className="font-semibold text-white text-sm">#{g.id} {g.subject}</div>
                <div className="text-xs text-slate-400">{g.reporterName} ({g.reporterEmail}) • {g.category}</div>
                <p className="text-xs text-slate-300 mt-1">{g.description}</p>
              </div>
              <select
                value={g.status}
                onChange={(e) =>
                  runAction(`/api/admin/grievances/${g.id}`, 'PATCH', { status: e.target.value }, 'Grievance updated.')
                }
                className="rounded-lg bg-[#0B1630] border border-white/15 px-3 py-1.5 text-xs text-amber-200 h-fit"
              >
                <option value="OPEN">OPEN</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="RESOLVED">RESOLVED</option>
              </select>
            </div>
          ))}
        </GlassCard>
      )}
    </PortalShell>
  );
}
