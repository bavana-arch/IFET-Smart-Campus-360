import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  CheckSquare,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Megaphone,
  Users,
} from 'lucide-react';
import { PortalShell } from '../components/PortalShell';
import { GlassCard } from '../components/GlassCard';
import { StatusAlert } from '../components/StatusAlert';
import { apiRequest } from '../services/apiClient';

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'students', label: 'Student Information', icon: Users },
  { id: 'attendance', label: 'Attendance Management', icon: CheckSquare },
  { id: 'marks', label: 'Marks Management', icon: ClipboardList },
  { id: 'assignments', label: 'Assignment Management', icon: FileText },
  { id: 'materials', label: 'Study Materials Upload', icon: BookOpen },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'reports', label: 'Performance Reports', icon: BarChart3 },
];

export function FacultyPortal({ onOpenAi }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  const [dashboard, setDashboard] = useState(null);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [reports, setReports] = useState([]);

  const [attForm, setAttForm] = useState({ studentId: '', courseId: '', status: 'PRESENT', remarks: '' });
  const [markForm, setMarkForm] = useState({ studentId: '', courseId: '', cia1: '40', cia2: '42', modelExam: '80', assignmentScore: '18' });
  const [assignForm, setAssignForm] = useState({ courseId: '', title: '', description: '', dueDate: '', maxMarks: '20' });
  const [matForm, setMatForm] = useState({ courseId: '', title: '', unitNumber: 'Unit 1', materialType: 'PDF Notes', resourceUrl: 'https://www.ifet.ac.in', description: '' });
  const [noticeForm, setNoticeForm] = useState({ title: '', category: 'Academic', targetRole: 'STUDENT', content: '', isPinned: false });

  const loadFacultyData = async () => {
    setLoading(true);
    setError('');
    try {
      const [dash, studs, crs, asg, mat, rpt] = await Promise.all([
        apiRequest('/api/faculty/dashboard'),
        apiRequest('/api/faculty/students'),
        apiRequest('/api/faculty/courses'),
        apiRequest('/api/faculty/assignments'),
        apiRequest('/api/faculty/materials'),
        apiRequest('/api/faculty/reports'),
      ]);
      setDashboard(dash);
      setStudents(studs);
      setCourses(crs);
      setAssignments(asg);
      setMaterials(mat);
      setReports(rpt);

      if (studs.length > 0 && !attForm.studentId) {
        setAttForm((f) => ({ ...f, studentId: String(studs[0].id) }));
        setMarkForm((f) => ({ ...f, studentId: String(studs[0].id) }));
      }
      if (crs.length > 0 && !attForm.courseId) {
        const cid = String(crs[0].id);
        setAttForm((f) => ({ ...f, courseId: cid }));
        setMarkForm((f) => ({ ...f, courseId: cid }));
        setAssignForm((f) => ({ ...f, courseId: cid }));
        setMatForm((f) => ({ ...f, courseId: cid }));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFacultyData();
  }, []);

  const submitAction = async (path, payload, successMessage, reloadFn) => {
    setStatus({ loading: true, error: '', success: '' });
    try {
      await apiRequest(path, { method: 'POST', body: JSON.stringify(payload) });
      setStatus({ loading: false, error: '', success: successMessage });
      if (reloadFn) await reloadFn();
    } catch (err) {
      setStatus({ loading: false, error: err.message, success: '' });
    }
  };

  return (
    <PortalShell
      title="Faculty Academic Workspace"
      roleLabel="Faculty Portal"
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={(t) => {
        setActiveTab(t);
        setStatus({ loading: false, error: '', success: '' });
      }}
      onOpenAi={onOpenAi}
    >
      <StatusAlert loading={loading ? 'Loading faculty portal...' : false} error={error} />
      <StatusAlert loading={status.loading} error={status.error} success={status.success} />

      {!loading && dashboard && activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <GlassCard className="p-5">
              <div className="text-xs text-slate-400">Enrolled Students</div>
              <div className="font-display font-bold text-3xl text-sky-300 mt-1">{dashboard.totalStudents}</div>
            </GlassCard>
            <GlassCard className="p-5">
              <div className="text-xs text-slate-400">Assigned Courses</div>
              <div className="font-display font-bold text-3xl text-amber-300 mt-1">{courses.length}</div>
            </GlassCard>
            <GlassCard className="p-5">
              <div className="text-xs text-slate-400">Uploaded Materials</div>
              <div className="font-display font-bold text-3xl text-emerald-300 mt-1">{dashboard.materialsCount}</div>
            </GlassCard>
          </div>

          <GlassCard className="p-6 space-y-3" hover={false}>
            <h2 className="font-display font-bold text-lg text-white">Faculty Profile & Courses</h2>
            <div className="text-sm text-slate-300">
              {dashboard.profile?.designation} • {dashboard.profile?.qualification} • Specialization:{' '}
              {dashboard.profile?.specialization}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {courses.map((c) => (
                <div key={c.id} className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                  <div className="text-xs font-mono text-sky-300">{c.courseCode} • Sem {c.semester}</div>
                  <div className="font-semibold text-white text-sm mt-0.5">{c.courseTitle}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {!loading && activeTab === 'students' && (
        <GlassCard className="p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-lg text-white">Student Directory</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-400 border-b border-white/10">
                <tr>
                  <th className="py-2">Reg No</th>
                  <th>Name</th>
                  <th>Dept</th>
                  <th>Sem</th>
                  <th>Attendance</th>
                  <th>CGPA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {students.map((s) => (
                  <tr key={s.id}>
                    <td className="py-2.5 font-mono text-sky-300">{s.registerNumber}</td>
                    <td className="text-white">{s.user?.fullName}</td>
                    <td>{s.user?.department?.code}</td>
                    <td>{s.semester}</td>
                    <td className="text-emerald-300">{s.attendancePercentage}%</td>
                    <td className="text-amber-300">{s.cgpa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {!loading && activeTab === 'attendance' && (
        <GlassCard className="p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-lg text-white">Mark Student Attendance</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitAction('/api/faculty/attendance', attForm, 'Attendance saved to MySQL.');
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <select
              value={attForm.studentId}
              onChange={(e) => setAttForm({ ...attForm, studentId: e.target.value })}
              className="rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2.5 text-sm text-white"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.registerNumber} — {s.user?.fullName}</option>
              ))}
            </select>
            <select
              value={attForm.courseId}
              onChange={(e) => setAttForm({ ...attForm, courseId: e.target.value })}
              className="rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2.5 text-sm text-white"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{c.courseCode} — {c.courseTitle}</option>
              ))}
            </select>
            <select
              value={attForm.status}
              onChange={(e) => setAttForm({ ...attForm, status: e.target.value })}
              className="rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2.5 text-sm text-white"
            >
              <option value="PRESENT">PRESENT</option>
              <option value="ABSENT">ABSENT</option>
              <option value="OD">ON DUTY (OD)</option>
            </select>
            <input
              type="text"
              value={attForm.remarks}
              onChange={(e) => setAttForm({ ...attForm, remarks: e.target.value })}
              placeholder="Remarks (Optional)"
              className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white"
            />
            <button
              type="submit"
              className="sm:col-span-2 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#0F3D91] to-[#1E64D8]"
            >
              Save Attendance Record
            </button>
          </form>
        </GlassCard>
      )}

      {!loading && activeTab === 'marks' && (
        <GlassCard className="p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-lg text-white">Update Internal Marks</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitAction('/api/faculty/marks', markForm, 'Internal marks updated in MySQL.');
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <select
              value={markForm.studentId}
              onChange={(e) => setMarkForm({ ...markForm, studentId: e.target.value })}
              className="rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2.5 text-sm text-white"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.registerNumber} — {s.user?.fullName}</option>
              ))}
            </select>
            <select
              value={markForm.courseId}
              onChange={(e) => setMarkForm({ ...markForm, courseId: e.target.value })}
              className="rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2.5 text-sm text-white"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{c.courseCode} — {c.courseTitle}</option>
              ))}
            </select>
            <input type="number" step="0.5" value={markForm.cia1} onChange={(e) => setMarkForm({ ...markForm, cia1: e.target.value })} placeholder="CIA 1" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
            <input type="number" step="0.5" value={markForm.cia2} onChange={(e) => setMarkForm({ ...markForm, cia2: e.target.value })} placeholder="CIA 2" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
            <input type="number" step="0.5" value={markForm.modelExam} onChange={(e) => setMarkForm({ ...markForm, modelExam: e.target.value })} placeholder="Model Exam" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
            <input type="number" step="0.5" value={markForm.assignmentScore} onChange={(e) => setMarkForm({ ...markForm, assignmentScore: e.target.value })} placeholder="Assignment Score" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
            <button type="submit" className="sm:col-span-2 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#0F3D91] to-[#1E64D8]">
              Save Internal Marks
            </button>
          </form>
        </GlassCard>
      )}

      {!loading && activeTab === 'assignments' && (
        <div className="space-y-6">
          <GlassCard className="p-6 space-y-4" hover={false}>
            <h2 className="font-display font-bold text-lg text-white">Create New Assignment</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitAction('/api/faculty/assignments', assignForm, 'Assignment published.', async () => {
                  setAssignments(await apiRequest('/api/faculty/assignments'));
                });
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <select
                value={assignForm.courseId}
                onChange={(e) => setAssignForm({ ...assignForm, courseId: e.target.value })}
                className="rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2.5 text-sm text-white"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.courseCode} — {c.courseTitle}</option>
                ))}
              </select>
              <input required type="text" value={assignForm.title} onChange={(e) => setAssignForm({ ...assignForm, title: e.target.value })} placeholder="Assignment Title *" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
              <input required type="date" value={assignForm.dueDate} onChange={(e) => setAssignForm({ ...assignForm, dueDate: e.target.value })} className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
              <input type="number" value={assignForm.maxMarks} onChange={(e) => setAssignForm({ ...assignForm, maxMarks: e.target.value })} placeholder="Max Marks" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
              <textarea rows={2} value={assignForm.description} onChange={(e) => setAssignForm({ ...assignForm, description: e.target.value })} placeholder="Instructions..." className="sm:col-span-2 rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
              <button type="submit" className="sm:col-span-2 py-2.5 rounded-xl font-semibold text-sm text-white bg-[#0F3D91]">
                Publish Assignment
              </button>
            </form>
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {assignments.map((a) => (
              <GlassCard key={a.id} className="p-5 space-y-1.5">
                <div className="text-xs font-mono text-sky-300">{a.course?.courseCode} • Due {a.dueDate}</div>
                <div className="font-bold text-white">{a.title}</div>
                <p className="text-xs text-slate-400">{a.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {!loading && activeTab === 'materials' && (
        <div className="space-y-6">
          <GlassCard className="p-6 space-y-4" hover={false}>
            <h2 className="font-display font-bold text-lg text-white">Upload Study Material</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitAction('/api/faculty/materials', matForm, 'Study material uploaded.', async () => {
                  setMaterials(await apiRequest('/api/faculty/materials'));
                });
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <select value={matForm.courseId} onChange={(e) => setMatForm({ ...matForm, courseId: e.target.value })} className="rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2.5 text-sm text-white">
                {courses.map((c) => <option key={c.id} value={c.id}>{c.courseCode} — {c.courseTitle}</option>)}
              </select>
              <input required type="text" value={matForm.title} onChange={(e) => setMatForm({ ...matForm, title: e.target.value })} placeholder="Material Title *" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
              <input type="text" value={matForm.unitNumber} onChange={(e) => setMatForm({ ...matForm, unitNumber: e.target.value })} placeholder="Unit (e.g. Unit 1)" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
              <input required type="text" value={matForm.resourceUrl} onChange={(e) => setMatForm({ ...matForm, resourceUrl: e.target.value })} placeholder="Resource URL *" className="rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
              <textarea rows={2} value={matForm.description} onChange={(e) => setMatForm({ ...matForm, description: e.target.value })} placeholder="Summary..." className="sm:col-span-2 rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
              <button type="submit" className="sm:col-span-2 py-2.5 rounded-xl font-semibold text-sm text-white bg-[#0F3D91]">
                Publish Study Material
              </button>
            </form>
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {materials.map((m) => (
              <GlassCard key={m.id} className="p-5 space-y-1">
                <div className="text-xs font-mono text-sky-300">{m.course?.courseCode} • {m.unitNumber}</div>
                <div className="font-bold text-white">{m.title}</div>
                <div className="text-xs text-slate-400">{m.description}</div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {!loading && activeTab === 'announcements' && (
        <GlassCard className="p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-lg text-white">Post Department / Campus Announcement</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitAction('/api/faculty/announcements', noticeForm, 'Announcement posted to Smart Notice Board.');
            }}
            className="space-y-4"
          >
            <input required type="text" value={noticeForm.title} onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })} placeholder="Announcement Title *" className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
            <textarea required rows={3} value={noticeForm.content} onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })} placeholder="Announcement Content *" className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white" />
            <button type="submit" className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-[#0F3D91]">
              Publish Announcement
            </button>
          </form>
        </GlassCard>
      )}

      {!loading && activeTab === 'reports' && (
        <GlassCard className="p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-lg text-white">Student Performance Report</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-400 border-b border-white/10">
                <tr>
                  <th className="py-2">Reg No</th>
                  <th>Student</th>
                  <th>Dept</th>
                  <th>Attendance</th>
                  <th>CGPA</th>
                  <th>Courses Evaluated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {reports.map((r) => (
                  <tr key={r.studentId}>
                    <td className="py-2.5 font-mono text-sky-300">{r.registerNumber}</td>
                    <td className="text-white">{r.fullName}</td>
                    <td>{r.department}</td>
                    <td className="text-emerald-300">{r.attendancePercentage}%</td>
                    <td className="text-amber-300">{r.cgpa}</td>
                    <td>{r.coursesEvaluated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}
    </PortalShell>
  );
}
