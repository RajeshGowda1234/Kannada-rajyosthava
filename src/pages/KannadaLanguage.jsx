import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext.jsx';

// ── Data ─────────────────────────────────────────────────────────────────────
const timeline = [
  {
    year: { kn: '450 ಕ್ರಿ.ಶ.', en: '450 CE' },
    event: { kn: 'ಹಲ್ಮಿಡಿ ಶಾಸನ – ಅತ್ಯಂತ ಹಳೆಯ ಕನ್ನಡ ಶಾಸನ', en: 'Halmidi Inscription – Oldest known Kannada inscription' },
    detail: {
      kn: 'ಕರ್ನಾಟಕದ ಹಲ್ಮಿಡಿ ಗ್ರಾಮದಲ್ಲಿ ಕಂಡುಬಂದ ಈ ಶಾಸನ ಕ್ರಿ.ಶ. 450 ರಿಂದ ಕ್ರಿ.ಶ. 500 ನಡುವಿನ ಅವಧಿಗೆ ಸೇರಿದ್ದು, ಇದು ಅತ್ಯಂತ ಪ್ರಾಚೀನ ಕನ್ನಡ ಲಿಖಿತ ದಾಖಲೆ.',
      en: 'Found in Halmidi village, Karnataka, this inscription dates to c.450–500 CE and is the earliest known substantial written record in the Kannada language.',
    },
    color: '#C62828',
    icon: '📜',
  },
  {
    year: { kn: '850 ಕ್ರಿ.ಶ.', en: '850 CE' },
    event: { kn: 'ಕವಿರಾಜಮಾರ್ಗ – ಕನ್ನಡ ಸಾಹಿತ್ಯದ ಮೊದಲ ಕೃತಿ', en: 'Kavirajamarga – First Literary Work in Kannada' },
    detail: {
      kn: 'ರಾಷ್ಟ್ರಕೂಟ ರಾಜ ನೃಪತುಂಗ ಅಮೋಘವರ್ಷ I ರ ಕಾಲದಲ್ಲಿ ರಚಿತ "ಕವಿರಾಜಮಾರ್ಗ" ಕನ್ನಡ ಕಾವ್ಯಶಾಸ್ತ್ರದ ಮೊದಲ ಕೃತಿ. ಇದು ಕನ್ನಡ ಭಾಷೆ ಮತ್ತು ಸಾಹಿತ್ಯ ಪರಂಪರೆಯ ಉಲ್ಲೇಖ ಮಾಡುತ್ತದೆ.',
      en: 'Composed during the reign of Rashtrakuta king Nripatunga Amoghavarsha I, Kavirajamarga is the first grammar treatise in Kannada, referencing an already rich literary tradition.',
    },
    color: '#E65100',
    icon: '📖',
  },
  {
    year: { kn: '902 ಕ್ರಿ.ಶ.', en: '902 CE' },
    event: { kn: 'ಆದಿಕವಿ ಪಂಪ – ಕನ್ನಡ ಮಹಾಕಾವ್ಯ ಯುಗ', en: 'Adikavi Pampa – Age of Kannada Epics' },
    detail: {
      kn: 'ಪಂಪ ಕನ್ನಡ ಸಾಹಿತ್ಯದ ಮೊದಲ ಮಹಾಕವಿ. "ಆದಿಪುರಾಣ" ಮತ್ತು "ವಿಕ್ರಮಾರ್ಜುನ ವಿಜಯ" ರಚಿಸಿ ಕನ್ನಡ ಮಹಾಕಾವ್ಯ ಪರಂಪರೆ ಸ್ಥಾಪಿಸಿದರು.',
      en: 'Pampa composed the Adipurana and Vikramarjuna Vijaya, establishing the epic poetry tradition in Kannada literature.',
    },
    color: '#1565C0',
    icon: '✍️',
  },
  {
    year: { kn: '1131 ಕ್ರಿ.ಶ.', en: '1131 CE' },
    event: { kn: 'ವಚನ ಸಾಹಿತ್ಯ – ಬಸವಣ್ಣ ಯುಗ', en: 'Vachana Literature – Age of Basavanna' },
    detail: {
      kn: 'ಬಸವಣ್ಣ, ಅಕ್ಕ ಮಹಾದೇವಿ, ಅಲ್ಲಮ ಪ್ರಭು ನೇತೃತ್ವದ ವಚನ ಚಳವಳಿ ಕನ್ನಡ ಭಕ್ತಿ ಸಾಹಿತ್ಯಕ್ಕೆ ಅಮೂಲ್ಯ ಕೊಡುಗೆ ನೀಡಿತು. 2000+ ವಚನಗಳು ಇಂದಿಗೂ ಜೀವಂತ.',
      en: 'The Vachana movement led by Basavanna, Akka Mahadevi, and Allama Prabhu produced over 2000 devotional compositions, making Kannada a vehicle for social reform and philosophical inquiry.',
    },
    color: '#2E7D32',
    icon: '🕉️',
  },
  {
    year: { kn: '1700 ರಿಂದ', en: 'From 1700 CE' },
    event: { kn: 'ಆಧುನಿಕ ಕನ್ನಡ ಯುಗ', en: 'Modern Kannada Era' },
    detail: {
      kn: 'ಆಧುನಿಕ ಕನ್ನಡ ಗದ್ಯ ಮತ್ತು ಪದ್ಯ ಸಾಹಿತ್ಯ ಬೆಳೆಯಿತು. ಮುದ್ರಣ ಮತ್ತು ಶಿಕ್ಷಣ ಕ್ಷೇತ್ರದಲ್ಲಿ ಕ್ರಾಂತಿಕಾರಿ ಬದಲಾವಣೆ ಉಂಟಾಯಿತು.',
      en: 'Modern Kannada prose and poetry flourished with the advent of printing press and modern education. Novelists, playwrights, and poets transformed the literary landscape.',
    },
    color: '#6A1B9A',
    icon: '📰',
  },
  {
    year: { kn: '2008 ಕ್ರಿ.ಶ.', en: '2008 CE' },
    event: { kn: 'ಶಾಸ್ತ್ರೀಯ ಭಾಷೆ ಮಾನ್ಯತೆ', en: 'Classical Language Status' },
    detail: {
      kn: 'ಭಾರತ ಸರ್ಕಾರ 2008 ರಲ್ಲಿ ಕನ್ನಡಕ್ಕೆ "ಶಾಸ್ತ್ರೀಯ ಭಾಷೆ" ಎಂಬ ಸ್ಥಾನ ನೀಡಿತು. ಕನ್ನಡಕ್ಕೆ 2500 ವರ್ಷಗಳ ಐತಿಹಾಸಿಕ ಪ್ರಾಮಾಣಿಕ ಸಾಹಿತ್ಯ ಇದೆ ಎಂದು ಮಾನ್ಯ ಮಾಡಲಾಯಿತು.',
      en: 'The Government of India conferred Classical Language status on Kannada in 2008, recognizing its rich literary heritage of over 2500 years.',
    },
    color: '#C62828',
    icon: '🏆',
  },
];

