import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, BookOpen, Landmark, Palette, ChevronDown } from 'lucide-react';
import { useLang } from '../context/LanguageContext.jsx';
import { districts } from '../data/districts.js';
import { poets } from '../data/poets.js';
import { heritageMonuments as heritage } from '../data/heritage.js';

/* ── Animated Counter ── */
function Counter({ target, suffix = '', grouped = true }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 1800;
        const startTime = performance.now();
        const tick = (now) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(ease * target));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  const text = grouped ? count.toLocaleString('en-US') : String(count);
  return <span ref={ref}>{text}{suffix}</span>;
}

/* ── ImageCard ── */
function ImageCard({ image, imageAlt, title, subtitle, to, lang }) {
  return (
    <Link to={to} style={{ textDecoration: 'none' }}>
      <div className="card" style={{ cursor: 'pointer' }}>
        <div style={{ position: 'relative', overflow: 'hidden', height: 200 }}>
          <img
            src={image}
            alt={imageAlt?.[lang] || imageAlt?.en || ''}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
            loading="lazy"
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
            onError={e => { e.currentTarget.style.opacity = '0.3'; }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)',
          }} />
        </div>
        <div style={{ padding: '16px 20px' }}>
          <h3 style={{
            fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
            fontSize: lang === 'kn' ? 16 : 17, fontWeight: 700,
            color: '#1A1A1A', marginBottom: 6,
          }}>{title}</h3>
          {subtitle && <p style={{ fontSize: 13, color: '#777', lineHeight: 1.5 }}>{subtitle}</p>}
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const { lang, t, tObj } = useLang();

  const stats = [
    { value: 1956, label: t('home.stat1Label'), suffix: '', icon: '🏛️', grouped: false },
    { value: 31,   label: t('home.stat2Label'), suffix: '', icon: '📍' },
    { value: 1973, label: t('home.stat3Label'), suffix: '', icon: '📜', grouped: false },
    { value: 1500, label: t('home.stat4Label'), suffix: '+', icon: '📚' },
  ];

  const features = [
    { icon: <MapPin size={28} />, title: lang === 'kn' ? '೩೧ ಜಿಲ್ಲೆಗಳು' : '31 Districts', desc: lang === 'kn' ? 'ಪ್ರತಿ ಜಿಲ್ಲೆಯ ವಿಶೇಷ ಮಾಹಿತಿ' : 'Detailed info on every district', to: '/districts' },
    { icon: <BookOpen size={28} />, title: lang === 'kn' ? 'ಕನ್ನಡ ಭಾಷೆ' : 'Kannada Language', desc: lang === 'kn' ? '೨,೫೦೦+ ವರ್ಷ ಭಾಷಾ ಇತಿಹಾಸ' : '2,500+ years of language history', to: '/kannada-language' },
    { icon: <Landmark size={28} />, title: lang === 'kn' ? 'ಐತಿಹಾಸಿಕ ಪರಂಪರೆ' : 'Heritage', desc: lang === 'kn' ? 'UNESCO ಸ್ಮಾರಕಗಳು ಮತ್ತು ದೇವಾಲಯಗಳು' : 'UNESCO monuments & temples', to: '/heritage' },
    { icon: <Palette size={28} />, title: lang === 'kn' ? 'ಕಲೆ ಮತ್ತು ಸಂಸ್ಕೃತಿ' : 'Art & Culture', desc: lang === 'kn' ? 'ಜಾನಪದ, ನೃತ್ಯ ಮತ್ತು ಸಂಪ್ರದಾಯ' : 'Folk arts, dances & traditions', to: '/culture' },
  ];

  const featuredDistricts = districts.slice(0, 4);
  const featuredPoets = poets.slice(0, 4);
  const featuredHeritage = heritage.slice(0, 4);

  return (
    <>
      {/* ── HERO ── */}
      <section style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        {/* Background Image */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Illuminated_Mysore_palace_at_night.JPG/1280px-Illuminated_Mysore_palace_at_night.JPG)',
          backgroundSize: 'cover', backgroundPosition: 'center',
        }} />
        {/* Overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(140,20,20,0.92) 0%, rgba(40,10,10,0.88) 50%, rgba(0,0,0,0.75) 100%)',
        }} />

        {/* Decorative pattern */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0 L80 40 L40 80 L0 40 Z' fill='none' stroke='%23FFC107' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '80px 24px' }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: 'rgba(255,193,7,0.15)',
              border: '1px solid rgba(255,193,7,0.4)',
              borderRadius: 100, padding: '8px 20px', marginBottom: 28,
            }}
          >
            <span style={{ fontSize: 18 }}>🌟</span>
            <span style={{ fontFamily: 'Noto Sans Kannada, sans-serif', color: '#FFE082', fontSize: 14, fontWeight: 600 }}>
              {t('home.rajyotsava2026')}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: 'Noto Sans Kannada, sans-serif',
              fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.1,
              marginBottom: 20,
              textShadow: '0 2px 20px rgba(0,0,0,0.4)',
            }}
          >
            {lang === 'kn' ? 'ನಮ್ಮ ನಾಡು,' : 'Our Land,'}
            <br />
            <span style={{ color: '#FFD54F' }}>
              {lang === 'kn' ? 'ನಮ್ಮ ಹೆಮ್ಮೆ!' : 'Our Pride!'}
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
              fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
              color: 'rgba(255,255,255,0.88)',
              maxWidth: 680, margin: '0 auto 16px',
              lineHeight: 1.7,
            }}
          >
            {t('home.heroSub')}
          </motion.p>

          {/* Date */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{
              fontFamily: 'Noto Sans Kannada, sans-serif',
              fontSize: 15,
              color: 'rgba(255,255,255,0.65)',
              marginBottom: 40,
            }}
          >
            {t('home.years70')} • {t('home.dateRange')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Link to="/districts" className="btn-primary" style={{ fontSize: 15, padding: '14px 28px' }}>
              {t('home.exploreBtn')} <ArrowRight size={18} />
            </Link>
            <Link to="/heritage" className="btn-secondary" style={{ fontSize: 15, padding: '14px 28px' }}>
              {t('home.heritageBtn')}
            </Link>
          </motion.div>

          {/* Scroll cue */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ marginTop: 56, color: 'rgba(255,255,255,0.4)' }}
          >
            <ChevronDown size={28} />
          </motion.div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: '#1A1A1A', padding: '56px 0' }}>
        <div className="container">
          <div className="grid-4">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  textAlign: 'center', padding: '32px 16px',
                  borderRadius: 12, background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div style={{ fontSize: 36, marginBottom: 12 }}>{s.icon}</div>
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 700,
                  color: '#FFC107',
                  lineHeight: 1,
                  marginBottom: 8,
                }}>
                  <Counter target={s.value} suffix={s.suffix} grouped={s.grouped !== false} />
                </div>
                <div style={{
                  fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                  fontSize: 13, color: 'rgba(255,255,255,0.6)', fontWeight: 500,
                }}>
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT KARNATAKA ── */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
            <div className="section-badge" style={{ marginBottom: 20, display: 'inline-flex' }}>
              🌿 {lang === 'kn' ? 'ಕರ್ನಾಟಕದ ಬಗ್ಗೆ' : 'About Karnataka'}
            </div>
            <h2 className="section-title">{t('home.aboutTitle')}</h2>
            <p style={{
              fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
              fontSize: lang === 'kn' ? 17 : 17,
              color: '#555', lineHeight: 1.8, marginBottom: 20,
            }}>
              {t('home.aboutText1')}
            </p>
            <p style={{
              fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
              fontSize: lang === 'kn' ? 17 : 17,
              color: '#555', lineHeight: 1.8,
            }}>
              {t('home.aboutText2')}
            </p>
          </div>
        </div>
      </section>

      {/* ── FEATURE ICONS ── */}
      <section className="page-section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="grid-4">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={f.to} style={{ textDecoration: 'none' }}>
                  <div style={{
                    padding: '36px 28px',
                    borderRadius: 16,
                    border: '1px solid #E8E0D0',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    background: '#fff',
                  }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = '#C62828';
                      e.currentTarget.style.color = '#fff';
                      e.currentTarget.style.transform = 'translateY(-6px)';
                      e.currentTarget.style.boxShadow = '0 16px 40px rgba(198,40,40,0.25)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = '#fff';
                      e.currentTarget.style.color = 'inherit';
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{
                      width: 64, height: 64, borderRadius: '50%',
                      background: 'rgba(198,40,40,0.08)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto 20px',
                      color: '#C62828',
                    }}>
                      {f.icon}
                    </div>
                    <h3 style={{
                      fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                      fontSize: 18, fontWeight: 700, marginBottom: 10,
                    }}>{f.title}</h3>
                    <p style={{
                      fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                      fontSize: 14, color: '#777', lineHeight: 1.6,
                    }}>{f.desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED DISTRICTS ── */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex' }}>
              📍 {t('home.featuredDistricts')}
            </div>
            <h2 className="section-title">{t('home.featuredDistricts')}</h2>
          </div>
          <div className="grid-4">
            {featuredDistricts.map((d, i) => (
              <motion.div key={d.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <ImageCard
                  image={d.image}
                  imageAlt={d.imageAlt}
                  title={tObj(d.name)}
                  subtitle={tObj(d.intro).substring(0, 80) + '...'}
                  to={`/districts/${d.slug}`}
                  lang={lang}
                />
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/districts" className="btn-primary">{t('home.viewAllDistricts')} <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ── FAMOUS POETS ── */}
      <section className="page-section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex' }}>
              ✍️ {t('home.featuredPoets')}
            </div>
            <h2 className="section-title">{t('home.featuredPoets')}</h2>
          </div>
          <div className="grid-4">
            {featuredPoets.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Link to={`/poets/${p.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ padding: 24, textAlign: 'center' }}>
                    <img
                      src={p.image}
                      alt={tObj(p.imageAlt)}
                      style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 16px', display: 'block', border: '3px solid #FFC107' }}
                      onError={e => { e.currentTarget.style.opacity = '0.3'; }}
                    />
                    <h3 style={{
                      fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                      fontSize: 16, fontWeight: 700, color: '#1A1A1A', marginBottom: 4,
                    }}>{tObj(p.name)}</h3>
                    <div style={{ fontSize: 12, color: '#C62828', fontWeight: 600, marginBottom: 8 }}>
                      {tObj(p.era)} • {p.born}
                    </div>
                    <p style={{
                      fontFamily: lang === 'kn' ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                      fontSize: 13, color: '#666', lineHeight: 1.6,
                    }}>
                      {tObj(p.bio).substring(0, 90)}...
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/poets" className="btn-primary">{t('home.viewAllPoets')} <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ── HERITAGE MONUMENTS ── */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex' }}>
              🏛️ {t('home.featuredHeritage')}
            </div>
            <h2 className="section-title">{t('home.featuredHeritage')}</h2>
          </div>
          <div className="grid-4">
            {featuredHeritage.map((h, i) => (
              <motion.div key={h.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <ImageCard
                  image={h.image}
                  imageAlt={h.imageAlt}
                  title={tObj(h.name)}
                  subtitle={tObj(h.intro).substring(0, 80) + '...'}
                  to="/heritage"
                  lang={lang}
                />
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/heritage" className="btn-primary">{t('home.viewAllHeritage')} <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ── RAJYOTSAVA BANNER ── */}
      <section style={{
        background: 'linear-gradient(135deg, #C62828, #8B1A1A)',
        padding: '80px 24px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.06,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30 Z' fill='none' stroke='%23FFC107' stroke-width='1.5'/%3E%3C/svg%3E")`,
        }} />
        <div className="container" style={{ position: 'relative' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div style={{ fontSize: 48, marginBottom: 16 }}>🌸</div>
            <h2 style={{
              fontFamily: 'Noto Sans Kannada, sans-serif',
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              color: '#FFC107', fontWeight: 800, marginBottom: 16,
            }}>
              ಜೈ ಕರ್ನಾಟಕ ಮಾತೆ!
            </h2>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              color: 'rgba(255,255,255,0.85)',
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              maxWidth: 500, margin: '0 auto 32px',
            }}>
              Celebrating 70 glorious years of Karnataka — November 1, 1956 to November 1, 2026
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/history" className="btn-secondary">{t('nav.history')}</Link>
              <Link to="/gallery" className="btn-secondary">{t('nav.gallery')}</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
