import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext.jsx';
import { poets } from '../data/poets.js';

export default function PoetDetail() {
  const { slug } = useParams();
  const { lang, t, tObj } = useLang();
  const navigate = useNavigate();
  const isKn = lang === 'kn';

  const poet = poets.find(p => p.slug === slug);
  if (!poet) return (
    <div style={{ textAlign: 'center', padding: '100px 24px' }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>📖</div>
      <h2 style={{ fontFamily: 'Playfair Display, serif', marginBottom: 16 }}>Poet Not Found</h2>
      <Link to="/poets" className="btn-primary">← Back to Poets</Link>
    </div>
  );

  const idx = poets.findIndex(p => p.slug === slug);
  const prev = poets[idx - 1];
  const next = poets[idx + 1];

  return (
    <>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #1A1A1A, #2D1515)',
        padding: '100px 24px 60px',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30 Z' fill='none' stroke='%23FFC107' stroke-width='1'/%3E%3C/svg%3E")`,
        }} />
        <button onClick={() => navigate('/poets')} style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)',
          border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8,
          padding: '8px 16px', cursor: 'pointer', marginBottom: 32,
          fontSize: 14, fontFamily: 'Inter, sans-serif', zIndex: 1, position: 'relative',
        }}>
          <ArrowLeft size={16} /> {t('general.backButton')}
        </button>

        <motion.img
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          src={poet.image}
          alt={tObj(poet.imageAlt)}
          style={{
            width: 140, height: 140, borderRadius: '50%',
            objectFit: 'cover', border: '4px solid #FFC107',
            display: 'block', margin: '0 auto 24px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            position: 'relative', zIndex: 1,
          }}
          onError={e => { e.currentTarget.style.opacity = '0.3'; }}
        />
        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{
            fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800,
            color: '#fff', marginBottom: 12, position: 'relative', zIndex: 1,
          }}
        >
          {tObj(poet.name)}
        </motion.h1>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
          <span className="tag" style={{ background: 'rgba(198,40,40,0.2)', border: '1px solid rgba(198,40,40,0.4)', color: '#EF9A9A' }}>
            {tObj(poet.era)}
          </span>
          <span className="tag tag-yellow" style={{ background: 'rgba(255,193,7,0.15)', border: '1px solid rgba(255,193,7,0.3)', color: '#FFE082' }}>
            {tObj(poet.genre)}
          </span>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, display: 'flex', alignItems: 'center' }}>
            {poet.born}{poet.died ? ` – ${poet.died}` : ''}
          </span>
        </div>
      </div>

      {/* Content */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 36, alignItems: 'start' }}>
            <div>
              {/* Biography */}
              <div style={{ background: '#fff', borderRadius: 16, padding: 32, marginBottom: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #E8E0D0' }}>
                <h2 style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif', fontSize: isKn ? 20 : 22, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                  📖 {isKn ? 'ಜೀವನ ಪರಿಚಯ' : 'Biography'}
                </h2>
                <p style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: isKn ? 17 : 16, lineHeight: 1.85, color: '#555' }}>
                  {tObj(poet.bio)}
                </p>
              </div>

              {/* Importance */}
              {poet.importance && (
                <div style={{ background: 'linear-gradient(135deg, rgba(198,40,40,0.05), rgba(255,193,7,0.05))', borderRadius: 16, padding: 32, marginBottom: 24, border: '1px solid rgba(198,40,40,0.15)' }}>
                  <h2 style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif', fontSize: isKn ? 20 : 22, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                    🌟 {isKn ? 'ಕನ್ನಡ ಸಾಹಿತ್ಯದಲ್ಲಿ ಮಹತ್ವ' : 'Importance in Kannada Literature'}
                  </h2>
                  <p style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: isKn ? 17 : 16, lineHeight: 1.85, color: '#555' }}>
                    {tObj(poet.importance)}
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div style={{ position: 'sticky', top: 90 }}>
              {/* Famous Works */}
              <div style={{ background: '#fff', borderRadius: 16, padding: 24, marginBottom: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #E8E0D0' }}>
                <h3 style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif', fontSize: 17, fontWeight: 700, marginBottom: 16, color: '#1A1A1A' }}>
                  📚 {t('general.famousWorks')}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {(poet.works?.[lang] || poet.works?.en || []).map((work, i) => (
                    <div key={i} style={{
                      padding: '10px 14px', borderRadius: 8,
                      background: '#FFF8E7', border: '1px solid #FFE082',
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                      fontSize: 14, color: '#333', display: 'flex', alignItems: 'flex-start', gap: 8,
                    }}>
                      <span style={{ color: '#FFC107', marginTop: 2 }}>📜</span> {work}
                    </div>
                  ))}
                </div>
              </div>

              {/* Awards */}
              {poet.awards && (
                <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #E8E0D0' }}>
                  <h3 style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif', fontSize: 17, fontWeight: 700, marginBottom: 16, color: '#1A1A1A' }}>
                    🏆 {t('general.awards')}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {(poet.awards?.[lang] || poet.awards?.en || []).map((award, i) => (
                      <div key={i} style={{
                        padding: '8px 12px', borderRadius: 8,
                        background: 'rgba(198,40,40,0.06)', border: '1px solid rgba(198,40,40,0.15)',
                        fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                        fontSize: 13, color: '#C62828',
                      }}>
                        {award}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next */}
      <section style={{ background: '#1A1A1A', padding: '28px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
            {prev ? (
              <Link to={`/poets/${prev.slug}`} style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'rgba(255,255,255,0.7)', padding: '10px 18px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', fontSize: 14, fontFamily: 'Inter, sans-serif' }}>
                <ArrowLeft size={16} />
                <div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>{isKn ? 'ಹಿಂದಿನ ಕವಿ' : 'Previous Poet'}</div>
                  <div style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter', fontWeight: 600, color: '#fff' }}>{tObj(prev.name)}</div>
                </div>
              </Link>
            ) : <div />}
            {next ? (
              <Link to={`/poets/${next.slug}`} style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'rgba(255,255,255,0.7)', padding: '10px 18px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', fontSize: 14, fontFamily: 'Inter, sans-serif', textAlign: 'right' }}>
                <div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>{isKn ? 'ಮುಂದಿನ ಕವಿ' : 'Next Poet'}</div>
                  <div style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter', fontWeight: 600, color: '#fff' }}>{tObj(next.name)}</div>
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
