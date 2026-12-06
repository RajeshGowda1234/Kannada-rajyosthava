import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext.jsx';

// ── Jnanpith Award Winners ────────────────────────────────────────────────────
const jnanpithWinners = [
  {
    name: { kn: 'ಕುವೆಂಪು', en: 'Kuvempu' },
    year: 1967,
    work: { kn: 'ಶ್ರೀ ರಾಮಾಯಣ ದರ್ಶನ', en: 'Sri Ramayana Darshana' },
    about: {
      kn: 'ರಾಷ್ಟ್ರಕವಿ, ಕರ್ನಾಟಕ ರಾಜ್ಯ ಗೀತೆ ರಚಿಸಿದರು',
      en: 'Rashtrakavi, composed the Karnataka State Anthem',
    },
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Kuvempu.jpg',
  },
  {
    name: { kn: 'ದ. ರಾ. ಬೇಂದ್ರೆ', en: 'D.R. Bendre' },
    year: 1974,
    work: { kn: 'ನಾಕುತಂತಿ', en: 'Nakutanti' },
    about: {
      kn: 'ಧಾರವಾಡ ಶೈಲಿ ಕನ್ನಡ ಕಾವ್ಯದ ಅಗ್ರಗಣ್ಯ ಕವಿ',
      en: 'Master of lyric poetry in the Dharwad Kannada tradition',
    },
    image: 'https://upload.wikimedia.org/wikipedia/en/5/50/DRBendre.jpg',
  },
  {
    name: { kn: 'ಶಿವರಾಮ ಕಾರಂತ', en: 'Shivaram Karanth' },
    year: 1978,
    work: { kn: 'ಮೂಕಜ್ಜಿಯ ಕನಸುಗಳು', en: 'Mookajjiya Kanasugalu' },
    about: {
      kn: 'ಬಹುಮುಖ ಪ್ರತಿಭೆ – ಕಾದಂಬರಿಕಾರ, ನಾಟಕಕಾರ, ಯಕ್ಷಗಾನ ಸುಧಾರಕ',
      en: 'Multi-faceted genius – novelist, playwright, Yakshagana reformer',
    },
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/00/%E0%B2%B6%E0%B2%BF%E0%B2%B5%E0%B2%B0%E0%B2%BE%E0%B2%AE_%E0%B2%95%E0%B2%BE%E0%B2%B0%E0%B2%82%E0%B2%A4.jpg',
  },
  {
    name: { kn: 'ಮಾಸ್ತಿ ವೆಂಕಟೇಶ ಅಯ್ಯಂಗಾರ', en: 'Masti Venkatesha Iyengar' },
    year: 1983,
    work: { kn: 'ಚಿಕ್ಕ ವೀರ ರಾಜೇಂದ್ರ', en: 'Chikka Vira Rajendra' },
    about: {
      kn: 'ಕನ್ನಡ ಕಿರು ಕಥೆ ಸಾಹಿತ್ಯದ ಪ್ರವರ್ತಕ',
      en: 'Pioneer of Kannada short story literature',
    },
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Masti_Venkatesh_Iyengar.png',
  },
  {
    name: { kn: 'ವಿ. ಕೃ. ಗೋಕಾಕ', en: 'V.K. Gokak' },
    year: 1990,
    work: { kn: 'ಭಾರತ ಸಿಂಧು ರಶ್ಮಿ', en: 'Bharata Sindhu Rashmi' },
    about: {
      kn: 'ಗೋಕಾಕ ಚಳವಳಿ ನಾಯಕ, ಕನ್ನಡ ಮೊದಲ ಭಾಷೆ ಹೋರಾಟ',
      en: 'Led the Gokak Movement for Kannada as first language',
    },
    image: 'https://upload.wikimedia.org/wikipedia/kn/9/9c/Gokak.jpg',
  },
  {
    name: { kn: 'ಯು. ಆರ್. ಅನಂತಮೂರ್ತಿ', en: 'U.R. Ananthamurthy' },
    year: 1994,
    work: { kn: 'ಸಂಸ್ಕಾರ', en: 'Samskara' },
    about: {
      kn: 'ನವ್ಯ ಕನ್ನಡ ಸಾಹಿತ್ಯದ ಪ್ರಮುಖ ಕಾದಂಬರಿಕಾರ',
      en: 'Leading novelist of Navya (Modernist) Kannada literature',
    },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/U_R_Ananthamurthy_Z1_%28cropped%29.JPG/960px-U_R_Ananthamurthy_Z1_%28cropped%29.JPG',
  },
  {
    name: { kn: 'ಗಿರೀಶ ಕಾರ್ನಾಡ', en: 'Girish Karnad' },
    year: 1994,
    work: { kn: 'ತಲೆದಂಡ', en: 'Taledanda' },
    about: {
      kn: 'ಪ್ರಸಿದ್ಧ ನಾಟಕಕಾರ, ಚಲನಚಿತ್ರ ನಿರ್ದೇಶಕ ಮತ್ತು ನಟ',
      en: 'Celebrated playwright, film director and actor',
    },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Girish_Karnad_Screening_Cornell_%28cropped%29.JPG/960px-Girish_Karnad_Screening_Cornell_%28cropped%29.JPG',
  },
  {
    name: { kn: 'ಚಂದ್ರಶೇಖರ ಕಂಬಾರ', en: 'Chandrashekhar Kambar' },
    year: 2011,
    work: { kn: 'ಶಿಖರ ಸೂರ್ಯ', en: 'Shikhara Surya' },
    about: {
      kn: 'ಜಾನಪದ ಪ್ರೇರಿತ ಸಾಹಿತ್ಯ ಮತ್ತು ನಾಟಕದ ಮಹಾ ಕವಿ',
      en: 'Poet and playwright inspired by folk traditions of Karnataka',
    },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Chandrashekhara_Kambara.jpg/960px-Chandrashekhara_Kambara.jpg',
  },
];