const periods = [
  {
    period: { kn: 'ಪ್ರಾಚೀನ ಕನ್ನಡ', en: 'Old Kannada (Halegannada)' },
    range: '450 – 1200 CE',
    icon: '🏺',
    description: {
      kn: 'ಹಲ್ಮಿಡಿ ಶಾಸನದ ಕಾಲದಿಂದ ೧೨ ನೇ ಶತಮಾನದ ತನಕ ಬಳಕೆಯಲ್ಲಿದ್ದ ಕನ್ನಡ. ಕದಂಬ, ಗಂಗ, ರಾಷ್ಟ್ರಕೂಟ ಮತ್ತು ಚಾಲುಕ್ಯ ರಾಜ್ಯಗಳ ರಾಜಭಾಷೆ.',
      en: 'Kannada in use from the Halmidi inscription era until the 12th century CE. The court language of the Kadamba, Ganga, Rashtrakuta, and Chalukya kingdoms.',
    },
    features: {
      kn: ['ಕದಂಬ ಲಿಪಿ ಮೂಲ', 'ಮಹಾಕಾವ್ಯ ಸಾಹಿತ್ಯ ಪ್ರಾರಂಭ', 'ಜೈನ ಸಾಹಿತ್ಯ ಪ್ರಭಾವ'],
      en: ['Kadamba script origin', 'Beginning of epic literature', 'Strong influence of Jain literature'],
    },
    poets: 'Pampa, Ranna, Ponna',
  },
  {
    period: { kn: 'ಮಧ್ಯ ಕನ್ನಡ', en: 'Middle Kannada (Nadugannada)' },
    range: '1200 – 1700 CE',
    icon: '🕌',
    description: {
      kn: '12 ರಿಂದ 17 ನೇ ಶತಮಾನದ ಕನ್ನಡ. ಹೊಯ್ಸಳ, ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯ ಕಾಲದ ಸಾಹಿತ್ಯ ಶ್ರೀಮಂತ. ವಚನ, ದ್ವಿಪದಿ, ಷಟ್ಪದಿ ಕಾವ್ಯ ಪ್ರಕಾರಗಳು ಬೆಳೆದವು.',
      en: 'Kannada from the 12th to 17th century CE. Flourished under the Hoysala and Vijayanagara empires. Vachana, Dvipadi, and Shatpadi were major literary forms.',
    },
    features: {
      kn: ['ವಚನ ಸಾಹಿತ್ಯ ಉಚ್ಛ್ರಾಯ', 'ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯ ಸಾಹಿತ್ಯ', 'ದ್ವಿಪದಿ ಮತ್ತು ಷಟ್ಪದಿ ಕಾವ್ಯ'],
      en: ['Peak of Vachana literature', 'Vijayanagara court literature', 'Dvipadi and Shatpadi forms'],
    },
    poets: 'Basavanna, Akka Mahadevi, Allama Prabhu, Kumara Vyasa',
  },
  {
    period: { kn: 'ಆಧುನಿಕ ಕನ್ನಡ', en: 'Modern Kannada (Hosagannada)' },
    range: '1700 CE – Present',
    icon: '📚',
    description: {
      kn: '17 ನೇ ಶತಮಾನದ ನಂತರ ಬೆಳೆದ ಕನ್ನಡ. ಮುದ್ರಣ ತಂತ್ರಜ್ಞಾನ, ಮಿಷನರಿ ಶಿಕ್ಷಣ, ಮತ್ತು ಕರ್ನಾಟಕ ಏಕೀಕರಣ ಚಳವಳಿ ಭಾಷೆ ಮತ್ತು ಸಾಹಿತ್ಯ ಬೆಳವಣಿಗೆಗೆ ಕಾರಣ.',
      en: 'Kannada from the 17th century onwards, shaped by the printing press, missionary education, and the Karnataka unification movement. Now spoken by 66 million people.',
    },
    features: {
      kn: ['ಗದ್ಯ ಸಾಹಿತ್ಯ ಉಗಮ', 'ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ ವಿಜೇತರು', '8 ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ'],
      en: ['Rise of prose literature', 'Jnanpith Award winners', '8 Jnanpith Awards – most by any language'],
    },
    poets: 'Kuvempu, D.R. Bendre, Shivaram Karanth, U.R. Ananthamurthy',
  },
];

