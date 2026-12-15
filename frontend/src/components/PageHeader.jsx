import React from 'react';

export function PageHeader({ badge, title, subtitle, action }) {
  return (
    <section className="relative tech-grid-bg bg-gradient-to-br from-white via-[#EFF6FF] to-[#E0F2FE]/60 border-b border-blue-900/10 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          {badge && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-100 text-[#0F3D91] ring-1 ring-blue-200">
              {badge}
            </span>
          )}
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0A224E] tracking-tight">
            {title}
          </h1>
          {subtitle && <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{subtitle}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </section>
  );
}
