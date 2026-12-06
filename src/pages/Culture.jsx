import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext.jsx';
import { cultureItems, jnanpithWinners } from '../data/culture.js';

export default function Culture() {
  const { lang, t, tObj } = useLang();
  const isKn = lang === 'kn';
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['all', 'ನೃತ್ಯ ನಾಟಕ/Dance Drama', 'ಜಾನಪದ ನೃತ್ಯ/Folk Dance', 'ಹಬ್ಬ/Festival', 'ಜಾನಪದ ಆಚರಣೆ/Folk Ritual'];
  const catLabel = (c) => {
    if (c === 'all') return t('general.all');
    return isKn ? c.split('/')[0] : c.split('/')[1];
  };

  const cuisineItems = [
    { icon: '🍚', nameKn: 'ಬಿಸಿ ಬೇಳೆ ಭಾತ್', nameEn: 'Bisi Bele Bath', descKn: 'ಅಕ್ಕಿ, ಬೇಳೆ ಮತ್ತು ತರಕಾರಿ ಮಿಶ್ರಣ', descEn: 'Lentil and rice dish with vegetables' },
    { icon: '🫓', nameKn: 'ಜೋಳದ ರೊಟ್ಟಿ', nameEn: 'Jowar Roti', descKn: 'ಜೋಳದ ಹಿಟ್ಟಿನ ರೊಟ್ಟಿ', descEn: 'Flatbread made from sorghum flour' },
    { icon: '🥞', nameKn: 'ಸೇತ್ ದೋಸೆ', nameEn: 'Set Dosa', descKn: 'ಮೃದು ಮತ್ತು ಫ್ಲಫಿ ದೋಸೆ', descEn: 'Soft spongy dosas served as a set' },
    { icon: '🍲', nameKn: 'ರಾಗಿ ಮುದ್ದೆ', nameEn: 'Ragi Mudde', descKn: 'ರಾಗಿ ಹಿಟ್ಟಿನ ಮುದ್ದೆ', descEn: 'Finger millet balls, North Karnataka staple' },
    { icon: '🥛', nameKn: 'ಮೈಸೂರು ಪಾಕ್', nameEn: 'Mysore Pak', descKn: 'ಮೈಸೂರಿನ ಮಿಠಾಯಿ', descEn: 'Famous sweet from Mysore with chickpea flour' },
    { icon: '🌶️', nameKn: 'ಕೊಡಗಿನ ಪಂಡಿ ಕರ್ರಿ', nameEn: 'Koorgi Pandi Curry', descKn: 'ಕೊಡಗಿನ ಐತಿಹಾಸಿಕ ಖಾದ್ಯ', descEn: 'Traditional Coorg pork curry' },
    { icon: '🫘', nameKn: 'ಅವಲಕ್ಕಿ', nameEn: 'Avalakki', descKn: 'ಚಿದ ಅಕ್ಕಿ ತಿಂಡಿ', descEn: 'Beaten rice snack – Karnataka\'s favourite' },
    { icon: '🍛', nameKn: 'ಸಾರು-ಅನ್ನ', nameEn: 'Saaru-Anna', descKn: 'ಕರ್ನಾಟಕ ಸಾಂಪ್ರದಾಯಿಕ ಅನ್ನ ಊಟ', descEn: 'Traditional Karnataka rice meal with rasam' },
  ];

  const clothingItems = [
    { icon: '👘', nameKn: 'ಇಳಕಲ್ ಸೀರೆ', nameEn: 'Ilkal Saree', descKn: 'ಬಾಗಲಕೋಟೆ ಜಿಲ್ಲೆ ಇಳಕಲ್ ಸೀರೆ', descEn: 'Traditional handloom saree from Ilkal, Bagalkote' },
    { icon: '🧵', nameKn: 'ಮೈಸೂರು ಸಿಲ್ಕ್', nameEn: 'Mysore Silk', descKn: 'ಮೈಸೂರು ರೇಷ್ಮೆ ಸೀರೆ', descEn: 'Pure silk saree known for its fine texture and lustre' },
    { icon: '👔', nameKn: 'ಲಂಬಾಣಿ ಉಡುಗೆ', nameEn: 'Lambani Dress', descKn: 'ಲಂಬಾಣಿ ಬಣ್ಣಮಯ ಉಡಿಗೆ', descEn: 'Brightly embroidered tribal clothing of Banjara/Lambani community' },
    { icon: '🎩', nameKn: 'ಕೊಡಗು ಉಡುಗೆ', nameEn: 'Kodava Dress', descKn: 'ಕೊಡಗು ಸಾಂಪ್ರದಾಯಿಕ ಉಡಿಗೆ', descEn: 'Traditional Kodava (Coorg) attire with the iconic kachche and kupya' },
  ];

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: '#FFE082' }}>
          🎭 {t('culture.title')}
        </div>
        <h1>{t('culture.title')}</h1>
        <p>{t('culture.subtitle')}</p>
      </div>

      {/* Cultural Art Forms */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 className="section-title">{isKn ? 'ಕಲಾ ಪ್ರಕಾರಗಳು' : 'Art Forms & Festivals'}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
            {cultureItems.map((item, i) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.1 }}>
                <div className="card">
                  <div style={{ position: 'relative', overflow: 'hidden', height: 200 }}>
                    <img
                      src={item.image}
                      alt={tObj(item.imageAlt)}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                      loading="lazy"
                      onError={e => { e.currentTarget.style.opacity = '0.3'; }}
                    />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }} />
                    <div style={{ position: 'absolute', top: 12, right: 12 }}>
                      <span className="tag" style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(4px)', fontSize: 11 }}>
                        {tObj(item.category)}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: '20px 22px 24px' }}>
                    <div style={{ fontSize: 12, color: '#C62828', fontWeight: 600, marginBottom: 6, fontFamily: 'Inter, sans-serif' }}>
                      📍 {tObj(item.region)}
                    </div>
                    <h3 style={{
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                      fontSize: isKn ? 18 : 19, fontWeight: 700, color: '#1A1A1A', marginBottom: 10,
                    }}>
                      {tObj(item.name)}
                    </h3>
                    <p style={{
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                      fontSize: isKn ? 14 : 14, color: '#555', lineHeight: 1.7,
                    }}>
                      {tObj(item.desc)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Karnataka Cuisine */}
      <section className="page-section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex' }}>🍽️ {t('culture.cuisine')}</div>
            <h2 className="section-title">{isKn ? 'ಕರ್ನಾಟಕ ಪಾಕಶಾಸ್ತ್ರ' : 'Karnataka Cuisine'}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
            {cuisineItems.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.07 }}>
                <div style={{
                  padding: '24px 20px', borderRadius: 12,
                  border: '1px solid #E8E0D0', background: '#FFF8E7',
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
                >
                  <div style={{ fontSize: 36, marginBottom: 12 }}>{item.icon}</div>
                  <h3 style={{
                    fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                    fontSize: isKn ? 17 : 17, fontWeight: 700, color: '#1A1A1A', marginBottom: 6,
                  }}>
                    {isKn ? item.nameKn : item.nameEn}
                  </h3>
                  <p style={{
                    fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                    fontSize: 13, color: '#666', lineHeight: 1.6,
                  }}>
                    {isKn ? item.descKn : item.descEn}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Traditional Clothing */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex' }}>👘 {t('culture.clothing')}</div>
            <h2 className="section-title">{isKn ? 'ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಗೆ' : 'Traditional Clothing'}</h2>
          </div>
          <div className="grid-4">
            {clothingItems.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div style={{
                  padding: '28px 20px', borderRadius: 12, textAlign: 'center',
                  background: '#fff', border: '1px solid #E8E0D0', boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>{item.icon}</div>
                  <h3 style={{
                    fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                    fontSize: isKn ? 16 : 17, fontWeight: 700, color: '#1A1A1A', marginBottom: 8,
                  }}>
                    {isKn ? item.nameKn : item.nameEn}
                  </h3>
                  <p style={{
                    fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                    fontSize: 13, color: '#666', lineHeight: 1.6,
                  }}>
                    {isKn ? item.descKn : item.descEn}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Jnanpith Winners */}
      <section className="page-section" style={{ background: '#1A1A1A' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: '#FFC107', fontFamily: 'Playfair Display, serif', fontWeight: 700, marginBottom: 12 }}>
              🏆 {isKn ? 'ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ ವಿಜೇತರು' : 'Jnanpith Award Winners'}
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif' }}>
              {isKn ? 'ಕನ್ನಡ ಸಾಹಿತ್ಯಕ್ಕೆ ೮ ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ' : 'Kannada has won 8 Jnanpith Awards – the most by any language'}
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {jnanpithWinners.map((winner, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                <div style={{
                  padding: '20px 22px', borderRadius: 12,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', gap: 16, alignItems: 'flex-start',
                }}>
                  <div style={{
                    background: '#FFC107', color: '#1A1A1A',
                    borderRadius: 8, padding: '6px 12px',
                    fontWeight: 800, fontSize: 16, fontFamily: 'Playfair Display, serif',
                    flexShrink: 0,
                  }}>
                    {winner.year}
                  </div>
                  <div>
                    <div style={{ color: '#fff', fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 4 }}>
                      {tObj(winner.name)}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: 13 }}>
                      📚 {tObj(winner.work)}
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
