import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Globe, Menu, X, ArrowRight } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useLanguage } from '../../context/LanguageContext';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/case-studies', label: t.nav.caseStudies },
    { to: '/clients', label: t.nav.clients },
    { to: '/contact', label: t.nav.contact },
  ];

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-brand-400' : 'text-slate-200 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/95 backdrop-blur-md">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="HELP AND HAPPINESS Home" onClick={() => setMobileOpen(false)}>
          <BrandLogo light />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 lg:flex">
          <div
            className="inline-flex items-center rounded-full border border-white/15 bg-navy-900 p-1 text-xs font-semibold"
            role="group"
            aria-label="Language Switcher"
          >
            <Globe className="ml-2 mr-1.5 h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 transition ${
                lang === 'en' ? 'bg-brand-500 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('zh')}
              className={`rounded-full px-2.5 py-1 transition ${
                lang === 'zh' ? 'bg-brand-500 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              中文
            </button>
          </div>

          <Link to="/contact" className="btn-primary py-2.5 text-xs sm:text-sm">
            {t.nav.getQuote}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
            className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white"
            aria-label="Switch Language"
          >
            <Globe className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
            {t.nav.langSwitch}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white hover:bg-white/10"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-navy-950 px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-brand-500/15 text-brand-400'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-primary mt-2 w-full justify-center"
            >
              {t.nav.getQuote}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
