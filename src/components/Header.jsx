import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Globe, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { Link } from '../i18n/Link';
import { useLanguage } from '../i18n/context';
import { stripLangPrefix } from '../i18n/config';
import { primaryNavigation, navigationLabel } from '../data/siteNavigation';
import '../styles/header.css';

export default function Header() {
  const { lang, switchLanguage } = useLanguage();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const drawerRef = useRef(null);
  const toggleRef = useRef(null);
  const path = stripLangPrefix(pathname);
  const isAr = lang === 'ar';

  const close = (returnFocus = false) => {
    setOpen(false);
    setExpanded(null);
    if (returnFocus) requestAnimationFrame(() => toggleRef.current?.focus());
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      requestAnimationFrame(() => drawerRef.current?.querySelector('button, a')?.focus());
    }

    const onKeyDown = (event) => {
      if (!open) return;
      if (event.key === 'Escape') {
        close(true);
        return;
      }
      if (event.key !== 'Tab') return;
      const rootEl = drawerRef.current || headerRef.current;
      if (!rootEl) return;
      const focusable = [...rootEl.querySelectorAll('a, button, select, input')]
        .filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onBreakpoint = () => {
      if (window.innerWidth > 1100) close();
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onBreakpoint);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onBreakpoint);
    };
  }, [open]);

  const isActive = (entry) =>
    path === entry.path ||
    entry.groups?.some((group) => group.links.some((link) => link.path === path));

  return (
    <>
      {/* ── Main Site Header Navbar ───────────────────────────── */}
      <header ref={headerRef} className={`nh-site-navbar nh-navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <Link
          to="/"
          className="nh-logo"
          aria-label={isAr ? 'أكاديمية نطاق - الرئيسية' : 'Nitaq Academy - Home'}
          onClick={() => close()}
        >
          <img src="/images/logo-white.webp" alt="Nitaq Academy" width="142" height="53" fetchPriority="high" />
        </Link>

        {/* Desktop-only Navigation (Clean & Unaffected) */}
        <nav
          id="site-navigation"
          ref={navRef}
          className="nh-navigation desktop-only-nav"
          aria-label={isAr ? 'التنقل الرئيسي' : 'Main navigation'}
        >
          {primaryNavigation.map((entry) => (
            <div
              key={entry.id}
              className={`nh-nav-item ${entry.groups ? 'has-dropdown' : ''} ${entry.id === 'professional' ? 'has-mega-dropdown' : ''}`}
            >
              <Link
                to={entry.path}
                className={`nh-nav-link ${isActive(entry) ? 'is-active' : ''}`}
                aria-current={path === entry.path ? 'page' : undefined}
              >
                {navigationLabel(entry, lang)}
                {entry.groups && <ChevronDown size={13} className="nh-dropdown-caret" aria-hidden="true" />}
              </Link>

              {entry.groups && (
                <div id={`nav-${entry.id}`} className="nh-dropdown-menu">
                  <div
                    className={`nh-dropdown-mega ${
                      entry.id === 'professional'
                        ? 'four-col'
                        : entry.groups.length > 1
                        ? 'two-col'
                        : 'single-col'
                    }`}
                  >
                    {entry.groups.map((group) => (
                      <div key={group.label.en} className="nh-dropdown-column">
                        <strong>{navigationLabel(group, lang)}</strong>
                        <ul className="nh-dropdown-list">
                          {group.links.map((link) => (
                            <li key={link.path}>
                              <Link to={link.path}>{navigationLabel(link, lang)}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Header Right Actions */}
        <div className="nh-nav-actions">
          <button
            type="button"
            className="nh-language"
            onClick={() => {
              switchLanguage(isAr ? 'en' : 'ar');
              close();
            }}
            aria-label={isAr ? 'EN — Switch to English' : 'AR — Switch to Arabic'}
          >
            {isAr ? 'EN' : 'AR'}
          </button>

          <Link to="/contact" className="nh-nav-call desktop-call-btn">
            {isAr ? 'تواصل مع القبول' : 'Contact Admissions'}
            <ArrowUpRight size={15} />
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            ref={toggleRef}
            className="nh-menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={
              open
                ? isAr
                  ? 'إغلاق القائمة'
                  : 'Close navigation'
                : isAr
                ? 'فتح القائمة'
                : 'Open navigation'
            }
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* ── Mobile Dedicated Responsive Drawer ────────────────── */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        className={`nh-mobile-drawer ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        {/* Backdrop overlay */}
        <div className="nh-mobile-drawer-backdrop" onClick={() => close(true)} aria-hidden="true" />

        {/* Sliding Navigation Pane */}
        <div className="nh-mobile-drawer-pane" dir={isAr ? 'rtl' : 'ltr'}>
          {/* Drawer Top Bar */}
          <div className="nh-drawer-header">
            <Link
              to="/"
              className="nh-drawer-logo"
              aria-label={isAr ? 'أكاديمية نطاق - الرئيسية' : 'Nitaq Academy - Home'}
              onClick={() => close()}
            >
              <img src="/images/logo-white.webp" alt="Nitaq Academy" width="130" height="48" />
            </Link>

            <div className="nh-drawer-header-actions">
              <button
                type="button"
                className="nh-drawer-lang-btn"
                onClick={() => {
                  switchLanguage(isAr ? 'en' : 'ar');
                }}
                aria-label={isAr ? 'EN — Switch to English' : 'AR — التحويل للعربية'}
              >
                <Globe size={14} />
                <span>{isAr ? 'English' : 'العربية'}</span>
              </button>

              <button
                type="button"
                className="nh-drawer-close-btn"
                aria-label={isAr ? 'إغلاق القائمة' : 'Close navigation menu'}
                onClick={() => close(true)}
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Drawer Nav Items List */}
          <div className="nh-drawer-body">
            <div className="nh-drawer-nav-list">
              {primaryNavigation.map((entry) => {
                const hasGroups = Boolean(entry.groups && entry.groups.length > 0);
                const isExpanded = expanded === entry.id;

                if (hasGroups) {
                  return (
                    <div
                      key={entry.id}
                      className={`nh-mobile-nav-group-card ${isExpanded ? 'is-expanded' : ''}`}
                    >
                      {/* Accordion Row Header */}
                      <button
                        type="button"
                        className="nh-mobile-accordion-toggle"
                        aria-expanded={isExpanded}
                        onClick={() => setExpanded((curr) => (curr === entry.id ? null : entry.id))}
                      >
                        <span className="nh-mobile-nav-title">{navigationLabel(entry, lang)}</span>
                        <ChevronDown
                          size={18}
                          className={`nh-mobile-accordion-caret ${isExpanded ? 'is-rotated' : ''}`}
                        />
                      </button>

                      {/* Accordion Body */}
                      {isExpanded && (
                        <div className="nh-mobile-accordion-content">
                          {/* Overview Link for the category */}
                          <Link
                            to={entry.path}
                            className="nh-mobile-overview-link"
                            onClick={() => close()}
                          >
                            <span>
                              {isAr
                                ? `استكشف كافة برامج ${navigationLabel(entry, lang)}`
                                : `Explore All ${navigationLabel(entry, lang)}`}
                            </span>
                            <ArrowUpRight size={14} />
                          </Link>

                          {/* Sub Groups */}
                          {entry.groups.map((group) => (
                            <div key={group.label.en} className="nh-mobile-subgroup">
                              <span className="nh-mobile-subgroup-label">
                                {navigationLabel(group, lang)}
                              </span>
                              <ul className="nh-mobile-links-list">
                                {group.links.map((link) => (
                                  <li key={link.path}>
                                    <Link
                                      to={link.path}
                                      className={`nh-mobile-sublink ${path === link.path ? 'is-active' : ''}`}
                                      onClick={() => close()}
                                    >
                                      {navigationLabel(link, lang)}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                // Direct nav link without groups (e.g. About, Resources)
                return (
                  <div key={entry.id} className="nh-mobile-direct-card">
                    <Link
                      to={entry.path}
                      className={`nh-mobile-direct-link ${isActive(entry) ? 'is-active' : ''}`}
                      onClick={() => close()}
                    >
                      <span className="nh-mobile-nav-title">{navigationLabel(entry, lang)}</span>
                      <ArrowUpRight size={16} className="nh-mobile-arrow" />
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* Drawer Quick Actions & Admissions */}
            <div className="nh-drawer-footer">
              <Link to="/contact" className="nh-drawer-primary-cta" onClick={() => close()}>
                <span>{isAr ? 'تواصل مع فريق القبول' : 'Contact Admissions'}</span>
                <ArrowUpRight size={17} />
              </Link>

              <a
                href="https://wa.me/971527569908"
                target="_blank"
                rel="noopener noreferrer"
                className="nh-drawer-whatsapp-btn"
                onClick={() => close()}
              >
                <MessageCircle size={18} />
                <span>{isAr ? 'محادثة عبر الواتساب' : 'Chat on WhatsApp'}</span>
              </a>

              <div className="nh-drawer-contact-info">
                <a href="tel:+97165618882" className="nh-drawer-phone-link">
                  <Phone size={14} />
                  <span>+971 6 561 8882</span>
                </a>
                <span className="nh-drawer-location-badge">
                  {isAr ? 'الشارقة، الإمارات • المجاز 2' : 'Sharjah, UAE • Al Majaz 2'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