// ── Literary Movements ────────────────────────────────────────────────────────
const movements = [
  {
    name: { kn: 'ನವೋದಯ', en: 'Navodaya' },
    period: '1920s – 1940s',
    color: '#1565C0',
    icon: '🌅',
    description: {
      kn: 'ಕನ್ನಡ ಆಧುನಿಕ ಸಾಹಿತ್ಯದ ಮೊದಲ ಚಳವಳಿ. ರೊಮ್ಯಾಂಟಿಕ್ ಮತ್ತು ರಾಷ್ಟ್ರಭಕ್ತಿ ಕಾವ್ಯ ಮೂಲ ಲಕ್ಷಣ. ಕುವೆಂಪು ಮತ್ತು ಬೇಂದ್ರೆ ಪ್ರಮುಖ ಕವಿಗಳು.',
      en: 'The first modern literary movement in Kannada. Characterized by romantic and nationalist poetry. Kuvempu and Bendre were its principal voices.',
    },
    poets: 'Kuvempu, D.R. Bendre, Masti, V.K. Gokak',
  },
  {
    name: { kn: 'ನವ್ಯ', en: 'Navya' },
    period: '1950s – 1970s',
    color: '#C62828',
    icon: '🔮',
    description: {
      kn: 'ಗೋಪಾಲಕೃಷ್ಣ ಅಡಿಗ ನೇತೃತ್ವದ ಆಧುನಿಕ ಕಾವ್ಯ ಚಳವಳಿ. ರೊಮ್ಯಾಂಟಿಕ್ ಭಾವನೆಗಳ ವಿರೋಧ, ಆಧುನಿಕ ಅಸ್ತಿತ್ವವಾದ ಮತ್ತು ಸಾಮಾಜಿಕ ವಿಮರ್ಶೆ.',
      en: 'The Modernist movement led by Gopalakrishna Adiga, rejecting romanticism in favor of existentialism, social critique, and intellectual rigor.',
    },
    poets: 'Gopalakrishna Adiga, U.R. Ananthamurthy, Lankesh',
  },
  {
    name: { kn: 'ನವ್ಯೋತ್ತರ / ಬಂಡಾಯ', en: 'Bandaya (Protest)' },
    period: '1970s – 1990s',
    color: '#E65100',
    icon: '✊',
    description: {
      kn: 'ಸಾಮಾಜಿಕ ನ್ಯಾಯ, ಜಾತಿ ವಿರೋಧ ಮತ್ತು ಕಾರ್ಮಿಕ ಹಕ್ಕುಗಳ ಪರ ಸಾಹಿತ್ಯ ಚಳವಳಿ. ದಲಿತ ಮತ್ತು ಹಿಂದುಳಿದ ಜನರ ಧ್ವನಿ ಉಳಿಸಿಕೊಂಡ ಸಾಹಿತ್ಯ.',
      en: 'A protest literature movement advocating for social justice, anti-caste equality, and labor rights. Gave voice to Dalit and marginalized communities.',
    },
    poets: 'Siddalingaiah, Devanuru Mahadeva, Chandrashekhar Patil',
  },
  {
    name: { kn: 'ದಲಿತ ಸಾಹಿತ್ಯ', en: 'Dalit Literature' },
    period: '1970s – Present',
    color: '#2E7D32',
    icon: '🌱',
    description: {
      kn: 'ಕರ್ನಾಟಕ ದಲಿತ ಸಾಹಿತ್ಯ ಚಳವಳಿ ದಲಿತ ಜನಾಂಗದ ಅನುಭವ, ವೇದನೆ ಮತ್ತು ಹೋರಾಟ ಅಭಿವ್ಯಕ್ತಿಸಿತು. ಸಿದ್ಧಲಿಂಗಯ್ಯ ಈ ಚಳವಳಿಯ ಪ್ರಮುಖ ಕವಿ.',
      en: 'The Dalit literary movement in Karnataka expressed the lived experience, pain, and struggle of Dalit communities. Siddalingaiah was its most prominent voice.',
    },
    poets: 'Siddalingaiah, Devanuru Mahadeva, B.T. Lalitha Naik',
  },
];

