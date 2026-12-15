import React from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export function StatusAlert({ loading, error, success }) {
  if (!loading && !error && !success) return null;

  if (loading) {
    return (
      <div className="flex items-center gap-2.5 rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-[#0F3D91]">
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
        <span>{typeof loading === 'string' ? loading : 'Processing request...'}</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-start gap-2.5 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
        <span>{error}</span>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800">
      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
      <span>{success}</span>
    </div>
  );
}
