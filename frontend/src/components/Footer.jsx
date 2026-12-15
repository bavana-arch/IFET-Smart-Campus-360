import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, ExternalLink } from 'lucide-react';
import { IfetLogo } from './IfetLogo';
import { INSTITUTION_INFO } from '../data/institutionData';

export function Footer() {
  return (
    <footer className="relative border-t border-blue-900/10 bg-[#EFF6FF] text-slate-700 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <IfetLogo size={46} subtitle="Smart Campus 360" />
            <p className="text-sm text-slate-600 leading-relaxed">
              Managed by the <strong className="text-[#0A224E]">{INSTITUTION_INFO.trust}</strong> since{' '}
              {INSTITUTION_INFO.establishedYear}. {INSTITUTION_INFO.status}, {INSTITUTION_INFO.affiliation}.
            </p>
            <div className="flex flex-wrap gap-2">
              {INSTITUTION_INFO.accreditations.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white text-[#0F3D91] border border-blue-200 shadow-sm"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Public Modules */}
          <div>
            <h3 className="font-display font-bold text-[#0A224E] text-sm uppercase tracking-wider mb-4">
              Public Website
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ['About IFET', '/about'],
                ['Vision & Mission', '/vision-mission'],
                ['Academics', '/academics'],
                ['Departments', '/departments'],
                ['Admissions & Enquiry', '/admissions'],
                ['Placements', '/placements'],
                ['Campus Facilities', '/facilities'],
                ['Events & Activities', '/events'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-slate-600 hover:text-[#0F3D91] font-medium transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Digital Campus & Portals */}
          <div>
            <h3 className="font-display font-bold text-[#0A224E] text-sm uppercase tracking-wider mb-4">
              Smart Campus 360
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ['Student Portal', '/login?role=STUDENT'],
                ['Faculty Portal', '/login?role=FACULTY'],
                ['Admin Portal', '/login?role=ADMIN'],
                ['Smart Notice Board', '/notices'],
                ['Digital Library', '/library'],
                ['Alumni Network', '/alumni'],
                ['Grievance Portal', '/grievance'],
                ['Lost & Found', '/lost-found'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-slate-600 hover:text-[#0F3D91] font-medium transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-display font-bold text-[#0A224E] text-sm uppercase tracking-wider mb-4">
              Contact Campus
            </h3>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0F3D91] shrink-0 mt-1" />
                <span>{INSTITUTION_INFO.location.fullAddress}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#0F3D91] shrink-0 mt-1" />
                <div className="space-y-0.5">
                  {INSTITUTION_INFO.contact.phones.map((phone) => (
                    <div key={phone}>{phone}</div>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#0F3D91] shrink-0 mt-1" />
                <div className="space-y-0.5">
                  <div>
                    General:{' '}
                    <a
                      href={`mailto:${INSTITUTION_INFO.contact.emails.general}`}
                      className="text-[#0F3D91] font-medium hover:underline"
                    >
                      {INSTITUTION_INFO.contact.emails.general}
                    </a>
                  </div>
                  <div>
                    Placement:{' '}
                    <a
                      href={`mailto:${INSTITUTION_INFO.contact.emails.placement}`}
                      className="text-[#0F3D91] font-medium hover:underline"
                    >
                      {INSTITUTION_INFO.contact.emails.placement}
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Globe className="w-4 h-4 text-amber-600 shrink-0" />
                <a
                  href={INSTITUTION_INFO.contact.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#0A224E] font-semibold hover:underline"
                >
                  www.ifet.ac.in <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-blue-900/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} IFET College of Engineering (Autonomous), Villupuram. All rights reserved.
          </p>
          <p>IFET Smart Campus 360 • Unified Digital Campus Platform</p>
        </div>
      </div>
    </footer>
  );
}