// ── Proverbs ──────────────────────────────────────────────────────────────────
const proverbs = [
  {
    kn: 'ಕಲಿತವನು ಕೆಡುತ್ತಾನೆ, ಕಲಿಯದವನು ಕೆಡಲಾರ',
    meaning: { kn: 'ಜ್ಞಾನ ತಪ್ಪಾಗಿ ಬಳಸಿದರೆ ಹಾನಿ', en: 'Knowledge misused brings harm – education demands wisdom.' },
    transliteration: 'Kalitavanu keḍuttāne, kaliyādavanu keḍalāra',
  },
  {
    kn: 'ಮಾಡಿದ್ದುಣ್ಣೋ ಮಹರಾಯ',
    meaning: { kn: 'ನೀವು ಮಾಡಿದ ಕರ್ಮ ಫಲ ಅನುಭವಿಸಬೇಕು', en: 'You reap what you sow – face the consequences of your own actions.' },
    transliteration: 'Māḍiddhuṇṇo maharāya',
  },
  {
    kn: 'ಅತಿ ಆಸೆ ಗತಿ ನಾಶ',
    meaning: { kn: 'ಅತಿಯಾದ ದುರಾಸೆ ನಾಶ ತರುತ್ತದೆ', en: 'Excessive greed leads to ruin.' },
    transliteration: 'Ati āse gati nāśa',
  },
  {
    kn: 'ನಾಯಿ ಬಾಲ ಡೊಂಕು ಸ್ವಭಾವ ಬದಲಾಗದು',
    meaning: { kn: 'ಕೆಟ್ಟ ಸ್ವಭಾವ ಬದಲಾಗಲ್ಲ', en: "A dog's tail stays crooked – a bad nature never changes." },
    transliteration: 'Nāyi bāla ḍoṅku svabhāva badalāgadu',
  },
  {
    kn: 'ಹಗಲು ಕಳೆದರೆ ಇರುಳು, ಪ್ರಯತ್ನ ಮಾಡಿದರೆ ಫಲ',
    meaning: { kn: 'ಕಷ್ಟ ಪಟ್ಟರೆ ಯಶಸ್ಸು ಸಿಗುತ್ತದೆ', en: 'After day comes night; after effort comes reward.' },
    transliteration: 'Hagalu kaḷedare iruḷu, prayatna māḍidare phala',
  },
  {
    kn: 'ಆರೋಗ್ಯವೇ ಭಾಗ್ಯ',
    meaning: { kn: 'ಆರೋಗ್ಯ ಸಂಪತ್ತು ಎಲ್ಲದಕ್ಕಿಂತ ದೊಡ್ಡದು', en: 'Health is wealth – the greatest treasure of all.' },
    transliteration: 'Ārogyave bhāgya',
  },
  {
    kn: 'ಕೈ ಮೀರಿದ ಮೇಲೆ ಕಡ್ಡಿ ತೀರ',
    meaning: { kn: 'ಅವಕಾಶ ಹೋದ ಮೇಲೆ ಪಶ್ಚಾತ್ತಾಪ ಅರ್ಥವಿಲ್ಲ', en: 'Once the chance is lost, regret is useless.' },
    transliteration: 'Kai mīrida mēle kaḍḍi tīra',
  },
  {
    kn: 'ಒಳ್ಳೆಯ ಮಾತು ಓಕರಿಕೆ ತರದು',
    meaning: { kn: 'ಒಳ್ಳೆಯ ಮಾತು ಯಾರಿಗೂ ತೊಂದರೆ ಮಾಡದು', en: 'Kind words never cause harm to anyone.' },
    transliteration: 'Oḷḷeya mātu ōkarike taradu',
  },
];