const scriptStages = [
  { name: { kn: 'ಬ್ರಾಹ್ಮಿ ಲಿಪಿ', en: 'Brahmi Script' }, period: 'Ancient India', desc: { kn: 'ಕನ್ನಡ ಲಿಪಿಯ ಮೂಲ', en: 'Origin of Kannada script' } },
  { name: { kn: 'ಕದಂಬ ಲಿಪಿ', en: 'Kadamba Script' }, period: '4th–6th CE', desc: { kn: 'ಕದಂಬ ರಾಜ್ಯ ಕಾಲದ ಲಿಪಿ', en: 'Kadamba kingdom script' } },
  { name: { kn: 'ಪ್ರಾಚೀನ ಕನ್ನಡ ಲಿಪಿ', en: 'Old Kannada Script' }, period: '7th–13th CE', desc: { kn: 'ಚಾಲುಕ್ಯ ಮತ್ತು ರಾಷ್ಟ್ರಕೂಟ ಕಾಲ', en: 'Chalukya & Rashtrakuta era' } },
  { name: { kn: 'ಮಧ್ಯ ಕನ್ನಡ ಲಿಪಿ', en: 'Medieval Kannada Script' }, period: '13th–17th CE', desc: { kn: 'ಹೊಯ್ಸಳ ಮತ್ತು ವಿಜಯನಗರ ಕಾಲ', en: 'Hoysala & Vijayanagara era' } },
  { name: { kn: 'ಆಧುನಿಕ ಕನ್ನಡ ಲಿಪಿ', en: 'Modern Kannada Script' }, period: '18th CE – Present', desc: { kn: 'ಇಂದಿನ ಕನ್ನಡ ಲಿಪಿ – 49 ಅಕ್ಷರಮಾಲೆ', en: 'Current script – 49-character alphabet' } },
];

