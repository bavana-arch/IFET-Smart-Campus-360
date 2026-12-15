import React, { useEffect, useState } from 'react';
import { Bell, BookMarked, HelpCircle, PackageSearch, ShieldAlert, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GlassCard } from '../components/GlassCard';
import { StatusAlert } from '../components/StatusAlert';
import { apiRequest } from '../services/apiClient';
import { DEPARTMENTS_CATALOG } from '../data/institutionData';

export function NoticesPage() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/api/public/notices')
      .then(setNotices)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader
        badge="Smart Notice Board"
        title="Campus Circulars & Announcements"
        subtitle="Official notices published from the Admin and Faculty portals."
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-4">
        <StatusAlert loading={loading ? 'Loading notices...' : false} error={error} />
        {notices.map((n) => (
          <GlassCard key={n.id} className="p-6 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-amber-300" />
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-300">
                  {n.category}
                </span>
                {n.pinned && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-300">
                    Pinned
                  </span>
                )}
              </div>
              <span className="text-xs text-slate-400">Audience: {n.targetRole}</span>
            </div>
            <h2 className="font-display font-bold text-lg text-white">{n.title}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{n.content}</p>
            <div className="text-xs text-slate-400 pt-1">Posted by: {n.postedBy}</div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function LibraryPage() {
  const [items, setItems] = useState([]);
  const [dept, setDept] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    const query = dept === 'ALL' ? '' : `?department=${encodeURIComponent(dept)}`;
    apiRequest(`/api/public/library${query}`)
      .then(setItems)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [dept]);

  return (
    <div>
      <PageHeader
        badge="Digital Library"
        title="IFET Digital Resource Catalog"
        subtitle="Browse department textbooks, e-books, reference manuals, and case study packs."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <div className="flex flex-wrap gap-2">
          {['ALL', ...DEPARTMENTS_CATALOG.map((d) => d.code)].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setDept(code)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                dept === code ? 'bg-sky-500/25 text-sky-200 ring-1 ring-sky-400/40' : 'bg-white/5 text-slate-400'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
        <StatusAlert loading={loading ? 'Searching library catalog...' : false} error={error} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((book) => (
            <GlassCard key={book.id} className="p-6 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-sky-400">{book.departmentCode}</span>
                <span className="text-slate-400">{book.resourceType}</span>
              </div>
              <BookMarked className="w-5 h-5 text-amber-300" />
              <h2 className="font-display font-bold text-base text-white">{book.title}</h2>
              <p className="text-xs text-slate-300">Author: {book.author}</p>
              <div className="text-xs text-slate-400">
                Code: {book.isbnOrCode} • Copies: {book.availableCopies}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AlumniPage() {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/api/public/alumni')
      .then(setAlumni)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader
        badge="Alumni Network"
        title="IFET Alumni Connect"
        subtitle="Connect with IFET graduates for career mentoring and technical guidance (alumni@ifet.ac.in)."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <StatusAlert loading={loading ? 'Loading alumni directory...' : false} error={error} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {alumni.map((al) => (
            <GlassCard key={al.id} className="p-6 space-y-2">
              <Users className="w-6 h-6 text-sky-400" />
              <h2 className="font-display font-bold text-lg text-white">{al.fullName}</h2>
              <p className="text-xs font-mono text-amber-300">
                Batch {al.graduationYear} • {al.departmentCode}
              </p>
              <p className="text-sm text-slate-300">{al.jobRole}</p>
              <p className="text-xs text-slate-400">
                {al.currentCompany} • {al.city}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

export function GrievancePage() {
  const [form, setForm] = useState({
    reporterName: '',
    reporterEmail: '',
    category: 'Academic',
    subject: '',
    description: '',
  });
  const [lookupEmail, setLookupEmail] = useState('');
  const [tickets, setTickets] = useState([]);
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: '' });
    try {
      const res = await apiRequest('/api/public/grievances', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setStatus({
        loading: false,
        error: '',
        success: `${res.message} Ticket #${res.ticketId} (${res.status})`,
      });
      setForm({ reporterName: '', reporterEmail: '', category: 'Academic', subject: '', description: '' });
    } catch (err) {
      setStatus({ loading: false, error: err.message, success: '' });
    }
  };

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!lookupEmail.trim()) return;
    setStatus({ loading: true, error: '', success: '' });
    try {
      const data = await apiRequest(`/api/public/grievances?email=${encodeURIComponent(lookupEmail)}`);
      setTickets(data);
      setStatus({ loading: false, error: '', success: `Found ${data.length} grievance ticket(s).` });
    } catch (err) {
      setStatus({ loading: false, error: err.message, success: '' });
    }
  };

  return (
    <div>
      <PageHeader
        badge="Grievance Redressal"
        title="Campus Grievance Portal"
        subtitle="Submit academic, infrastructure, hostel, or transport grievances and track resolution status."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="p-6 space-y-4" hover={false}>
          <div className="flex items-center gap-2 text-white font-display font-bold text-xl">
            <ShieldAlert className="w-5 h-5 text-amber-300" />
            <span>Submit Grievance</span>
          </div>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              required
              type="text"
              value={form.reporterName}
              onChange={(e) => setForm({ ...form, reporterName: e.target.value })}
              placeholder="Your Name *"
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white"
            />
            <input
              required
              type="email"
              value={form.reporterEmail}
              onChange={(e) => setForm({ ...form, reporterEmail: e.target.value })}
              placeholder="Email Address *"
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2.5 text-sm text-white"
            >
              <option value="Academic">Academic</option>
              <option value="Hostel & Dining">Hostel & Dining</option>
              <option value="Transport">Transport</option>
              <option value="Infrastructure">Infrastructure</option>
              <option value="General">General</option>
            </select>
            <input
              required
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Subject *"
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white"
            />
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the issue clearly *"
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white"
            />
            <StatusAlert
              loading={status.loading ? 'Submitting grievance...' : false}
              error={status.error}
              success={status.success}
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#0F3D91] to-[#1E64D8]"
            >
              Submit Grievance
            </button>
          </form>
        </GlassCard>

        <GlassCard className="p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-xl text-white">Track Ticket Status</h2>
          <form onSubmit={handleLookup} className="flex gap-2">
            <input
              type="email"
              value={lookupEmail}
              onChange={(e) => setLookupEmail(e.target.value)}
              placeholder="Enter reporter email"
              className="flex-1 rounded-xl bg-white/5 border border-white/15 px-4 py-2 text-sm text-white"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-sky-500/20 text-sky-200 text-sm font-semibold border border-sky-400/30"
            >
              Check
            </button>
          </form>
          <div className="space-y-3">
            {tickets.map((t) => (
              <div key={t.id} className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-sky-300 font-semibold">Ticket #{t.id} • {t.category}</span>
                  <span className="text-amber-300 font-semibold">{t.status}</span>
                </div>
                <div className="font-semibold text-sm text-white">{t.subject}</div>
                {t.adminRemarks && <div className="text-xs text-emerald-300">Admin Remarks: {t.adminRemarks}</div>}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

export function LostFoundPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ itemName: '', itemType: 'LOST', location: '', contactInfo: '', description: '' });
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  const loadItems = () => {
    apiRequest('/api/public/lost-found')
      .then(setItems)
      .catch((err) => setStatus((s) => ({ ...s, error: err.message })));
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: '' });
    try {
      await apiRequest('/api/public/lost-found', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setStatus({ loading: false, error: '', success: 'Lost & Found item posted to campus board.' });
      setForm({ itemName: '', itemType: 'LOST', location: '', contactInfo: '', description: '' });
      loadItems();
    } catch (err) {
      setStatus({ loading: false, error: err.message, success: '' });
    }
  };

  return (
    <div>
      <PageHeader
        badge="Campus Utility"
        title="Lost & Found Board"
        subtitle="Report misplaced or found items across IFET Nagar campus."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <GlassCard className="lg:col-span-5 p-6 space-y-4" hover={false}>
          <h2 className="font-display font-bold text-xl text-white">Report an Item</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              required
              type="text"
              value={form.itemName}
              onChange={(e) => setForm({ ...form, itemName: e.target.value })}
              placeholder="Item Name *"
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white"
            />
            <select
              value={form.itemType}
              onChange={(e) => setForm({ ...form, itemType: e.target.value })}
              className="w-full rounded-xl bg-[#0B1630] border border-white/15 px-4 py-2.5 text-sm text-white"
            >
              <option value="LOST">LOST</option>
              <option value="FOUND">FOUND</option>
            </select>
            <input
              required
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Campus Location *"
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white"
            />
            <input
              required
              type="text"
              value={form.contactInfo}
              onChange={(e) => setForm({ ...form, contactInfo: e.target.value })}
              placeholder="Contact Email / Phone *"
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white"
            />
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Description..."
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white"
            />
            <StatusAlert
              loading={status.loading ? 'Posting item...' : false}
              error={status.error}
              success={status.success}
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-[#0F3D91] hover:bg-[#1E64D8]"
            >
              Post to Board
            </button>
          </form>
        </GlassCard>

        <div className="lg:col-span-7 space-y-4">
          {items.map((it) => (
            <GlassCard key={it.id} className="p-5 flex items-start gap-4">
              <PackageSearch className="w-6 h-6 text-sky-400 shrink-0 mt-1" />
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      it.itemType === 'FOUND' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {it.itemType}
                  </span>
                  <span className="text-xs text-slate-400">{it.reportedDate}</span>
                </div>
                <h3 className="font-display font-bold text-base text-white">{it.itemName}</h3>
                <p className="text-xs text-slate-300">{it.description}</p>
                <div className="text-xs text-slate-400">
                  Location: {it.location} • Contact: {it.contactInfo}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FaqPage({ onOpenAi }) {
  const [faqs, setFaqs] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/api/public/faq')
      .then(setFaqs)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <PageHeader
        badge="Smart FAQ"
        title="Frequently Asked Questions"
        subtitle="Verified institutional answers powered by IFET Smart Campus 360."
        action={
          <button
            type="button"
            onClick={onOpenAi}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-sky-500/20 text-sky-200 border border-sky-400/30"
          >
            Ask Smart FAQ AI
          </button>
        }
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-4">
        <StatusAlert error={error} />
        {faqs.map((f) => (
          <GlassCard key={f.question} className="p-6 space-y-2">
            <div className="flex items-center gap-2 text-sky-300 font-display font-bold text-base">
              <HelpCircle className="w-5 h-5 shrink-0" />
              <span>{f.question}</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed pl-7">{f.answer}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
