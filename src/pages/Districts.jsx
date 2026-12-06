import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext.jsx';
import { districts } from '../data/districts.js';

const REGIONS = ['all', 'north', 'south', 'coastal', 'central'];

export default function Districts() {
  const { lang, t, tObj } = useLang();
  const isKn = lang === 'kn';
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('all');

  const filtered = useMemo(() => {
    return districts.filter(d => {
      const nameMatch = (d.name.kn + ' ' + d.name.en).toLowerCase().includes(search.toLowerCase());
      const regionMatch = region === 'all' || d.region === region;
      return nameMatch && regionMatch;
    });
  }, [search, region]);

  const regionLabel = (r) => {
    if (r === 'all') return t('general.all');
    return t(`districts.${r}`);
  };

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: '#FFE082' }}>
          📍 31 {t('nav.districts')}
        </div>
        <h1>{t('districts.title')}</h1>
        <p>{t('districts.subtitle')}</p>
      </div>

      {/* Search & Filter */}
      <section style={{ background: '#FFF8E7', padding: '36px 0', borderBottom: '1px solid #E8E0D0' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
            {/* Search */}
            <div style={{ position: 'relative', flex: '1 1 280px' }}>
              <Search size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
              <input
                className="search-input"
                placeholder={t('districts.searchPlaceholder')}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            {/* Region Filters */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {REGIONS.map(r => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={`filter-chip ${region === r ? 'active' : ''}`}
                  style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif' }}
                >
                  {regionLabel(r)}
                </button>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 12, fontSize: 13, color: '#777' }}>
            {filtered.length} {isKn ? 'ಜಿಲ್ಲೆಗಳು ಕಂಡುಬಂದಿದೆ' : 'districts found'}
          </div>
        </div>
      </section>

      {/* Districts Grid */}
      <section className="page-section" style={{ background: '#fff' }}>
        <div className="container">
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 20px', color: '#777' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
              <p style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: 18 }}>{t('general.noResults')}</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
              {filtered.map((d, i) => (
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 6) * 0.07 }}
                >
                  <Link to={`/districts/${d.slug}`} style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ height: '100%' }}>
                      {/* Image */}
                      <div style={{ position: 'relative', overflow: 'hidden', height: 180 }}>
                        <img
                          src={d.image}
                          alt={tObj(d.imageAlt)}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                          loading="lazy"
                          onError={e => { e.currentTarget.style.opacity = '0.3'; }}
                        />
                        <div style={{
                          position: 'absolute', inset: 0,
                          background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)',
                        }} />
                        {/* Region tag */}
                        <div style={{ position: 'absolute', top: 12, right: 12 }}>
                          <span className="tag" style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(4px)', fontSize: 11 }}>
                            {regionLabel(d.region)}
                          </span>
                        </div>
                        {/* District number */}
                        <div style={{
                          position: 'absolute', bottom: 12, left: 12,
                          background: 'rgba(198,40,40,0.9)', color: '#fff',
                          borderRadius: 6, padding: '2px 10px', fontSize: 12, fontWeight: 700,
                        }}>
                          #{d.id}
                        </div>
                      </div>
                      {/* Content */}
                      <div style={{ padding: '20px 20px 24px' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
                          <h3 style={{
                            fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                            fontSize: isKn ? 18 : 19, fontWeight: 700, color: '#1A1A1A',
                          }}>
                            {tObj(d.name)}
                          </h3>
                          <ArrowRight size={16} style={{ color: '#C62828', flexShrink: 0, marginTop: 4 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 10, color: '#C62828', fontSize: 12, fontWeight: 600 }}>
                          <MapPin size={12} />
                          <span style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif' }}>
                            {t('districts.headquarters')}: {tObj(d.hq)}
                          </span>
                        </div>
                        <p style={{
                          fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                          fontSize: isKn ? 14 : 14, color: '#666', lineHeight: 1.6,
                          display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                        }}>
                          {tObj(d.intro)}
                        </p>
                        {/* Quick tags */}
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 14 }}>
                          {(d.touristPlaces?.[lang] || d.touristPlaces?.en || []).slice(0, 2).map((place, pi) => (
                            <span key={pi} className="tag" style={{ fontSize: 11 }}>{place}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