const kannadaFacts = [
  { kn: '6 ಕೋಟಿ+', en: '60 Million+', label: { kn: 'ಕನ್ನಡ ಭಾಷಿಕರು', en: 'Kannada Speakers' }, icon: '👥' },
  { kn: '2500+', en: '2500+', label: { kn: 'ವರ್ಷ ಪ್ರಾಚೀನ', en: 'Years of History' }, icon: '📅' },
  { kn: '8', en: '8', label: { kn: 'ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ', en: 'Jnanpith Awards' }, icon: '🏆' },
  { kn: '49', en: '49', label: { kn: 'ಅಕ್ಷರಮಾಲೆ', en: 'Script Characters' }, icon: '🔤' },
];

// ── Component ─────────────────────────────────────────────────────────────────
export default function KannadaLanguage() {
  const { lang, t, tObj } = useLang();
  const isKn = lang === 'kn';
  const [activePeriod, setActivePeriod] = useState(0);

  return (
    <>
      {/* ── Hero ── */}
      <div className="page-hero">
        <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: '#FFE082' }}>
          🔤 {t('kannadaLang.classicalLang')}
        </div>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif' }}
        >
          {t('kannadaLang.title')}
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          {t('kannadaLang.subtitle')}
        </motion.p>

        {/* Stats row */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 32, marginTop: 40 }}>
          {kannadaFacts.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              style={{ textAlign: 'center' }}
            >
              <div style={{ fontSize: 28, marginBottom: 4 }}>{f.icon}</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#FFC107', fontFamily: 'Playfair Display, serif' }}>
                {isKn ? f.kn : f.en}
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif' }}>
                {tObj(f.label)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Halmidi Inscription Feature ── */}
      <section className="page-section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'center' }}>
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div style={{
                borderRadius: 20,
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                position: 'relative',
              }}>
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Halmidi_inscription4.png"
                  alt="Halmidi Inscription"
                  style={{ width: '100%', display: 'block', aspectRatio: '4/3', objectFit: 'cover' }}
                  onError={e => { e.currentTarget.style.opacity = '0.3'; }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                  padding: '20px 20px 16px',
                  color: '#FFE082',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  fontWeight: 600,
                }}>
                  ಹಲ್ಮಿಡಿ ಶಾಸನ | Halmidi Inscription (c. 450 CE)
                </div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="section-badge" style={{ marginBottom: 20 }}>
                📜 {t('kannadaLang.halmidi')}
              </div>
              <h2 style={{
                fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                fontWeight: 700,
                color: '#1A1A1A',
                marginBottom: 16,
              }}>
                {isKn ? 'ಕನ್ನಡ ಲಿಖಿತ ದಾಖಲೆಯ ಮೂಲ' : 'The Origin of Written Kannada'}
              </h2>
              <p style={{
                fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                fontSize: isKn ? 16 : 16,
                color: '#555',
                lineHeight: 1.8,
                marginBottom: 16,
              }}>
                {isKn
                  ? 'ಹಲ್ಮಿಡಿ ಶಾಸನ ಭಾರತದ ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಹಾಸನ ಜಿಲ್ಲೆಯ ಹಲ್ಮಿಡಿ ಗ್ರಾಮದಲ್ಲಿ ಕಂಡುಬಂದ ಶಾಸನ. ಇದು ಕ್ರಿ.ಶ. 450 ರ ಸುಮಾರಿಗೆ ಕದಂಬ ರಾಜ್ಯ ಕಾಲದಲ್ಲಿ ಬರೆಯಲ್ಪಟ್ಟಿದ್ದು, ಅತ್ಯಂತ ಪ್ರಾಚೀನ ಕನ್ನಡ ಲಿಖಿತ ದಾಖಲೆ.'
                  : 'The Halmidi inscription, found in Halmidi village of Hassan district, Karnataka, is the earliest known substantial inscription written in the Kannada language. Dated to approximately 450 CE, it was composed during the Kadamba kingdom era.'}
              </p>
              <p style={{
                fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                fontSize: isKn ? 15 : 15,
                color: '#555',
                lineHeight: 1.8,
              }}>
                {isKn
                  ? 'ಈ ಶಾಸನ ಕದಂಬ ರಾಜ ಕಾಕುಸ್ಥ ವರ್ಮ ಕಾಲದ ಸ್ಥಳೀಯ ಮುಖ್ಯಸ್ಥನ ಸಾಧನೆಗಳನ್ನು ದಾಖಲಿಸುತ್ತದೆ. ಕನ್ನಡ ಭಾಷೆ 1,500 ವರ್ಷಗಳಿಗೂ ಹೆಚ್ಚು ಇತಿಹಾಸ ಹೊಂದಿದ್ದು ಇದರಿಂದ ಸಾಬೀತಾಗುತ್ತದೆ.'
                  : 'The inscription records the achievements of a local chief during the time of Kadamba king Kakusthavarma. It stands as definitive proof that Kannada has been a literary language for over 1,500 years.'}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Three Periods ── */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-badge" style={{ marginBottom: 16 }}>📚 {isKn ? 'ಕಾಲಘಟ್ಟಗಳು' : 'Historical Periods'}</div>
            <h2 className="section-title">
              {isKn ? 'ಕನ್ನಡ ಭಾಷೆಯ ಕಾಲಘಟ್ಟಗಳು' : 'Periods of Kannada Language'}
            </h2>
          </div>

          {/* Period tabs */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 32 }}>
            {periods.map((p, i) => (
              <button
                key={i}
                onClick={() => setActivePeriod(i)}
                style={{
                  padding: '10px 24px',
                  borderRadius: 100,
                  border: `1.5px solid ${activePeriod === i ? '#C62828' : '#E8E0D0'}`,
                  background: activePeriod === i ? '#C62828' : '#fff',
                  color: activePeriod === i ? '#fff' : '#444',
                  fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                  fontSize: isKn ? 14 : 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {p.icon} {tObj(p.period)}
              </button>
            ))}
          </div>

          {/* Active period content */}
          <motion.div
            key={activePeriod}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
            style={{ padding: '40px', maxWidth: 800, margin: '0 auto' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div style={{
                width: 64, height: 64, borderRadius: 16,
                background: 'linear-gradient(135deg, #C62828, #8B1A1A)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, flexShrink: 0,
              }}>
                {periods[activePeriod].icon}
              </div>
              <div>
                <h3 style={{
                  fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                  fontSize: 24, fontWeight: 700, color: '#1A1A1A', marginBottom: 4,
                }}>
                  {tObj(periods[activePeriod].period)}
                </h3>
                <div style={{ fontSize: 13, color: '#C62828', fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>
                  {periods[activePeriod].range}
                </div>
              </div>
            </div>

            <p style={{
              fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
              fontSize: isKn ? 16 : 15,
              color: '#444',
              lineHeight: 1.8,
              marginBottom: 20,
            }}>
              {tObj(periods[activePeriod].description)}
            </p>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              {(periods[activePeriod].features[lang] || periods[activePeriod].features.en).map((feat, fi) => (
                <span key={fi} className="tag" style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: 12 }}>
                  {feat}
                </span>
              ))}
            </div>

            <div style={{ fontSize: 13, color: '#777', fontFamily: 'Inter, sans-serif', borderTop: '1px solid #f0f0f0', paddingTop: 12, marginTop: 4 }}>
              ✍️ <strong>{isKn ? 'ಪ್ರಮುಖ ಕವಿಗಳು' : 'Notable Poets'}:</strong> {periods[activePeriod].poets}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Script Evolution ── */}
      <section className="page-section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-badge" style={{ marginBottom: 16 }}>🔤 {t('kannadaLang.script')}</div>
            <h2 className="section-title">
              {isKn ? 'ಕನ್ನಡ ಲಿಪಿಯ ವಿಕಾಸ' : 'Evolution of Kannada Script'}
            </h2>
            <p className="section-subtitle">
              {isKn
                ? 'ಬ್ರಾಹ್ಮಿಯಿಂದ ಆಧುನಿಕ ಕನ್ನಡ ಲಿಪಿಯ ಅದ್ಭುತ ಪ್ರಯಾಣ'
                : 'The remarkable journey from Brahmi to modern Kannada script'}
            </p>
          </div>

          <div style={{ position: 'relative', maxWidth: 700, margin: '0 auto' }}>
            {/* Vertical line */}
            <div style={{
              position: 'absolute',
              left: 32,
              top: 0,
              bottom: 0,
              width: 2,
              background: 'linear-gradient(to bottom, #C62828, #FFC107)',
            }} />

            {scriptStages.map((stage, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ display: 'flex', gap: 24, marginBottom: 28, paddingLeft: 72 }}
              >
                {/* Dot */}
                <div style={{
                  position: 'absolute',
                  left: 20,
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: i === scriptStages.length - 1 ? '#C62828' : '#FFC107',
                  border: '3px solid #fff',
                  boxShadow: '0 0 0 2px #C62828',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 10,
                  fontWeight: 700,
                  color: '#fff',
                  zIndex: 2,
                }}>
                  {i + 1}
                </div>

                <div className="card" style={{ flex: 1, padding: '20px 24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8 }}>
                    <h4 style={{
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                      fontSize: 17, fontWeight: 700, color: '#1A1A1A',
                    }}>
                      {tObj(stage.name)}
                    </h4>
                    <span className="tag tag-yellow" style={{ fontSize: 11 }}>{stage.period}</span>
                  </div>
                  <p style={{
                    fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                    fontSize: 14, color: '#666', marginTop: 8, lineHeight: 1.6,
                  }}>
                    {tObj(stage.desc)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chronological Timeline ── */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-badge" style={{ marginBottom: 16 }}>⏳ {isKn ? 'ಕಾಲರೇಖೆ' : 'Timeline'}</div>
            <h2 className="section-title">
              {isKn ? 'ಕನ್ನಡ ಭಾಷೆಯ ಐತಿಹಾಸಿಕ ಕಾಲರೇಖೆ' : 'Historical Timeline of Kannada'}
            </h2>
          </div>

          <div style={{ maxWidth: 860, margin: '0 auto', position: 'relative' }}>
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  display: 'flex',
                  gap: 24,
                  marginBottom: 28,
                }}
              >
                {/* Icon + connector */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{
                    width: 56, height: 56,
                    borderRadius: '50%',
                    background: `${item.color}15`,
                    border: `2px solid ${item.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                  }}>
                    {item.icon}
                  </div>
                  {i < timeline.length - 1 && (
                    <div style={{ flex: 1, width: 2, background: '#E8E0D0', marginTop: 8 }} />
                  )}
                </div>

                {/* Content */}
                <div className="card" style={{ flex: 1, padding: '20px 24px', marginBottom: i < timeline.length - 1 ? 0 : 0 }}>
                  <div style={{
                    fontSize: 13, fontWeight: 700, color: item.color,
                    fontFamily: 'Inter, sans-serif', marginBottom: 6,
                    textTransform: 'uppercase', letterSpacing: 0.5,
                  }}>
                    {tObj(item.year)}
                  </div>
                  <h4 style={{
                    fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                    fontSize: isKn ? 16 : 17,
                    fontWeight: 700,
                    color: '#1A1A1A',
                    marginBottom: 8,
                  }}>
                    {tObj(item.event)}
                  </h4>
                  <p style={{
                    fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                    fontSize: isKn ? 14 : 14,
                    color: '#666',
                    lineHeight: 1.7,
                    margin: 0,
                  }}>
                    {tObj(item.detail)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Classical Language Status Banner ── */}
      <section style={{
        background: 'linear-gradient(135deg, #C62828 0%, #8B1A1A 50%, #5C1010 100%)',
        padding: '80px 24px',
        textAlign: 'center',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div className="container">
          <div style={{ fontSize: 48, marginBottom: 16 }}>🏆</div>
          <h2 style={{
            fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
            fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
            color: '#FFE082',
            marginBottom: 16,
          }}>
            {isKn ? 'ಶಾಸ್ತ್ರೀಯ ಭಾಷೆ – 2008' : 'Classical Language Status – 2008'}
          </h2>
          <p style={{
            fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
            fontSize: isKn ? 17 : 17,
            color: 'rgba(255,255,255,0.9)',
            maxWidth: 700,
            margin: '0 auto 32px',
            lineHeight: 1.8,
          }}>
            {isKn
              ? 'ಭಾರತ ಸರ್ಕಾರ 2008 ರಲ್ಲಿ ಕನ್ನಡಕ್ಕೆ "ಶಾಸ್ತ್ರೀಯ ಭಾಷೆ" ಎಂಬ ಮಾನ್ಯತೆ ನೀಡಿತು. ಕನ್ನಡ ತಮಿಳು, ಸಂಸ್ಕೃತ, ತೆಲುಗು, ಮಲಯಾಳಂ ಮತ್ತು ಒರಿಯಾ ಜೊತೆ ಈ ಸ್ಥಾನ ಪಡೆದ ಭಾರತದ ಪ್ರಾಚೀನ ಭಾಷೆ. 2500 ವರ್ಷಗಳ ಲಿಖಿತ ಇತಿಹಾಸ ಇದಕ್ಕೆ ಆಧಾರ.'
              : 'In 2008, the Government of India conferred Classical Language status on Kannada, recognizing its rich, documented literary history spanning over 2500 years. Kannada joins Tamil, Sanskrit, Telugu, Malayalam, and Odia as India\'s classical languages.'}
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
            {[
              { kn: '2500+ ವರ್ಷ ಪ್ರಾಚೀನ', en: '2500+ years old' },
              { kn: 'ಪ್ರಾಚೀನ ಲಿಖಿತ ಸಾಹಿತ್ಯ', en: 'Ancient written literature' },
              { kn: '8 ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ ವಿಜೇತರು', en: '8 Jnanpith Award winners' },
            ].map((item, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,193,7,0.4)',
                borderRadius: 12,
                padding: '16px 24px',
                fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                fontSize: isKn ? 15 : 14,
                color: '#FFE082',
                fontWeight: 600,
              }}>
                ✓ {isKn ? item.kn : item.en}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Kavirajamarga Section ── */}
      <section className="page-section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
            <div className="section-badge" style={{ marginBottom: 20 }}>📖 {isKn ? 'ಕವಿರಾಜಮಾರ್ಗ' : 'Kavirajamarga'}</div>
            <h2 style={{
              fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
              fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
              fontWeight: 700,
              color: '#1A1A1A',
              marginBottom: 24,
            }}>
              {isKn ? 'ಕವಿರಾಜಮಾರ್ಗ – ಕನ್ನಡ ಕಾವ್ಯಶಾಸ್ತ್ರ' : 'Kavirajamarga – First Kannada Literary Treatise'}
            </h2>

            <div style={{
              background: '#FFF8E7',
              border: '1px solid #FFE082',
              borderRadius: 16,
              padding: '32px',
              textAlign: 'left',
            }}>
              <p style={{
                fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                fontSize: isKn ? 16 : 16,
                color: '#444',
                lineHeight: 1.9,
                marginBottom: 20,
              }}>
                {isKn
                  ? '"ಕವಿರಾಜಮಾರ್ಗ" ರಾಷ್ಟ್ರಕೂಟ ರಾಜ ನೃಪತುಂಗ ಅಮೋಘವರ್ಷ I ರ ಕಾಲದಲ್ಲಿ ಕ್ರಿ.ಶ. 850 ರ ಸುಮಾರಿಗೆ ರಚಿತ ಕನ್ನಡ ಕಾವ್ಯಶಾಸ್ತ್ರದ ಮೊದಲ ಕೃತಿ. ಇದು ಕನ್ನಡ ಭಾಷೆಯ ವೈಶಿಷ್ಟ್ಯ, ಕಾವ್ಯ ರಚನೆಯ ನಿಯಮಗಳು ಮತ್ತು ಆ ಕಾಲಕ್ಕೆ ಆಗಲೇ ಅಸ್ತಿತ್ವದಲ್ಲಿದ್ದ ಸಾಹಿತ್ಯ ಪರಂಪರೆಯ ಉಲ್ಲೇಖ ಮಾಡುತ್ತದೆ.'
                  : '"Kavirajamarga" (The King\'s Highway of Poets) was composed around 850 CE during the reign of Rashtrakuta king Nripatunga Amoghavarsha I. It is the first treatise on Kannada poetics, grammar, and literary criticism, and crucially references a rich literary tradition that already existed in Kannada — proving the language\'s ancient roots.'}
              </p>
              <p style={{
                fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                fontSize: isKn ? 15 : 15,
                color: '#555',
                lineHeight: 1.8,
              }}>
                {isKn
                  ? 'ಕವಿರಾಜಮಾರ್ಗ ಕನ್ನಡ ಭಾಷೆ ಮಾತನಾಡುವ ಪ್ರದೇಶ ಮತ್ತು ಜನರ ಬಗ್ಗೆ ಮಹತ್ವದ ಮಾಹಿತಿ ನೀಡುತ್ತದೆ. "ಸಮುದ್ರ ಮತ್ತು ಕಾವೇರಿ ನಡುವಿನ ಕನ್ನಡಿಗರು" ಎಂದು ಕವಿರಾಜಮಾರ್ಗ ಹೇಳುತ್ತದೆ.'
                  : 'Kavirajamarga describes the Karnataka region as "the land of the Kannada people between the sea and the Kaveri river" — giving us an early geographical definition of the Kannada-speaking homeland.'}
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
                <span className="tag">📅 c. 850 CE</span>
                <span className="tag">👑 {isKn ? 'ರಾಷ್ಟ್ರಕೂಟ ರಾಜ ನೃಪತುಂಗ' : 'Rashtrakuta Nripatunga'}</span>
                <span className="tag">📝 {isKn ? 'ಕನ್ನಡ ಕಾವ್ಯಶಾಸ್ತ್ರ' : 'Kannada Poetics'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
