import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Lock, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { isSafeExternalUrl } from '../lib/firebase';

const NAV_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/news', label: 'News' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { settings } = useCms();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return <>{children}</>;
  }

  const cleanWhatsapp = (settings.whatsappNumber || '').replace(/[^0-9]/g, '');
  const whatsappHref = cleanWhatsapp
    ? `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent('Hello Ebenezer Investments, I would like to enquire about your services.')}`
    : '';

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0B1D3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
          >
            {settings.businessName || 'Ebenezer Investments'}
          </Link>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 ${
                    isActive
                      ? 'text-[#0B1D3A] border-[#C59B27]'
                      : 'text-slate-600 border-transparent hover:text-[#0B1D3A] hover:border-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA Action */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0B1D3A] hover:bg-[#132C54] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
            >
              Contact Us
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0B1D3A] hover:bg-slate-50 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2"
          >
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#0B1D3A] hover:bg-slate-50"
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B1D3A]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="block text-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#0B1D3A] hover:bg-[#132C54]"
              >
                Contact Us
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Quiet Corporate Footer */}
      <footer className="bg-[#0B1D3A] text-slate-200 border-t border-[#132C54]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <p className="font-display text-xl font-bold text-white">{settings.businessName}</p>
              <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                {settings.headline}
              </p>
              <p className="text-xs text-slate-400">
                Executive Director: {settings.directorName}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C59B27] hover:text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    WhatsApp Office
                  </a>
                )}
                {isSafeExternalUrl(settings.facebookUrl) && (
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-slate-300 hover:text-white transition-colors"
                  >
                    Facebook
                  </a>
                )}
                {isSafeExternalUrl(settings.linkedinUrl) && (
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-slate-300 hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                )}
                {isSafeExternalUrl(settings.instagramUrl) && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-slate-300 hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                )}
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#C59B27]">Navigation</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#C59B27]">Lilongwe Office</p>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{settings.officeAddress}</span>
                </li>
                {settings.contactEmail && (
                  <li className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#C59B27] shrink-0" aria-hidden="true" />
                    <a href={`mailto:${settings.contactEmail}`} className="hover:text-white transition-colors">
                      {settings.contactEmail}
                    </a>
                  </li>
                )}
                {settings.contactPhone && (
                  <li className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#C59B27] shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${settings.contactPhone.replace(/[^+\d]/g, '')}`}
                      className="hover:text-white transition-colors tabular-nums"
                    >
                      {settings.contactPhone}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} {settings.businessName}. Lilongwe, Malawi.</p>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#C59B27] transition-colors"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              Administrator CMS
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
