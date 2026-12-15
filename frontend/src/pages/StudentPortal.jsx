import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  CheckSquare,
  ClipboardList,
  CreditCard,
  FileText,
  GraduationCap,
  IdCard,
  LayoutDashboard,
  Library,
  Sparkles,
  User,
} from 'lucide-react';
import { PortalShell } from '../components/PortalShell';
import { GlassCard } from '../components/GlassCard';
import { StatusAlert } from '../components/StatusAlert';
import { IfetLogo } from '../components/IfetLogo';
import { apiRequest } from '../services/apiClient';

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile & Digital ID', icon: IdCard },
  { id: 'attendance', label: 'Attendance', icon: CheckSquare },
  { id: 'marks', label: 'Internal Marks', icon: ClipboardList },
  { id: 'results', label: 'Exam Results', icon: Award },
  { id: 'timetable', label: 'Timetable', icon: Calendar },
  { id: 'assignments', label: 'Assignments', icon: FileText },
  { id: 'materials', label: 'Study Materials', icon: BookOpen },
  { id: 'fees', label: 'Fee Details', icon: CreditCard },
  { id: 'library', label: 'Digital Library', icon: Library },
  { id: 'events', label: 'Event Registration', icon: GraduationCap },
  { id: 'internships', label: 'Internships', icon: Briefcase },
  { id: 'ai', label: 'AI Study & Insights', icon: Sparkles },
];

