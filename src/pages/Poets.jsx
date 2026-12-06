import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext.jsx';
import { poets } from '../data/poets.js';

export default function Poets() {
  const { lang, t, tObj } = useLang();
  const isKn = lang === 'kn';

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: '#FFE082' }}>
          ✍️ {t('poets.title')}
        </div>
        <h1>{t('poets.title')}</h1>
        <p>{t('poets.subtitle')}</p>
      </div>

      {/* Poets Grid */}
      <section className="page-section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 28 }}>
            {poets.map((poet, i) => (
              <motion.div
                key={poet.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.1 }}
              >
                <Link to={`/poets/${poet.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ padding: '28px 24px', textAlign: 'center', height: '100%' }}>
                    {/* Portrait */}
                    <div style={{ position: 'relative', display: 'inline-block', marginBottom: 20 }}>
                      <img
                        src={poet.image}
                        alt={tObj(poet.imageAlt)}
                        style={{
                          width: 96, height: 96, borderRadius: '50%',
                          objectFit: 'cover',
                          border: '3px solid #FFC107',
                          display: 'block',
                        }}
                        onError={e => { e.currentTarget.style.opacity = '0.3'; }}
                      />
                      <div style={{
                        position: 'absolute', bottom: 0, right: 0,
                        width: 28, height: 28, borderRadius: '50%',
                        background: '#C62828', color: '#fff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 700, fontFamily: 'Inter, sans-serif',
                        border: '2px solid #fff',
                      }}>
                        {poet.id}
                      </div>
                    </div>

                    {/* Name */}
                    <h3 style={{
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                      fontSize: isKn ? 18 : 19, fontWeight: 700,
                      color: '#1A1A1A', marginBottom: 4,
                    }}>
                      {tObj(poet.name)}
                    </h3>

                    {/* Era & Genre */}
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 12, flexWrap: 'wrap' }}>
                      <span className="tag" style={{ fontSize: 11 }}>{tObj(poet.era)}</span>
                      <span className="tag tag-yellow" style={{ fontSize: 11 }}>{tObj(poet.genre)}</span>
                    </div>

                    {/* Dates */}
                    <div style={{
                      fontSize: 12, color: '#999', marginBottom: 14,
                      fontFamily: 'Inter, sans-serif',
                    }}>
                      {poet.born} {poet.died ? `– ${poet.died}` : ''}
                    </div>

                    {/* Bio excerpt */}
                    <p style={{
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                      fontSize: isKn ? 14 : 14, color: '#666', lineHeight: 1.6,
                      marginBottom: 20,
                      display: '-webkit-box', WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical', overflow: 'hidden',
                    }}>
                      {tObj(poet.bio)}
                    </p>

                    {/* Famous works */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', marginBottom: 20 }}>
                      {(poet.works?.[lang] || poet.works?.en || []).slice(0, 2).map((work, wi) => (
                        <span key={wi} style={{
                          fontSize: 11, padding: '3px 10px',
                          background: '#FFF8E7', color: '#F57F17',
                          border: '1px solid #FFE082', borderRadius: 100,
                          fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                        }}>
                          {work}
                        </span>
                      ))}
                    </div>

                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      color: '#C62828', fontSize: 13, fontWeight: 600, fontFamily: 'Inter, sans-serif',
                    }}>
                      {t('general.readMore')} <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
