import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext.jsx';
import { personalities } from '../data/culture.js';

export default function Personalities() {
  const { lang, t, tObj } = useLang();
  const isKn = lang === 'kn';

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: '#FFE082' }}>
          👤 {t('personalities.title')}
        </div>
        <h1>{t('personalities.title')}</h1>
        <p>{t('personalities.subtitle')}</p>
      </div>

      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 28 }}>
            {personalities.map((person, i) => (
              <motion.div
                key={person.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
              >
                <div className="card" style={{ height: '100%' }}>
                  <div style={{ padding: '28px 24px', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <div style={{ flexShrink: 0 }}>
                      <img
                        src={person.image}
                        alt={tObj(person.imageAlt)}
                        style={{
                          width: 100, height: 100, borderRadius: 12,
                          objectFit: 'cover', border: '3px solid #FFE082',
                        }}
                        onError={e => { e.currentTarget.style.opacity = '0.3'; }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="tag" style={{ marginBottom: 10, fontSize: 11 }}>{tObj(person.field)}</div>
                      <h3 style={{
                        fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                        fontSize: isKn ? 18 : 19, fontWeight: 700, color: '#1A1A1A', marginBottom: 4,
                      }}>
                        {tObj(person.name)}
                      </h3>
                      <div style={{ fontSize: 12, color: '#999', fontFamily: 'Inter, sans-serif', marginBottom: 12 }}>
                        {person.born}{person.died ? ` – ${person.died}` : ''}
                      </div>
                      <p style={{
                        fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                        fontSize: isKn ? 14 : 14, color: '#555', lineHeight: 1.7, marginBottom: 14,
                      }}>
                        {tObj(person.bio)}
                      </p>
                      {/* Awards */}
                      {person.awards && (
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, color: '#C62828', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5, fontFamily: 'Inter, sans-serif' }}>
                            🏆 {t('general.awards')}
                          </div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                            {(person.awards?.[lang] || person.awards?.en || []).map((award, ai) => (
                              <span key={ai} style={{
                                fontSize: 11, padding: '3px 10px',
                                background: 'rgba(198,40,40,0.07)',
                                border: '1px solid rgba(198,40,40,0.2)',
                                borderRadius: 100, color: '#C62828',
                                fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                              }}>{award}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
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