// ── Famous Quotes ─────────────────────────────────────────────────────────────
const quotes = [
  {
    text: { kn: 'ಸರ್ವ ಜನಾಂಗದ ಶಾಂತಿಯ ತೋಟ ನಮ್ಮ ಕರ್ನಾಟಕ!', en: 'Karnataka – a garden of peace for all peoples!' },
    author: { kn: 'ಕುವೆಂಪು', en: 'Kuvempu' },
  },
  {
    text: { kn: 'ಮನುಷ್ಯ ಜಾತಿ ತಾನೊಂದೆ ವಲಂ', en: 'Humanity is but one single race.' },
    author: { kn: 'ಬಸವಣ್ಣ', en: 'Basavanna' },
  },
  {
    text: { kn: 'ಕನ್ನಡ ತಾಯ ಮಡಿಲ ಮೇಲೆ ತಲೆ ಇಡುವೆ ನಾನು', en: 'I rest my head on the lap of Mother Kannada.' },
    author: { kn: 'ರಾಷ್ಟ್ರಕವಿ ಕುವೆಂಪು', en: 'Rashtrakavi Kuvempu' },
  },
  {
    text: { kn: 'ಕಾಯಕವೇ ಕೈಲಾಸ', en: 'Work is divine – Labor is the path to God.' },
    author: { kn: 'ಬಸವಣ್ಣ', en: 'Basavanna' },
  },
];

// ── Famous Works ──────────────────────────────────────────────────────────────
const classicalWorks = [
  { title: { kn: 'ಆದಿಪುರಾಣ', en: 'Adipurana' }, author: { kn: 'ಪಂಪ', en: 'Pampa' }, year: '941 CE', genre: { kn: 'ಮಹಾಕಾವ್ಯ', en: 'Epic' } },
  { title: { kn: 'ಗದಾಯುದ್ಧ', en: 'Gadayuddha' }, author: { kn: 'ರನ್ನ', en: 'Ranna' }, year: '993 CE', genre: { kn: 'ಮಹಾಕಾವ್ಯ', en: 'Epic' } },
  { title: { kn: 'ವಚನ ಶತಕ', en: 'Vachana Shataka' }, author: { kn: 'ಬಸವಣ್ಣ', en: 'Basavanna' }, year: '12th CE', genre: { kn: 'ವಚನ', en: 'Vachana' } },
  { title: { kn: 'ರಾಮಾಯಣ ದರ್ಶನ', en: 'Ramayana Darshana' }, author: { kn: 'ಕುವೆಂಪು', en: 'Kuvempu' }, year: '1949', genre: { kn: 'ಮಹಾಕಾವ್ಯ', en: 'Epic' } },
  { title: { kn: 'ಸಂಸ್ಕಾರ', en: 'Samskara' }, author: { kn: 'ಯು. ಆರ್. ಅನಂತಮೂರ್ತಿ', en: 'U.R. Ananthamurthy' }, year: '1965', genre: { kn: 'ಕಾದಂಬರಿ', en: 'Novel' } },
  { title: { kn: 'ಮಾಲೆಗಳಲ್ಲಿ ಮದುಮಗಳು', en: 'Malegallali Madumagu' }, author: { kn: 'ಕುವೆಂಪು', en: 'Kuvempu' }, year: '1967', genre: { kn: 'ಕಾದಂಬರಿ', en: 'Novel' } },
  { title: { kn: 'ಚೋಮನ ದುಡಿ', en: 'Choman Dudi' }, author: { kn: 'ಶಿವರಾಮ ಕಾರಂತ', en: 'Shivaram Karanth' }, year: '1933', genre: { kn: 'ಕಾದಂಬರಿ', en: 'Novel' } },
  { title: { kn: 'ಮೈಸೂರು ಮಲ್ಲಿಗೆ', en: 'Mysore Mallige' }, author: { kn: 'ಕೆ. ಎಸ್. ನರಸಿಂಹಸ್ವಾಮಿ', en: 'K.S. Narasimhaswamy' }, year: '1942', genre: { kn: 'ಕಾವ್ಯ', en: 'Poetry' } },
];

