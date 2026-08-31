import React from 'react';
import { Link } from 'react-router-dom';
import { LinkedInIcon, InstagramIcon, WhatsAppIcon } from './icons';
import { useTheme } from '../context/ThemeContext';

const FooterLink: React.FC<{ to: string; children: React.ReactNode; external?: boolean }> = ({ to, children, external }) => {
  const cls = "group flex items-center gap-2.5 text-slate-600 dark:text-slate-300 hover:text-cyan-300 transition-all duration-200 text-base font-medium";
  return external ? (
    <a href={to} target="_blank" rel="noreferrer" className={cls}>
      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-200 shrink-0" />
      {children}
    </a>
  ) : (
    <Link to={to} className={cls}>
      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-200 shrink-0" />
      {children}
    </Link>
  );
};

export const Footer: React.FC = () => {
  const { theme } = useTheme();
  return (
    <footer
      className="relative text-[#0f172a] dark:text-white overflow-hidden border-t-[2px] border-cyan-400 shadow-[0_-5px_30px_rgba(34,211,238,0.4),inset_0_5px_20px_rgba(34,211,238,0.15)] transition-colors duration-300"
      style={{
        background: theme === 'dark'
          ? 'linear-gradient(180deg, #060e20 0%, #04091a 100%)'
          : 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)',
        fontFamily: "'Inter', 'Outfit', 'Segoe UI', system-ui, sans-serif",
        borderTopLeftRadius: '3rem',
        borderTopRightRadius: '3rem',
      }}
    >
      {/* Ambient orbs */}
      <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-purple-600/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-32 rounded-full bg-cyan-500/6 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-16 pb-10">

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">

          {/* Brand — spans 4 cols */}
          <div className="lg:col-span-4 space-y-7">
            <Link to="/" className="inline-flex items-center gap-5 group">
              <div className="relative w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-cyan-400/50 transition-colors duration-300 overflow-hidden shadow-lg shadow-cyan-900/10">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <img
                  src="/acm-bvrit-logo1.png"
                  alt="BVRIT ACM Logo"
                  className="w-14 h-14 object-contain relative z-10"
                />
              </div>
              <div>
                <p className="text-[#0f172a] dark:text-white font-extrabold text-2xl tracking-tight leading-none" style={{ fontFamily: "'Outfit', 'Inter', sans-serif" }}>
                  BVRIT ACM
                </p>
                <p className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em] mt-1">Student Chapter</p>
              </div>
            </Link>

            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed max-w-xs">
              Advancing Computing as a Science & Profession. Building the next generation of tech leaders through collaboration, innovation, and community.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-4 pt-1">
              {[
                { href: "https://chat.whatsapp.com/CLfZE6hsbw1JFqKWmEZ31o", icon: <WhatsAppIcon />, hover: "hover:text-emerald-400 hover:border-emerald-400/50 hover:shadow-emerald-500/20" },
                { href: "https://www.linkedin.com/in/bvrit-acm", icon: <LinkedInIcon />, hover: "hover:text-blue-400 hover:border-blue-400/50 hover:shadow-blue-500/20" },
                { href: "https://www.instagram.com/acm_bvritn?igsh=MTNsdXltcmZ1Y2ZtZg==", icon: <InstagramIcon />, hover: "hover:text-pink-400 hover:border-pink-400/50 hover:shadow-pink-500/20" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-11 h-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 transition-all duration-200 hover:scale-110 hover:bg-white/10 shadow-lg ${s.hover}`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links — spans 2 cols */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-400 mb-7">Navigate</h4>
            <ul className="space-y-4">
              <li><FooterLink to="/about">About Us</FooterLink></li>
              <li><FooterLink to="/events">Events</FooterLink></li>
              <li><FooterLink to="/team">Our Team</FooterLink></li>
              <li><FooterLink to="/gallery">Gallery</FooterLink></li>
              <li><FooterLink to="/contact">Contact</FooterLink></li>
            </ul>
          </div>

          {/* Resources — spans 3 cols */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-400 mb-7">Resources</h4>
            <ul className="space-y-4">
              <li><FooterLink to="https://dl.acm.org" external>ACM Digital Library</FooterLink></li>
              <li><FooterLink to="https://www.acm.org/membership" external>Membership</FooterLink></li>
              <li><FooterLink to="https://www.acm.org/code-of-ethics" external>Code of Conduct</FooterLink></li>
              <li><FooterLink to="/contact">Contact Support</FooterLink></li>
            </ul>
          </div>

          {/* Contact — spans 3 cols */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-400 mb-7">Get in Touch</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                  BVRIT Narsapur, Vishnupur,<br />Telangana 502313
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <a
                  href="mailto:studentchaptercsm@bvrit.ac.in"
                  className="text-slate-600 dark:text-slate-300 hover:text-cyan-300 transition-colors text-base break-all leading-relaxed"
                >
                  studentchaptercsm@bvrit.ac.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{ borderTop: theme === 'dark' ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(15,23,42,0.08)' }}
        >
          <p className="text-slate-500 dark:text-slate-400 text-sm tracking-wide">
            © {new Date().getFullYear()} BVRIT ACM Student Chapter. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <p className="text-slate-400 dark:text-slate-500 text-sm">Powered by BVRIT ACM Tech Team</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;