export function StudentPortal({ onOpenAi }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionStatus, setActionStatus] = useState({ loading: false, error: '', success: '' });

  const [dashboard, setDashboard] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [marks, setMarks] = useState([]);
  const [results, setResults] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [fees, setFees] = useState([]);
  const [library, setLibrary] = useState([]);
  const [events, setEvents] = useState([]);
  const [internships, setInternships] = useState([]);

  const [subInputs, setSubInputs] = useState({});
  const [aiQuery, setAiQuery] = useState('');
  const [aiReply, setAiReply] = useState('');

  const loadAllStudentData = async () => {
    setLoading(true);
    setError('');
    try {
      const [dash, att, mk, res, tt, asg, mat, fee, lib, evt, intern] = await Promise.all([
        apiRequest('/api/student/dashboard'),
        apiRequest('/api/student/attendance'),
        apiRequest('/api/student/marks'),
        apiRequest('/api/student/results'),
        apiRequest('/api/student/timetable'),
        apiRequest('/api/student/assignments'),
        apiRequest('/api/student/materials'),
        apiRequest('/api/student/fees'),
        apiRequest('/api/public/library'),
        apiRequest('/api/public/events'),
        apiRequest('/api/student/internships'),
      ]);
      setDashboard(dash);
      setAttendance(att);
      setMarks(mk);
      setResults(res);
      setTimetable(tt);
      setAssignments(asg);
      setMaterials(mat);
      setFees(fee);
      setLibrary(lib);
      setEvents(evt);
      setInternships(intern);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllStudentData();
  }, []);

  const handleAssignmentSubmit = async (assignmentId) => {
    const input = subInputs[assignmentId] || {};
    setActionStatus({ loading: true, error: '', success: '' });
    try {
      await apiRequest(`/api/student/assignments/${assignmentId}/submit`, {
        method: 'POST',
        body: JSON.stringify({
          submissionUrl: input.submissionUrl || '',
          notes: input.notes || '',
        }),
      });
      setActionStatus({ loading: false, error: '', success: 'Assignment submitted successfully.' });
      const updated = await apiRequest('/api/student/assignments');
      setAssignments(updated);
    } catch (err) {
      setActionStatus({ loading: false, error: err.message, success: '' });
    }
  };

  const handleEventRegister = async (eventId) => {
    setActionStatus({ loading: true, error: '', success: '' });
    try {
      const res = await apiRequest(`/api/student/events/${eventId}/register`, { method: 'POST' });
      setActionStatus({ loading: false, error: '', success: res.message });
      const dash = await apiRequest('/api/student/dashboard');
      setDashboard(dash);
    } catch (err) {
      setActionStatus({ loading: false, error: err.message, success: '' });
    }
  };

  const askStudentAi = async (endpoint) => {
    setActionStatus({ loading: 'Querying Gemini AI via backend...', error: '', success: '' });
    try {
      const res = await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify({
          prompt: aiQuery || 'Analyze my attendance and internal marks and suggest an action plan.',
          subject: profile?.user?.department?.name || 'Engineering',
        }),
      });
      setAiReply(res.reply);
      setActionStatus({ loading: false, error: '', success: '' });
    } catch (err) {
      setActionStatus({ loading: false, error: err.message, success: '' });
    }
  };

  const profile = dashboard?.profile;

  return (
    <PortalShell
      title="Student Academic Portal"
      roleLabel="Student Portal"
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={(tab) => {
        setActiveTab(tab);
        setActionStatus({ loading: false, error: '', success: '' });
      }}
      onOpenAi={onOpenAi}
    >
      <StatusAlert loading={loading ? 'Loading student records...' : false} error={error} />
      <StatusAlert
        loading={actionStatus.loading}
        error={actionStatus.error}
        success={actionStatus.success}
      />

      {!loading && profile && activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <GlassCard className="p-5">
              <div className="text-xs text-slate-400">Attendance Percentage</div>
              <div className="font-display font-bold text-3xl text-sky-300 mt-1">
                {profile.attendancePercentage}%
              </div>
              <div className="text-xs text-slate-400 mt-1">{dashboard.attendanceCount} logged sessions</div>
            </GlassCard>
            <GlassCard className="p-5">
              <div className="text-xs text-slate-400">Current CGPA</div>
              <div className="font-display font-bold text-3xl text-amber-300 mt-1">{profile.cgpa}</div>
              <div className="text-xs text-slate-400 mt-1">Semester {profile.semester} • Sec {profile.section}</div>
            </GlassCard>
            <GlassCard className="p-5">
              <div className="text-xs text-slate-400">Pending Fee Balance</div>
              <div className="font-display font-bold text-3xl text-emerald-300 mt-1">
                ₹{dashboard.pendingFeeAmount}
              </div>
              <div className="text-xs text-slate-400 mt-1">Autonomous Fee Ledger</div>
            </GlassCard>
            <GlassCard className="p-5">
              <div className="text-xs text-slate-400">Registered Events</div>
              <div className="font-display font-bold text-3xl text-white mt-1">
                {dashboard.registeredEvents?.length || 0}
              </div>
              <div className="text-xs text-slate-400 mt-1">Active Campus Events</div>
            </GlassCard>
          </div>

          <GlassCard className="p-6 space-y-3" hover={false}>
            <h2 className="font-display font-bold text-lg text-white">Recent Campus Notices</h2>
            <div className="space-y-2.5">
              {(dashboard.recentNotices || []).map((n) => (
                <div key={n.id} className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                  <div className="text-xs text-sky-300 font-semibold">{n.category}</div>
                  <div className="font-semibold text-sm text-white mt-0.5">{n.title}</div>
                  <p className="text-xs text-slate-400 mt-1">{n.content}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {!loading && profile && activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GlassCard className="p-6 space-y-3" hover={false}>
            <div className="flex items-center gap-2 font-display font-bold text-lg text-white">
              <User className="w-5 h-5 text-sky-400" />
              <span>Personal & Academic Profile</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm pt-2">
              <div><span className="text-xs text-slate-400 block">Full Name</span>{profile.user.fullName}</div>
              <div><span className="text-xs text-slate-400 block">Register No</span>{profile.registerNumber}</div>
              <div><span className="text-xs text-slate-400 block">Roll No</span>{profile.rollNumber}</div>
              <div><span className="text-xs text-slate-400 block">Department</span>{profile.user.department?.code}</div>
              <div><span className="text-xs text-slate-400 block">Batch</span>{profile.batchYear}</div>
              <div><span className="text-xs text-slate-400 block">Semester / Section</span>Sem {profile.semester} / {profile.section}</div>
              <div><span className="text-xs text-slate-400 block">Blood Group</span>{profile.bloodGroup || 'N/A'}</div>
              <div><span className="text-xs text-slate-400 block">Mode</span>{profile.hostelDayScholar}</div>
            </div>
          </GlassCard>

          {/* Digital Student ID Card */}
          <GlassCard className="p-6 bg-gradient-to-br from-[#0F3D91]/70 via-[#0B1630] to-[#060D1E] border-sky-400/40 space-y-4" hover={false}>
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <IfetLogo size={36} subtitle="DIGITAL STUDENT ID" />
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-300">
                VERIFIED ID
              </span>
            </div>
            <div className="space-y-1">
              <div className="font-display font-bold text-xl text-white">{profile.user.fullName}</div>
              <div className="text-xs font-mono text-sky-300">REG NO: {profile.registerNumber}</div>
              <div className="text-xs text-slate-300">
                {profile.user.department?.degree} {profile.user.department?.name}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/15 text-xs">
              <div><span className="text-slate-400 block">Batch</span>{profile.batchYear}</div>
              <div><span className="text-slate-400 block">Blood</span>{profile.bloodGroup || 'O+'}</div>
              <div><span className="text-slate-400 block">Code</span>1408</div>
            </div>
          </GlassCard>
        </div>
      )}

      {!loading && activeTab === 'attendance' && (
        <GlassCard className="p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-lg text-white">Course-wise Attendance Log</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-400 border-b border-white/10">
                <tr>
                  <th className="py-2.5">Date</th>
                  <th>Course</th>
                  <th>Status</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {attendance.map((a) => (
                  <tr key={a.id}>
                    <td className="py-2.5 text-slate-300">{a.attendanceDate}</td>
                    <td className="text-white font-medium">
                      {a.course?.courseCode} — {a.course?.courseTitle}
                    </td>
                    <td>
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          a.status === 'PRESENT'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : a.status === 'OD'
                            ? 'bg-sky-500/20 text-sky-300'
                            : 'bg-rose-500/20 text-rose-300'
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className="text-slate-400 text-xs">{a.remarks || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {!loading && activeTab === 'marks' && (
        <GlassCard className="p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-lg text-white">Continuous Internal Assessment Marks</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-400 border-b border-white/10">
                <tr>
                  <th className="py-2.5">Course</th>
                  <th>CIA 1</th>
                  <th>CIA 2</th>
                  <th>Model Exam</th>
                  <th>Assignment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {marks.map((m) => (
                  <tr key={m.id}>
                    <td className="py-2.5 font-medium text-white">
                      {m.course?.courseCode} — {m.course?.courseTitle}
                    </td>
                    <td className="text-sky-300">{m.cia1}</td>
                    <td className="text-sky-300">{m.cia2}</td>
                    <td className="text-amber-300">{m.modelExam}</td>
                    <td className="text-emerald-300">{m.assignmentScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {!loading && activeTab === 'results' && (
        <GlassCard className="p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-lg text-white">Autonomous Examination Results</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-400 border-b border-white/10">
                <tr>
                  <th className="py-2.5">Sem</th>
                  <th>Code</th>
                  <th>Course Title</th>
                  <th>Credits</th>
                  <th>Grade</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {results.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5">{r.semester}</td>
                    <td className="font-mono text-sky-300">{r.courseCode}</td>
                    <td className="text-white">{r.courseTitle}</td>
                    <td>{r.credits}</td>
                    <td className="font-bold text-amber-300">{r.grade}</td>
                    <td className="text-emerald-300">{r.resultStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {!loading && activeTab === 'timetable' && (
        <GlassCard className="p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-lg text-white">Semester Timetable</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {timetable.map((slot) => (
              <div key={slot.id} className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-1">
                <div className="flex justify-between text-xs text-sky-300 font-semibold">
                  <span>{slot.dayOfWeek} • Period {slot.periodNumber}</span>
                  <span>{slot.timeSlot}</span>
                </div>
                <div className="font-semibold text-white text-sm">
                  {slot.courseCode} — {slot.courseTitle}
                </div>
                <div className="text-xs text-slate-400">
                  {slot.facultyName} • Room: {slot.roomNumber}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {!loading && activeTab === 'assignments' && (
        <div className="space-y-4">
          {assignments.map(({ assignment, submission }) => (
            <GlassCard key={assignment.id} className="p-6 space-y-3" hover={false}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-sky-300">
                  {assignment.course?.courseCode} • Due: {assignment.dueDate} • Max Marks: {assignment.maxMarks}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    submission ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {submission ? submission.status : 'PENDING'}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-white">{assignment.title}</h3>
              <p className="text-sm text-slate-300">{assignment.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <input
                  type="text"
                  placeholder="Submission URL / Drive Link"
                  value={subInputs[assignment.id]?.submissionUrl ?? submission?.submissionUrl ?? ''}
                  onChange={(e) =>
                    setSubInputs((prev) => ({
                      ...prev,
                      [assignment.id]: { ...prev[assignment.id], submissionUrl: e.target.value },
                    }))
                  }
                  className="rounded-xl bg-white/5 border border-white/15 px-3.5 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  placeholder="Notes for faculty"
                  value={subInputs[assignment.id]?.notes ?? submission?.notes ?? ''}
                  onChange={(e) =>
                    setSubInputs((prev) => ({
                      ...prev,
                      [assignment.id]: { ...prev[assignment.id], notes: e.target.value },
                    }))
                  }
                  className="rounded-xl bg-white/5 border border-white/15 px-3.5 py-2 text-xs text-white"
                />
              </div>
              <button
                type="button"
                onClick={() => handleAssignmentSubmit(assignment.id)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#0F3D91] hover:bg-[#1E64D8] text-white"
              >
                {submission ? 'Update Submission' : 'Submit Assignment'}
              </button>
            </GlassCard>
          ))}
        </div>
      )}

      {!loading && activeTab === 'materials' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {materials.map((m) => (
            <GlassCard key={m.id} className="p-5 space-y-2">
              <div className="flex justify-between text-xs text-sky-300 font-semibold">
                <span>{m.course?.courseCode} • {m.unitNumber}</span>
                <span>{m.materialType}</span>
              </div>
              <h3 className="font-display font-bold text-base text-white">{m.title}</h3>
              <p className="text-xs text-slate-300">{m.description}</p>
              <a
                href={m.resourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-xs font-semibold text-amber-300 hover:underline pt-1"
              >
                Open Study Resource →
              </a>
            </GlassCard>
          ))}
        </div>
      )}

      {!loading && activeTab === 'fees' && (
        <GlassCard className="p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-lg text-white">Semester Fee Ledger</h2>
          {fees.map((f) => (
            <div key={f.id} className="rounded-xl bg-white/[0.04] border border-white/10 p-4 flex flex-wrap justify-between gap-4">
              <div className="space-y-1">
                <div className="font-semibold text-white">
                  {f.academicYear} • Semester {f.semester}
                </div>
                <div className="text-xs text-slate-400">
                  Tuition: ₹{f.tuitionFee} | Exam: ₹{f.examFee} | Transport/Hostel: ₹{f.transportHostelFee}
                </div>
                {f.receiptNumber && <div className="text-xs text-sky-300">Receipt: {f.receiptNumber}</div>}
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-emerald-300">Paid: ₹{f.paidAmount}</div>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded text-xs font-semibold bg-emerald-500/20 text-emerald-300">
                  {f.status}
                </span>
              </div>
            </div>
          ))}
        </GlassCard>
      )}

      {!loading && activeTab === 'library' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {library.map((b) => (
            <GlassCard key={b.id} className="p-5 space-y-1.5">
              <div className="text-xs font-mono text-sky-300">{b.departmentCode} • {b.isbnOrCode}</div>
              <div className="font-display font-bold text-base text-white">{b.title}</div>
              <div className="text-xs text-slate-300">Author: {b.author}</div>
              <div className="text-xs text-slate-400">{b.resourceType} • Copies: {b.availableCopies}</div>
            </GlassCard>
          ))}
        </div>
      )}

      {!loading && activeTab === 'events' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.map((evt) => (
            <GlassCard key={evt.id} className="p-5 space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-sky-300 font-semibold">{evt.category}</span>
                <span className="text-slate-400">{evt.eventDate}</span>
              </div>
              <h3 className="font-display font-bold text-base text-white">{evt.title}</h3>
              <p className="text-xs text-slate-300">{evt.description}</p>
              <button
                type="button"
                onClick={() => handleEventRegister(evt.id)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#0F3D91] hover:bg-[#1E64D8] text-white"
              >
                One-Click Student Registration
              </button>
            </GlassCard>
          ))}
        </div>
      )}

      {!loading && activeTab === 'internships' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {internships.map((inItem) => (
            <GlassCard key={inItem.id} className="p-5 space-y-2">
              <div className="text-xs text-amber-300 font-semibold">{inItem.companyName}</div>
              <h3 className="font-display font-bold text-base text-white">{inItem.roleTitle}</h3>
              <p className="text-xs text-slate-300">{inItem.description}</p>
              <div className="text-xs text-slate-400">
                Stipend: {inItem.packageLpa} • Min CGPA: {inItem.minCgpa}
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {!loading && activeTab === 'ai' && (
        <GlassCard className="p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-xl text-white">
            AI Study Assistant & Authorized Academic Insights
          </h2>
          <p className="text-xs text-slate-400">
            Queries run securely through Spring Boot to Gemini API using your authorized academic record when Insights is selected.
          </p>
          <textarea
            rows={3}
            value={aiQuery}
            onChange={(e) => setAiQuery(e.target.value)}
            placeholder="Ask a study concept (e.g., Explain lexical analysis in compiler design) or ask for an academic improvement plan..."
            className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white"
          />
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => askStudentAi('/api/ai/study-assistant')}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#0F3D91] text-white"
            >
              Ask AI Study Assistant
            </button>
            <button
              type="button"
              onClick={() => askStudentAi('/api/ai/academic-insights')}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-amber-500/20 text-amber-200 border border-amber-400/30"
            >
              Generate AI Academic Insights
            </button>
          </div>
          {aiReply && (
            <div className="rounded-xl bg-white/[0.04] border border-sky-400/25 p-5 text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
              {aiReply}
            </div>
          )}
        </GlassCard>
      )}
    </PortalShell>
  );
}
