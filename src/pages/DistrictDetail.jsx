import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Landmark, UtensilsCrossed, Wheat, Building2, Music, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext.jsx';
import { districts } from '../data/districts.js';

function Section({ icon, title, items, isKn }) {
  if (!items || (Array.isArray(items) && items.length === 0)) return null;
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        {icon}
        <h3 style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif', fontSize: isKn ? 17 : 18, fontWeight: 700, color: '#1A1A1A' }}>
          {title}
        </h3>
      </div>
      {Array.isArray(items) ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {items.map((item, i) => (
            <span key={i} className="tag" style={{ fontSize: 13, padding: '6px 14px' }}>{item}</span>
          ))}
        </div>
      ) : (
        <p style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: 15, lineHeight: 1.7, color: '#555' }}>
          {items}
        </p>
      )}
    </div>
  );
}

export default function DistrictDetail() {
  const { slug } = useParams();
  const { lang, t, tObj } = useLang();
  const navigate = useNavigate();
  const isKn = lang === 'kn';

  const district = districts.find(d => d.slug === slug);

  if (!district) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 24px' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🗺️</div>
        <h2 style={{ fontFamily: 'Playfair Display, serif', marginBottom: 16 }}>District Not Found</h2>
        <Link to="/districts" className="btn-primary">← Back to Districts</Link>
      </div>
    );
  }

  const currentIndex = districts.findIndex(d => d.slug === slug);
  const prevDistrict = districts[currentIndex - 1];
  const nextDistrict = districts[currentIndex + 1];

  return (
    <>
      {/* Hero Banner */}
      <div style={{ position: 'relative', height: 400, overflow: 'hidden' }}>
        <img
          src={district.image}
          alt={tObj(district.imageAlt)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={e => { e.currentTarget.style.opacity = '0.3'; }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)',
        }} />
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '32px 24px',
        }}>
          <div className="container">
            <button
              onClick={() => navigate('/districts')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(255,255,255,0.15)', color: '#fff',
                border: '1px solid rgba(255,255,255,0.3)', borderRadius: 8,
                padding: '8px 16px', cursor: 'pointer', marginBottom: 16,
                fontSize: 14, fontFamily: 'Inter, sans-serif',
                backdropFilter: 'blur(4px)',
              }}
            >
              <ArrowLeft size={16} /> {t('general.backButton')}
            </button>
            <h1 style={{
              fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 800, color: '#fff',
              textShadow: '0 2px 10px rgba(0,0,0,0.4)',
              marginBottom: 8,
            }}>
              {tObj(district.name)}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.8)' }}>
              <MapPin size={15} />
              <span style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: 15 }}>
                {t('districts.headquarters')}: {tObj(district.hq)}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>•</span>
              <span className="tag" style={{ background: 'rgba(255,193,7,0.2)', border: '1px solid rgba(255,193,7,0.4)', color: '#FFE082', fontSize: 12 }}>
                {isKn ? {north:'ಉತ್ತರ ಕರ್ನಾಟಕ',south:'ದಕ್ಷಿಣ ಕರ್ನಾಟಕ',coastal:'ಕರಾವಳಿ ಕರ್ನಾಟಕ',central:'ಮಧ್ಯ ಕರ್ನಾಟಕ'}[district.region] : {north:'North Karnataka',south:'South Karnataka',coastal:'Coastal Karnataka',central:'Central Karnataka'}[district.region]}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 40, alignItems: 'start' }}>

            {/* Left: Details */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              {/* Intro */}
              <div style={{ background: '#fff', borderRadius: 16, padding: 32, marginBottom: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #E8E0D0' }}>
                <h2 style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif', fontSize: isKn ? 22 : 24, fontWeight: 700, color: '#1A1A1A', marginBottom: 16 }}>
                  {isKn ? 'ಜಿಲ್ಲೆಯ ಬಗ್ಗೆ' : 'About the District'}
                </h2>
                <p style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: isKn ? 17 : 16, lineHeight: 1.8, color: '#555' }}>
                  {tObj(district.intro)}
                </p>
              </div>

              {/* History */}
              {district.history && (
                <div style={{ background: '#fff', borderRadius: 16, padding: 32, marginBottom: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #E8E0D0' }}>
                  <h2 style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif', fontSize: isKn ? 20 : 22, fontWeight: 700, color: '#1A1A1A', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span>📜</span> {isKn ? 'ಐತಿಹಾಸಿಕ ಹಿನ್ನೆಲೆ' : 'Historical Background'}
                  </h2>
                  <p style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: isKn ? 16 : 15, lineHeight: 1.8, color: '#555' }}>
                    {tObj(district.history)}
                  </p>
                </div>
              )}

              {/* Sections */}
              <div style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #E8E0D0' }}>
                <Section icon={<MapPin size={20} color="#C62828" />} title={t('districts.tourismPlaces')} items={district.touristPlaces?.[lang] || district.touristPlaces?.en} isKn={isKn} />
                <Section icon={<Landmark size={20} color="#C62828" />} title={t('districts.temples')} items={district.temples?.[lang] || district.temples?.en} isKn={isKn} />
                <Section icon={<UtensilsCrossed size={20} color="#C62828" />} title={t('districts.food')} items={district.food?.[lang] || district.food?.en} isKn={isKn} />
                <Section icon={<Wheat size={20} color="#C62828" />} title={t('districts.agriculture')} items={district.agriculture?.[lang] || district.agriculture?.en} isKn={isKn} />
                <Section icon={<Building2 size={20} color="#C62828" />} title={t('districts.industries')} items={district.industries?.[lang] || district.industries?.en} isKn={isKn} />
                <Section icon={<Music size={20} color="#C62828" />} title={t('districts.festivals')} items={district.festivals?.[lang] || district.festivals?.en} isKn={isKn} />
                <Section icon={<Palette size={20} color="#C62828" />} title={t('districts.artCulture')} items={tObj(district.artCulture)} isKn={isKn} />
                {district.personalities && (
                  <Section icon={<Users size={20} color="#C62828" />} title={t('districts.personalities')} items={tObj(district.personalities)} isKn={isKn} />
                )}
              </div>
            </motion.div>

            {/* Right Sidebar */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              {/* Quick Facts */}
              <div style={{ background: '#fff', borderRadius: 16, padding: 24, marginBottom: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #E8E0D0', position: 'sticky', top: 90 }}>
                <h3 style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif', fontSize: 18, fontWeight: 700, marginBottom: 20, color: '#1A1A1A' }}>
                  {isKn ? 'ತ್ವರಿತ ಮಾಹಿತಿ' : 'Quick Facts'}
                </h3>
                {[
                  { label: isKn ? 'ಹೆಸರು' : 'Name', value: tObj(district.name) },
                  { label: t('districts.headquarters'), value: tObj(district.hq) },
                  { label: isKn ? 'ಪ್ರದೇಶ' : 'Region', value: isKn ? {north:'ಉತ್ತರ',south:'ದಕ್ಷಿಣ',coastal:'ಕರಾವಳಿ',central:'ಮಧ್ಯ'}[district.region] : {north:'North',south:'South',coastal:'Coastal',central:'Central'}[district.region] },
                ].map((f, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f0e8d8' }}>
                    <span style={{ fontSize: 13, color: '#777', fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif' }}>{f.label}</span>
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1A1A', fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif' }}>{f.value}</span>
                  </div>
                ))}

                <div style={{ marginTop: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#C62828', marginBottom: 10, fontFamily: 'Inter, sans-serif' }}>
                    {t('districts.tourismPlaces')}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {(district.touristPlaces?.[lang] || district.touristPlaces?.en || []).map((p, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#555', fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif' }}>
                        <span style={{ color: '#FFC107' }}>▸</span> {p}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <section style={{ background: '#1A1A1A', padding: '32px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
            {prevDistrict ? (
              <Link to={`/districts/${prevDistrict.slug}`} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                textDecoration: 'none', color: 'rgba(255,255,255,0.7)',
                padding: '12px 20px', borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.1)',
                transition: 'all 0.2s', fontFamily: 'Inter, sans-serif', fontSize: 14,
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
              >
                <ArrowLeft size={16} />
                <div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>{isKn ? 'ಹಿಂದಿನ ಜಿಲ್ಲೆ' : 'Previous District'}</div>
                  <div style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontWeight: 600 }}>{tObj(prevDistrict.name)}</div>
                </div>
              </Link>
            ) : <div />}
            {nextDistrict ? (
              <Link to={`/districts/${nextDistrict.slug}`} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                textDecoration: 'none', color: 'rgba(255,255,255,0.7)',
                padding: '12px 20px', borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.1)',
                transition: 'all 0.2s', fontFamily: 'Inter, sans-serif', fontSize: 14,
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
              >
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>{isKn ? 'ಮುಂದಿನ ಜಿಲ್ಲೆ' : 'Next District'}</div>
                  <div style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontWeight: 600 }}>{tObj(nextDistrict.name)}</div>
                </div>
                <ArrowRight size={16} />
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>
    </>
  );
}

// Need Palette import
import { Palette } from 'lucide-react';
