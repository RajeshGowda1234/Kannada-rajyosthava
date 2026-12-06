import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useLang } from '../context/LanguageContext.jsx';

const navLinks = [
  { key: 'nav.home',        to: '/' },
  { key: 'nav.history',     to: '/history' },
  { key: 'nav.districts',   to: '/districts' },
  { key: 'nav.kannadaLang', to: '/kannada-language' },
  { key: 'nav.poets',       to: '/poets' },
  { key: 'nav.heritage',    to: '/heritage' },
  { key: 'nav.places',      to: '/famous-places' },
  { key: 'nav.culture',     to: '/culture' },
  { key: 'nav.gallery',     to: '/gallery' },
];

export default function Navbar() {
  const { lang, toggleLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  const handleNavClick = () => setOpen(false);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(255,255,255,0.97)' : '#fff',
        borderBottom: '1px solid #E8E0D0',
        boxShadow: scrolled ? '0 2px 16px rgba(0,0,0,0.08)' : 'none',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        transition: 'all 0.3s ease',
        height: '72px',
        display: 'flex', alignItems: 'center',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          {/* Logo */}
          <Link to="/" onClick={handleNavClick} style={{
            display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none'
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'linear-gradient(135deg, #C62828, #FFC107)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 800, fontSize: 18, flexShrink: 0,
            }}>ಕ</div>
            <div>
              <div style={{ fontFamily: 'Noto Sans Kannada, sans-serif', fontSize: 14, fontWeight: 700, color: '#C62828', lineHeight: 1 }}>
                ಕರ್ನಾಟಕ ರಾಜ್ಯೋತ್ಸವ
              </div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, color: '#777', letterSpacing: 1 }}>
                RAJYOTSAVA 2026
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 2 }} className="desktop-nav">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                style={({ isActive }) => ({
                  fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                  fontSize: lang === 'kn' ? 13 : 13,
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#C62828' : '#444',
                  padding: '6px 10px',
                  borderRadius: 6,
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.2s',
                  borderBottom: isActive ? '2px solid #C62828' : '2px solid transparent',
                })}
              >
                {t(link.key)}
              </NavLink>
            ))}
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              title={lang === 'kn' ? 'Switch to English' : 'ಕನ್ನಡಕ್ಕೆ ಬದಲಿಸಿ'}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 14px',
                background: '#FFF8E7',
                border: '1.5px solid #E8E0D0',
                borderRadius: 8,
                cursor: 'pointer',
                fontFamily: lang === 'kn' ? 'Inter, sans-serif' : 'Noto Sans Kannada, sans-serif',
                fontSize: 13, fontWeight: 600, color: '#C62828',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#C62828'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#C62828'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#FFF8E7'; e.currentTarget.style.color = '#C62828'; e.currentTarget.style.borderColor = '#E8E0D0'; }}
            >
              <Globe size={14} />
              {lang === 'kn' ? 'EN' : 'ಕನ್ನಡ'}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle Menu"
              style={{
                display: 'none',
                background: 'none', border: 'none', cursor: 'pointer',
                padding: 8, color: '#333', borderRadius: 6,
              }}
              className="hamburger-btn"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 999,
          background: 'rgba(0,0,0,0.4)',
        }} onClick={() => setOpen(false)}>
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: 'absolute', top: 0, right: 0, bottom: 0,
              width: '80%', maxWidth: 320,
              background: '#fff',
              overflowY: 'auto',
              padding: '80px 0 24px',
              boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
            }}
          >
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={handleNavClick}
                style={({ isActive }) => ({
                  display: 'block',
                  fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                  fontSize: 16,
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#C62828' : '#333',
                  padding: '14px 24px',
                  borderBottom: '1px solid #f0f0f0',
                  textDecoration: 'none',
                  background: isActive ? 'rgba(198,40,40,0.05)' : 'transparent',
                  borderLeft: isActive ? '3px solid #C62828' : '3px solid transparent',
                  transition: 'all 0.2s',
                })}
              >
                {t(link.key)}
              </NavLink>
            ))}
            <div style={{ padding: '16px 24px' }}>
              <button
                onClick={() => { toggleLang(); setOpen(false); }}
                style={{
                  width: '100%', padding: '12px 20px',
                  background: '#C62828', color: '#fff',
                  border: 'none', borderRadius: 8,
                  cursor: 'pointer', fontSize: 15, fontWeight: 600,
                  fontFamily: lang === 'kn' ? 'Inter' : 'Noto Sans Kannada, sans-serif',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                }}
              >
                <Globe size={16} />
                {lang === 'kn' ? 'Switch to English' : 'ಕನ್ನಡಕ್ಕೆ ಬದಲಿಸಿ'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Spacer */}
      <div style={{ height: 72 }} />

      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
