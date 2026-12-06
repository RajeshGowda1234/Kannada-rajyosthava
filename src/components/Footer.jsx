import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext.jsx';

const links = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.history', to: '/history' },
  { key: 'nav.districts', to: '/districts' },
  { key: 'nav.kannadaLang', to: '/kannada-language' },
  { key: 'nav.poets', to: '/poets' },
  { key: 'nav.heritage', to: '/heritage' },
  { key: 'nav.places', to: '/famous-places' },
  { key: 'nav.culture', to: '/culture' },
  { key: 'nav.gallery', to: '/gallery' },
];

export default function Footer() {
  const { t, lang } = useLang();

  return (
    <footer style={{
      background: '#1A1A1A',
      color: 'rgba(255,255,255,0.8)',
      paddingTop: 56,
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 40,
          paddingBottom: 48,
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'linear-gradient(135deg, #C62828, #FFC107)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 800, fontSize: 22, flexShrink: 0,
              }}>ಕ</div>
              <div>
                <div style={{ fontFamily: 'Noto Sans Kannada, sans-serif', fontSize: 15, fontWeight: 700, color: '#fff' }}>
                  ಕರ್ನಾಟಕ ರಾಜ್ಯೋತ್ಸವ
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: 1 }}>
                  RAJYOTSAVA 2026
                </div>
              </div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.6)', marginBottom: 20 }}>
              {lang === 'kn'
                ? 'ಕರ್ನಾಟಕದ ಇತಿಹಾಸ, ಭಾಷೆ, ಸಂಸ್ಕೃತಿ ಮತ್ತು ಪರಂಪರೆಯನ್ನು ಆಚರಿಸುವ ಡಿಜಿಟಲ್ ಪೋರ್ಟಲ್.'
                : 'A digital portal celebrating the history, language, culture and heritage of Karnataka.'}
            </p>
            <div style={{
              display: 'inline-block',
              background: 'linear-gradient(90deg, #C62828, #FFC107)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              fontFamily: 'Noto Sans Kannada, sans-serif',
              fontSize: 18, fontWeight: 700,
            }}>
              ಜೈ ಕರ್ನಾಟಕ ಮಾತೆ! ❤️💛
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ color: '#FFC107', fontSize: 14, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 20 }}>
              {t('footer.quickLinks')}
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {links.slice(0, 5).map(l => (
                <li key={l.to}>
                  <Link to={l.to} style={{
                    color: 'rgba(255,255,255,0.65)',
                    fontSize: 14,
                    fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = '#FFC107'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
                  >
                    <span style={{ color: '#C62828', fontSize: 10 }}>▸</span>
                    {t(l.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 style={{ color: '#FFC107', fontSize: 14, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 20 }}>
              {lang === 'kn' ? 'ಇನ್ನಷ್ಟು' : 'More'}
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {links.slice(5).map(l => (
                <li key={l.to}>
                  <Link to={l.to} style={{
                    color: 'rgba(255,255,255,0.65)',
                    fontSize: 14,
                    fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = '#FFC107'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
                  >
                    <span style={{ color: '#C62828', fontSize: 10 }}>▸</span>
                    {t(l.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Karnataka Pride */}
          <div>
            <h3 style={{ color: '#FFC107', fontSize: 14, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 20 }}>
              {lang === 'kn' ? 'ಕರ್ನಾಟಕ' : 'Karnataka'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { kn: '🏛️ ೩೧ ಜಿಲ್ಲೆಗಳು', en: '🏛️ 31 Districts' },
                { kn: '📜 ೧,೫೦೦+ ವರ್ಷ ಇತಿಹಾಸ', en: '📜 1,500+ years of history' },
                { kn: '🌐 ಶಾಸ್ತ್ರೀಯ ಭಾಷೆ', en: '🌐 Classical Language' },
                { kn: '🏆 ೮ ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ', en: '🏆 8 Jnanpith Awards' },
                { kn: '🌿 UNESCO ಪರಂಪರೆ ತಾಣಗಳು', en: '🌿 UNESCO Heritage Sites' },
              ].map((item, i) => (
                <div key={i} style={{
                  fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                  fontSize: 13, color: 'rgba(255,255,255,0.65)',
                }}>
                  {lang === 'kn' ? item.kn : item.en}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          padding: '24px 0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 12,
        }}>
          <div style={{ fontFamily: 'Noto Sans Kannada, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
            {t('footer.copyright')}
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
            Made with ❤️ for Karnataka | ಕರ್ನಾಟಕಕ್ಕಾಗಿ ❤️
          </div>
        </div>
      </div>
    </footer>
  );
}
