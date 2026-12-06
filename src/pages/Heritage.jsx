import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext.jsx';
import { heritageMonuments } from '../data/heritage.js';

export default function Heritage() {
  const { lang, t, tObj } = useLang();
  const isKn = lang === 'kn';
  const [activeId, setActiveId] = useState(null);

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: '#FFE082' }}>
          🏛️ {t('heritage.title')}
        </div>
        <h1>{t('heritage.title')}</h1>
        <p>{t('heritage.subtitle')}</p>
        <div style={{ marginTop: 16, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <span style={{ background: 'rgba(255,193,7,0.15)', border: '1px solid rgba(255,193,7,0.3)', color: '#FFE082', padding: '6px 16px', borderRadius: 100, fontSize: 13 }}>
            {heritageMonuments.filter(h => h.isUNESCO).length} UNESCO Sites
          </span>
          <span style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.8)', padding: '6px 16px', borderRadius: 100, fontSize: 13 }}>
            {heritageMonuments.length} {isKn ? 'ಸ್ಮಾರಕಗಳು' : 'Monuments'}
          </span>
        </div>
      </div>

      {/* Monuments Grid */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 28 }}>
            {heritageMonuments.map((monument, i) => (
              <motion.div
                key={monument.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.1 }}
              >
                <div
                  className="card"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActiveId(activeId === monument.id ? null : monument.id)}
                >
                  {/* Image */}
                  <div style={{ position: 'relative', overflow: 'hidden', height: 220 }}>
                    <img
                      src={monument.image}
                      alt={tObj(monument.imageAlt)}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                      loading="lazy"
                      onError={e => { e.currentTarget.style.opacity = '0.3'; }}
                    />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }} />
                    {monument.isUNESCO && (
                      <div style={{
                        position: 'absolute', top: 12, left: 12,
                        background: '#FFC107', color: '#1A1A1A',
                        fontSize: 11, fontWeight: 700, padding: '4px 10px',
                        borderRadius: 100, fontFamily: 'Inter, sans-serif',
                      }}>
                        🌍 UNESCO
                      </div>
                    )}
                    <div style={{ position: 'absolute', bottom: 12, left: 12 }}>
                      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11, fontFamily: 'Inter, sans-serif' }}>
                        {tObj(monument.district)}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ padding: '20px 22px 24px' }}>
                    <h3 style={{
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                      fontSize: isKn ? 17 : 18, fontWeight: 700, color: '#1A1A1A', marginBottom: 8,
                    }}>
                      {tObj(monument.name)}
                    </h3>
                    <div style={{ display: 'flex', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
                      <div style={{ fontSize: 12, color: '#C62828', fontFamily: 'Inter, sans-serif' }}>
                        📅 {monument.period}
                      </div>
                      <div style={{ fontSize: 12, color: '#666', fontFamily: 'Inter, sans-serif' }}>
                        👑 {tObj(monument.dynasty)}
                      </div>
                    </div>
                    <p style={{
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                      fontSize: 14, color: '#666', lineHeight: 1.65,
                      display: '-webkit-box', WebkitLineClamp: activeId === monument.id ? 100 : 3,
                      WebkitBoxOrient: 'vertical', overflow: 'hidden',
                      transition: 'all 0.3s',
                    }}>
                      {tObj(monument.desc)}
                    </p>

                    {/* Expand toggle */}
                    <button style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: '#C62828', fontSize: 13, fontWeight: 600,
                      padding: '8px 0 0', fontFamily: 'Inter, sans-serif',
                      display: 'flex', alignItems: 'center', gap: 4,
                    }}>
                      {activeId === monument.id ? '▲ ' + (isKn ? 'ಕಡಿಮೆ ತೋರಿಸಿ' : 'Show Less') : '▼ ' + (isKn ? 'ಇನ್ನಷ್ಟು ಓದಿ' : 'Read More')}
                    </button>

                    {/* Expanded Content */}
                    {activeId === monument.id && monument.significance && (
                      <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        style={{ marginTop: 16, padding: 16, background: '#FFF8E7', borderRadius: 10, border: '1px solid #FFE082' }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: '#F57F17', marginBottom: 8, fontFamily: 'Inter, sans-serif', letterSpacing: 0.5 }}>
                          {isKn ? 'ಪ್ರಾಮುಖ್ಯತೆ' : 'Significance'}
                        </div>
                        <p style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: 14, color: '#555', lineHeight: 1.65 }}>
                          {tObj(monument.significance)}
                        </p>
                        {monument.style && (
                          <div style={{ marginTop: 10, fontSize: 12, color: '#777' }}>
                            🏗️ <strong>{t('heritage.style')}:</strong> {tObj(monument.style)}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