// ── Component ─────────────────────────────────────────────────────────────────
export default function Literature() {
  const { lang, t, tObj } = useLang();
  const isKn = lang === 'kn';
  const [activeTab, setActiveTab] = useState('jnanpith');

  const tabs = [
    { id: 'jnanpith', label: { kn: 'ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ', en: 'Jnanpith Awards' }, icon: '🏆' },
    { id: 'movements', label: { kn: 'ಸಾಹಿತ್ಯ ಚಳವಳಿ', en: 'Literary Movements' }, icon: '📖' },
    { id: 'classics', label: { kn: 'ಪ್ರಸಿದ್ಧ ಕೃತಿಗಳು', en: 'Classic Works' }, icon: '📚' },
    { id: 'proverbs', label: { kn: 'ಗಾದೆ ಮಾತುಗಳು', en: 'Proverbs' }, icon: '💬' },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <div className="page-hero">
        <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: '#FFE082' }}>
          📚 {t('literature.title')}
        </div>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif' }}
        >
          {t('literature.title')}
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          {t('literature.subtitle')}
        </motion.p>

        {/* Quick stats */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 32, marginTop: 40 }}>
          {[
            { num: '8', label: { kn: 'ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ', en: 'Jnanpith Awards' }, icon: '🏆' },
            { num: '2,500+', label: { kn: 'ವರ್ಷ ಸಾಹಿತ್ಯ', en: 'Years of Literature' }, icon: '📜' },
            { num: '4', label: { kn: 'ಸಾಹಿತ್ಯ ಚಳವಳಿ', en: 'Literary Movements' }, icon: '🔮' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24 }}>{s.icon}</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: '#FFC107', fontFamily: 'Playfair Display, serif' }}>{s.num}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif' }}>
                {tObj(s.label)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Tabs Navigation ── */}
      <div style={{ background: '#fff', borderBottom: '1px solid #E8E0D0', position: 'sticky', top: 72, zIndex: 100 }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 0, overflowX: 'auto' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '16px 24px',
                  border: 'none',
                  background: 'transparent',
                  borderBottom: activeTab === tab.id ? '3px solid #C62828' : '3px solid transparent',
                  color: activeTab === tab.id ? '#C62828' : '#666',
                  fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                  fontSize: isKn ? 14 : 14,
                  fontWeight: activeTab === tab.id ? 700 : 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s',
                }}
              >
                {tab.icon} {tObj(tab.label)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tab Content ── */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">

          {/* Jnanpith Winners */}
          {activeTab === 'jnanpith' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <div className="section-badge" style={{ marginBottom: 16 }}>🏆 {t('literature.jnanpith')}</div>
                <h2 className="section-title" style={{ marginBottom: 12 }}>
                  {isKn ? 'ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ ವಿಜೇತರು' : 'Jnanpith Award Winners'}
                </h2>
                <p className="section-subtitle">
                  {isKn
                    ? 'ಭಾರತದ ಅತ್ಯುಚ್ಚ ಸಾಹಿತ್ಯ ಪ್ರಶಸ್ತಿ – ಕನ್ನಡ 8 ಪ್ರಶಸ್ತಿ ಗಳಿಸಿ ಎಲ್ಲ ಭಾಷೆಗಳಲ್ಲಿ ಮೊದಲ ಸ್ಥಾನ'
                    : "India's highest literary honor – Kannada leads all languages with 8 Jnanpith Awards"}
                </p>
              </div>
              <div className="grid-2">
                {jnanpithWinners.map((winner, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (i % 2) * 0.1 }}
                    className="card"
                    style={{ padding: '28px 24px', display: 'flex', gap: 20, alignItems: 'flex-start' }}
                  >
                    <div style={{ flexShrink: 0 }}>
                      <img
                        src={winner.image}
                        alt={tObj(winner.name)}
                        style={{ width: 80, height: 80, borderRadius: 12, objectFit: 'cover', border: '3px solid #FFE082' }}
                        onError={e => { e.currentTarget.style.opacity = '0.3'; }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                        <span style={{
                          background: '#C62828', color: '#fff',
                          fontSize: 11, fontWeight: 700,
                          padding: '3px 10px', borderRadius: 100,
                          fontFamily: 'Inter, sans-serif',
                        }}>
                          🏆 {winner.year}
                        </span>
                      </div>
                      <h3 style={{
                        fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                        fontSize: isKn ? 18 : 18, fontWeight: 700,
                        color: '#1A1A1A', marginBottom: 4,
                      }}>
                        {tObj(winner.name)}
                      </h3>
                      <div style={{ fontSize: 13, color: '#777', fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', marginBottom: 8, fontStyle: 'italic' }}>
                        {isKn ? 'ಕೃತಿ: ' : 'Work: '}{tObj(winner.work)}
                      </div>
                      <p style={{
                        fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                        fontSize: 13, color: '#555', lineHeight: 1.6, margin: 0,
                      }}>
                        {tObj(winner.about)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Literary Movements */}
          {activeTab === 'movements' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <div className="section-badge" style={{ marginBottom: 16 }}>📖 {t('literature.movements')}</div>
                <h2 className="section-title">{isKn ? 'ಕನ್ನಡ ಸಾಹಿತ್ಯ ಚಳವಳಿಗಳು' : 'Kannada Literary Movements'}</h2>
              </div>
              <div className="grid-2">
                {movements.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (i % 2) * 0.1 }}
                    className="card"
                    style={{ padding: '28px 24px', borderTop: `4px solid ${m.color}` }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                      <div style={{
                        width: 48, height: 48,
                        background: `${m.color}15`,
                        border: `2px solid ${m.color}`,
                        borderRadius: 12,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 22, flexShrink: 0,
                      }}>
                        {m.icon}
                      </div>
                      <div>
                        <h3 style={{
                          fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                          fontSize: 20, fontWeight: 700, color: '#1A1A1A',
                        }}>
                          {tObj(m.name)}
                        </h3>
                        <div style={{ fontSize: 12, color: m.color, fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>
                          {m.period}
                        </div>
                      </div>
                    </div>
                    <p style={{
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                      fontSize: isKn ? 14 : 14,
                      color: '#555',
                      lineHeight: 1.7,
                      marginBottom: 16,
                    }}>
                      {tObj(m.description)}
                    </p>
                    <div style={{ fontSize: 12, color: '#999', fontFamily: 'Inter, sans-serif', borderTop: '1px solid #f0f0f0', paddingTop: 12 }}>
                      ✍️ <strong>{isKn ? 'ಪ್ರಮುಖ ಕವಿಗಳು' : 'Key Poets'}:</strong> {m.poets}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Classic Works */}
          {activeTab === 'classics' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <div className="section-badge" style={{ marginBottom: 16 }}>📚 {t('literature.classical')}</div>
                <h2 className="section-title">{isKn ? 'ಕನ್ನಡ ಅಮರ ಕೃತಿಗಳು' : 'Immortal Works of Kannada Literature'}</h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
                {classicalWorks.map((work, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (i % 3) * 0.1 }}
                    className="card"
                    style={{ padding: '24px', display: 'flex', gap: 16, alignItems: 'flex-start' }}
                  >
                    <div style={{
                      width: 48, height: 48, borderRadius: 10,
                      background: 'linear-gradient(135deg, #C62828, #8B1A1A)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#FFE082', fontWeight: 800, fontSize: 18, flexShrink: 0,
                      fontFamily: 'Playfair Display, serif',
                    }}>
                      {i + 1}
                    </div>
                    <div>
                      <h4 style={{
                        fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                        fontSize: isKn ? 17 : 17, fontWeight: 700, color: '#1A1A1A', marginBottom: 4,
                      }}>
                        {tObj(work.title)}
                      </h4>
                      <div style={{ fontSize: 13, color: '#C62828', fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', marginBottom: 6, fontWeight: 600 }}>
                        {tObj(work.author)}
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <span className="tag" style={{ fontSize: 11 }}>{work.year}</span>
                        <span className="tag tag-yellow" style={{ fontSize: 11, fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif' }}>{tObj(work.genre)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Proverbs */}
          {activeTab === 'proverbs' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <div className="section-badge" style={{ marginBottom: 16 }}>💬 {t('literature.proverbs')}</div>
                <h2 className="section-title">{isKn ? 'ಕನ್ನಡ ಗಾದೆ ಮಾತುಗಳು' : 'Kannada Proverbs'}</h2>
                <p className="section-subtitle">
                  {isKn ? 'ಕನ್ನಡ ಜಾನಪದ ಜ್ಞಾನ – ಜೀವನದ ಮೌಲ್ಯಗಳ ಸಾರ' : 'Folk wisdom of the Kannada people'}
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 24 }}>
                {proverbs.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (i % 2) * 0.1 }}
                    className="card"
                    style={{ padding: '28px 24px' }}
                  >
                    {/* Kannada proverb */}
                    <div style={{
                      fontFamily: 'Noto Sans Kannada, sans-serif',
                      fontSize: 20,
                      fontWeight: 700,
                      color: '#C62828',
                      marginBottom: 8,
                      lineHeight: 1.5,
                    }}>
                      "{p.kn}"
                    </div>
                    {/* Transliteration */}
                    <div style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 13,
                      color: '#999',
                      fontStyle: 'italic',
                      marginBottom: 12,
                    }}>
                      {p.transliteration}
                    </div>
                    {/* Divider */}
                    <div style={{ height: 1, background: '#E8E0D0', marginBottom: 12 }} />
                    {/* Meaning */}
                    <div style={{
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                      fontSize: 14,
                      color: '#444',
                      lineHeight: 1.7,
                    }}>
                      💡 {tObj(p.meaning)}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── Famous Quotes Banner ── */}
      <section style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #333 100%)', padding: '80px 24px' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-badge" style={{ marginBottom: 16, background: 'rgba(255,193,7,0.1)', border: '1px solid rgba(255,193,7,0.3)', color: '#FFC107' }}>
              💭 {isKn ? 'ಪ್ರಸಿದ್ಧ ಉಲ್ಲೇಖಗಳು' : 'Famous Quotations'}
            </div>
            <h2 style={{
              fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
              fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
              color: '#FFE082',
              marginBottom: 16,
            }}>
              {isKn ? 'ಕನ್ನಡ ಸಾಹಿತಿಗಳ ಅಮರ ನುಡಿಗಳು' : 'Timeless Words of Kannada Literati'}
            </h2>
          </div>
          <div className="grid-2">
            {quotes.map((q, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 2) * 0.1 }}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,193,7,0.2)',
                  borderRadius: 16,
                  padding: '28px',
                }}
              >
                <div style={{ fontSize: 40, color: '#FFC107', marginBottom: 12, fontFamily: 'Playfair Display, serif' }}>"</div>
                <p style={{
                  fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                  fontSize: isKn ? 18 : 18,
                  color: '#fff',
                  lineHeight: 1.7,
                  fontStyle: 'italic',
                  marginBottom: 16,
                }}>
                  {tObj(q.text)}
                </p>
                <div style={{
                  fontSize: 14,
                  color: '#FFC107',
                  fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                  fontWeight: 600,
                }}>
                  — {tObj(q.author)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
