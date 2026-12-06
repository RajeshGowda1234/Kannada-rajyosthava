import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext.jsx';

const timelineEvents = [
  {
    year: '300 BCE – 300 CE',
    icon: '🏺',
    titleKn: 'ಸತವಾಹನ ರಾಜ್ಯ',
    titleEn: 'Satavahana Dynasty',
    descKn: 'ಸತವಾಹನ ರಾಜ ವಂಶವು ದಕ್ಕನ್ ಪ್ರಸ್ಥಭೂಮಿಯಲ್ಲಿ ಪ್ರಭಾವಶಾಲಿ ರಾಜ್ಯ ಸ್ಥಾಪಿಸಿತು. ಕರ್ನಾಟಕ ಪ್ರದೇಶದ ಮೇಲೆ ಇವರ ಆಳ್ವಿಕೆ ಪ್ರಾರಂಭಿಕ ರಾಜಕೀಯ ಏಕೀಕರಣಕ್ಕೆ ಕಾರಣವಾಯಿತು.',
    descEn: 'The Satavahana dynasty established a powerful kingdom across the Deccan Plateau, providing early political consolidation over the Karnataka region.',
  },
  {
    year: '325 – 550 CE',
    icon: '👑',
    titleKn: 'ಕದಂಬ ರಾಜ ವಂಶ',
    titleEn: 'Kadamba Dynasty',
    descKn: 'ಕದಂಬ ರಾಜ ವಂಶ ಉತ್ತರ ಕರ್ನಾಟಕದ ಬನವಾಸಿಯನ್ನು ರಾಜಧಾನಿಯಾಗಿ ಕೊಂಡು ಕನ್ನಡ ಭಾಷೆಯ ಮೊದಲ ಶಾಸನಗಳನ್ನು ಬಿಟ್ಟಿದ್ದಾರೆ. ಇವರು ಕರ್ನಾಟಕದ ಮೊದಲ ಸ್ಥಳೀಯ ರಾಜ ವಂಶ.',
    descEn: 'The Kadamba dynasty, with their capital at Banavasi in North Karnataka, is considered the first indigenous ruling dynasty of Karnataka and produced the earliest Kannada inscriptions.',
  },
  {
    year: '543 – 757 CE',
    icon: '⚔️',
    titleKn: 'ವಾತಾಪಿ ಚಾಲುಕ್ಯರು',
    titleEn: 'Badami Chalukyas',
    descKn: 'ಚಾಲುಕ್ಯ ರಾಜ ವಂಶ ಬಾದಾಮಿ (ವಾತಾಪಿ) ಯನ್ನು ರಾಜಧಾನಿಯಾಗಿ ಕೊಂಡು ಪ್ರತಾಪಶಾಲಿ ಸಾಮ್ರಾಜ್ಯ ನಿರ್ಮಿಸಿದರು. ಐಹೊಳೆ, ಪಟ್ಟದಕಲ್ಲು ಮತ್ತು ಬಾದಾಮಿಯ ಗುಹಾ ದೇವಾಲಯಗಳು ಈ ಯುಗದ ವಾಸ್ತುಶಿಲ್ಪದ ಮೇರುಕೃತಿಗಳು.',
    descEn: 'The Badami Chalukyas built a powerful empire with their capital at Vatapi (Badami). Their rock-cut temples at Aihole, Pattadakal and Badami are architectural masterpieces now recognised as UNESCO World Heritage Sites.',
  },
  {
    year: '753 – 973 CE',
    icon: '🏺',
    titleKn: 'ರಾಷ್ಟ್ರಕೂಟ ರಾಜ ವಂಶ',
    titleEn: 'Rashtrakuta Dynasty',
    descKn: 'ರಾಷ್ಟ್ರಕೂಟ ರಾಜ ವಂಶ ಭಾರತದ ಅತ್ಯಂತ ಪ್ರಬಲ ರಾಜ ವಂಶಗಳಲ್ಲಿ ಒಂದಾಗಿತ್ತು. ಇವರ ಕಾಲದಲ್ಲಿ ಕನ್ನಡ ಸಾಹಿತ್ಯ ಮತ್ತು ಕಲೆ ಅಭಿವೃದ್ಧಿಗೊಂಡಿತು.',
    descEn: 'The Rashtrakuta dynasty was one of the most powerful empires of India, known for their patronage of Kannada literature and art. The Ellora caves were constructed under their influence.',
  },
  {
    year: '1000 – 1346 CE',
    icon: '⭐',
    titleKn: 'ಹೊಯ್ಸಳ ರಾಜ ವಂಶ',
    titleEn: 'Hoysala Dynasty',
    descKn: 'ಹೊಯ್ಸಳ ರಾಜ ವಂಶ ಕರ್ನಾಟಕದ ಅತ್ಯಂತ ಸುಂದರ ದೇವಾಲಯಗಳನ್ನು ನಿರ್ಮಿಸಿದ ರಾಜ ವಂಶ. ಬೇಲೂರು ಚನ್ನಕೇಶವ, ಹಳೇಬೀಡು ಹೊಯ್ಸಳೇಶ್ವರ ಮತ್ತು ಸೋಮನಾಥಪುರ ದೇವಾಲಯಗಳು ಇವರ ವಾಸ್ತುಶಿಲ್ಪದ ಹೆಗ್ಗಳಿಕೆ.',
    descEn: 'The Hoysala dynasty created some of Karnataka\'s most exquisite temples. Belur, Halebidu and Somnathapura temples showcase the remarkable Hoysala architectural style, now UNESCO-listed.',
  },
  {
    year: '1336 – 1646 CE',
    icon: '🏰',
    titleKn: 'ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯ',
    titleEn: 'Vijayanagara Empire',
    descKn: 'ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯ ದಕ್ಷಿಣ ಭಾರತದ ಅತ್ಯಂತ ಶ್ರೇಷ್ಠ ಹಿಂದೂ ಸಾಮ್ರಾಜ್ಯ. ರಾಜಧಾನಿ ಹಂಪಿ ವಿಶ್ವದ ಅತ್ಯಂತ ಶ್ರೀಮಂತ ನಗರಗಳಲ್ಲಿ ಒಂದಾಗಿತ್ತು. ಕನ್ನಡ ಸಾಹಿತ್ಯ ಮತ್ತು ಸಂಸ್ಕೃತಿ ಈ ಕಾಲದಲ್ಲಿ ಉನ್ನತ ಶಿಖರ ಮುಟ್ಟಿತು.',
    descEn: 'The Vijayanagara Empire was the greatest Hindu empire of South India. Its capital Hampi was one of the wealthiest cities in the world. Kannada literature and culture reached its zenith during this era.',
  },
  {
    year: '1750 – 1799 CE',
    icon: '🗡️',
    titleKn: 'ಹೈದರ್ ಅಲಿ ಮತ್ತು ಟಿಪ್ಪು ಸುಲ್ತಾನ',
    titleEn: 'Hyder Ali & Tipu Sultan',
    descKn: 'ಹೈದರ್ ಅಲಿ ಮತ್ತು ಅವರ ಪುತ್ರ ಟಿಪ್ಪು ಸುಲ್ತಾನ ಮೈಸೂರು ರಾಜ್ಯದ ಬ್ರಿಟಿಷ್ ವಿರೋಧಿ ಹೋರಾಟದ ಸಂಕೇತ. ಟಿಪ್ಪು ಸುಲ್ತಾನ ೧೭೯೯ ರಲ್ಲಿ ಶ್ರೀರಂಗಪಟ್ಟಣದ ಯುದ್ಧದಲ್ಲಿ ಹೋರಾಡಿ ವೀರ ಮರಣ ಪಡೆದರು.',
    descEn: 'Hyder Ali and his son Tipu Sultan symbolise Mysore\'s fierce resistance against British colonialism. Tipu Sultan fell fighting at the Battle of Srirangapatna in 1799.',
  },
  {
    year: '1881 – 1956',
    icon: '✊',
    titleKn: 'ಕರ್ನಾಟಕ ಏಕೀಕರಣ ಚಳವಳಿ',
    titleEn: 'Karnataka Ekikarana Movement',
    descKn: 'ಆಲೂರು ವೆಂಕಟರಾಯ, ಹರ್ಡೇಕರ್ ಮಂಜಪ್ಪ ಮತ್ತು ಇತರ ನಾಯಕರ ನೇತೃತ್ವದಲ್ಲಿ ಕನ್ನಡ ಮಾತನಾಡುವ ಜನರನ್ನು ಒಂದು ರಾಜ್ಯದ ಅಡಿಯಲ್ಲಿ ಒಂದುಗೂಡಿಸಲು ದಶಕಗಳ ಹೋರಾಟ ನಡೆಯಿತು.',
    descEn: 'Led by Alur Venkata Rao, Hardekar Manjappa and others, the Ekikarana Movement fought for decades to unite all Kannada-speaking regions into a single state.',
  },
  {
    year: 'ನವೆಂಬರ್ ೧, ೧೯೫೬',
    yearEn: 'November 1, 1956',
    icon: '🎉',
    highlight: true,
    titleKn: 'ಮೈಸೂರು ರಾಜ್ಯ ರಚನೆ',
    titleEn: 'Formation of Mysore State',
    descKn: 'ರಾಜ್ಯ ಪುನರ್ ಸಂಘಟನ ಕಾಯ್ದೆ ೧೯೫೬ ರ ಅಡಿಯಲ್ಲಿ ಕನ್ನಡ ಮಾತನಾಡುವ ಎಲ್ಲಾ ಪ್ರದೇಶಗಳನ್ನು ಒಂದುಗೂಡಿಸಿ ಮೈಸೂರು ರಾಜ್ಯ ರಚಿಸಲಾಯಿತು. ಇದು ಕನ್ನಡಿಗರ ಶ್ರೇಷ್ಠ ಸಾಧನೆ.',
    descEn: 'Under the States Reorganisation Act 1956, all Kannada-speaking regions were unified to form Mysore State on November 1, 1956 — the greatest achievement of the Ekikarana Movement.',
  },
  {
    year: 'ನವೆಂಬರ್ ೧, ೧೯೭೩',
    yearEn: 'November 1, 1973',
    icon: '🌟',
    highlight: true,
    titleKn: 'ಕರ್ನಾಟಕ ಎಂದು ಮರುನಾಮಕರಣ',
    titleEn: 'Renamed Karnataka',
    descKn: 'ಮೈಸೂರು ರಾಜ್ಯವನ್ನು ಅಧಿಕೃತವಾಗಿ "ಕರ್ನಾಟಕ" ಎಂದು ಮರುನಾಮಕರಣ ಮಾಡಲಾಯಿತು. ಮುಖ್ಯಮಂತ್ರಿ ದೇವರಾಜ ಅರಸು ಅವರ ನೇತೃತ್ವದಲ್ಲಿ ಈ ಐತಿಹಾಸಿಕ ನಿರ್ಣಯ ತೆಗೆದುಕೊಳ್ಳಲಾಯಿತು. ಅಂದಿನಿಂದ ನವೆಂಬರ್ ೧ ರಾಜ್ಯೋತ್ಸವ ದಿನ.',
    descEn: 'Mysore State was officially renamed "Karnataka" on November 1, 1973. Under Chief Minister Devaraj Urs, this historic decision was taken. Since then, November 1 is celebrated as Rajyotsava Day.',
  },
];

const keyPersonalities = [
  {
    nameKn: 'ಆಲೂರು ವೆಂಕಟರಾಯ',
    nameEn: 'Alur Venkata Rao',
    roleKn: 'ಕರ್ನಾಟಕ ಏಕೀಕರಣ ಚಳವಳಿ ಪಿತಾಮಹ',
    roleEn: 'Father of Karnataka Unification Movement',
    descKn: '೧೯೦೫ ರಿಂದ ಕನ್ನಡ ಏಕೀಕರಣಕ್ಕಾಗಿ ಅವಿಶ್ರಾಂತ ದುಡಿದರು. "ಕರ್ನಾಟಕ ಗತ ವೈಭವ" ಕೃತಿ ರಚಿಸಿ ಕನ್ನಡ ಅಸ್ಮಿತೆ ಜಾಗೃತಗೊಳಿಸಿದರು.',
    descEn: 'Worked tirelessly from 1905 for Kannada unification. His book "Karnataka Gatha Vaibhava" awakened Kannada identity and pride.',
  },
  {
    nameKn: 'ಹರ್ಡೇಕರ್ ಮಂಜಪ್ಪ',
    nameEn: 'Hardekar Manjappa',
    roleKn: 'ಏಕೀಕರಣ ಚಳವಳಿ ನಾಯಕ',
    roleEn: 'Unification Movement Leader',
    descKn: 'ಕರ್ನಾಟಕ ಏಕೀಕರಣ ಚಳವಳಿಗೆ ಸಕ್ರಿಯ ನಾಯಕತ್ವ ನೀಡಿ ಕನ್ನಡಿಗರನ್ನು ಒಂದುಗೂಡಿಸಲು ಪ್ರಯತ್ನಿಸಿದರು.',
    descEn: 'Provided active leadership to the Karnataka Ekikarana movement and worked to unite all Kannadigas under a single linguistic state.',
  },
  {
    nameKn: 'ಸ್ ನಿಜಲಿಂಗಪ್ಪ',
    nameEn: 'S. Nijalingappa',
    roleKn: 'ಕರ್ನಾಟಕ ಮೊದಲ ಮುಖ್ಯಮಂತ್ರಿ',
    roleEn: '2nd Chief Minister of Karnataka',
    descKn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ರಚನೆ ನಂತರ ರಾಜ್ಯದ ಏಳಿಗೆಗೆ ಶ್ರಮಿಸಿದ ನಾಯಕ.',
    descEn: 'A stalwart leader who worked for the development and growth of Karnataka after its formation in 1956.',
  },
];

export default function History() {
  const { lang, t, tObj } = useLang();
  const isKn = lang === 'kn';

  return (
    <>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: '#FFE082' }}>
          📜 {t('history.title')}
        </div>
        <h1>{t('history.title')}</h1>
        <p>{t('history.subtitle')}</p>
      </div>

      {/* Ekikarana Section */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'center' }}>
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="section-badge" style={{ marginBottom: 16 }}>{t('history.ekikaranaTitle')}</div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 700, marginBottom: 20, color: '#1A1A1A' }}>
                {t('history.ekikaranaTitle')}
              </h2>
              <p style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: isKn ? 17 : 16, lineHeight: 1.8, color: '#555', marginBottom: 20 }}>
                {t('history.ekikaranaText')}
              </p>
              <p style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: isKn ? 17 : 16, lineHeight: 1.8, color: '#555' }}>
                {t('history.formationText')}
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { year: '1956', label: isKn ? 'ರಾಜ್ಯ ರಚನೆ' : 'State Formation', color: '#C62828' },
                { year: '1973', label: isKn ? 'ಮರುನಾಮಕರಣ' : 'Renamed Karnataka', color: '#F57F17' },
                { year: '31', label: isKn ? 'ಜಿಲ್ಲೆಗಳು' : 'Districts', color: '#1B5E20' },
                { year: '8', label: isKn ? 'ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ' : 'Jnanpith Awards', color: '#1A237E' },
              ].map((item, i) => (
                <div key={i} style={{
                  background: '#fff', borderRadius: 12, padding: '28px 20px', textAlign: 'center',
                  border: `2px solid ${item.color}20`, boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                }}>
                  <div style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 800, color: item.color, fontFamily: 'Playfair Display, serif' }}>
                    {item.year}
                  </div>
                  <div style={{ fontSize: 13, color: '#666', fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', marginTop: 4 }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 1956 vs 1973 */}
      <section className="page-section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="section-title">{isKn ? '೧೯೫೬ ಮತ್ತು ೧೯೭೩ – ಎರಡು ಮಹತ್ವದ ದಿನಗಳು' : '1956 & 1973 – Two Historic Milestones'}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {[
              {
                year: '1956',
                icon: '🏛️',
                color: '#C62828',
                title: t('history.formationTitle'),
                text: t('history.formationText'),
              },
              {
                year: '1973',
                icon: '🌟',
                color: '#F57F17',
                title: t('history.renamingTitle'),
                text: t('history.renamingText'),
              },
              {
                year: 'ಪ್ರತಿ ವರ್ಷ / Every Year',
                icon: '🎊',
                color: '#1B5E20',
                title: t('history.whyCelebrate'),
                text: t('history.whyCelebrateText'),
              },
            ].map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                style={{
                  padding: '36px 28px', borderRadius: 16,
                  border: `1.5px solid ${item.color}30`,
                  background: `linear-gradient(135deg, ${item.color}06, transparent)`,
                  boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
                }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{item.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: item.color, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8, fontFamily: 'Inter, sans-serif' }}>
                  {item.year}
                </div>
                <h3 style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif', fontSize: isKn ? 18 : 19, fontWeight: 700, color: '#1A1A1A', marginBottom: 14 }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: 15, lineHeight: 1.7, color: '#555' }}>
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 className="section-title">{t('history.timelineTitle')}</h2>
          </div>
          <div style={{ position: 'relative', maxWidth: 900, margin: '0 auto' }}>
            {/* Center Line */}
            <div style={{
              position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2,
              background: 'linear-gradient(to bottom, #C62828, #FFC107)',
              transform: 'translateX(-50%)',
            }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {timelineEvents.map((event, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    style={{
                      display: 'flex',
                      justifyContent: isLeft ? 'flex-end' : 'flex-start',
                      paddingRight: isLeft ? '52%' : 0,
                      paddingLeft: isLeft ? 0 : '52%',
                      paddingBottom: 32,
                      position: 'relative',
                    }}
                  >
                    {/* Dot */}
                    <div style={{
                      position: 'absolute',
                      left: '50%', top: 20,
                      transform: 'translateX(-50%)',
                      width: event.highlight ? 20 : 14,
                      height: event.highlight ? 20 : 14,
                      borderRadius: '50%',
                      background: event.highlight ? '#C62828' : '#FFC107',
                      border: event.highlight ? '3px solid #8B1A1A' : '2px solid #F57F17',
                      zIndex: 2,
                    }} />
                    <div style={{
                      background: event.highlight ? 'linear-gradient(135deg, #C62828, #8B1A1A)' : '#fff',
                      color: event.highlight ? '#fff' : '#1A1A1A',
                      borderRadius: 12,
                      padding: '20px 24px',
                      boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
                      border: event.highlight ? 'none' : '1px solid #E8E0D0',
                      maxWidth: '90%',
                    }}>
                      <div style={{
                        fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8,
                        color: event.highlight ? 'rgba(255,255,255,0.8)' : '#C62828',
                        fontFamily: 'Inter, sans-serif',
                      }}>
                        {event.icon} {isKn ? event.year : (event.yearEn || event.year)}
                      </div>
                      <h3 style={{
                        fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                        fontSize: isKn ? 16 : 17, fontWeight: 700, marginBottom: 8,
                        color: event.highlight ? '#FFD54F' : '#1A1A1A',
                      }}>
                        {isKn ? event.titleKn : event.titleEn}
                      </h3>
                      <p style={{
                        fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                        fontSize: 14, lineHeight: 1.6,
                        color: event.highlight ? 'rgba(255,255,255,0.88)' : '#555',
                      }}>
                        {isKn ? event.descKn : event.descEn}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Key Personalities */}
      <section className="page-section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="section-title">{t('history.keyPersonalities')}</h2>
          </div>
          <div className="grid-3">
            {keyPersonalities.map((person, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="card" style={{ padding: 28 }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #C62828, #FFC107)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 28, marginBottom: 16,
                  }}>👤</div>
                  <h3 style={{
                    fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                    fontSize: isKn ? 18 : 19, fontWeight: 700, color: '#1A1A1A', marginBottom: 6,
                  }}>
                    {isKn ? person.nameKn : person.nameEn}
                  </h3>
                  <div style={{ fontSize: 13, color: '#C62828', fontWeight: 600, marginBottom: 12, fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif' }}>
                    {isKn ? person.roleKn : person.roleEn}
                  </div>
                  <p style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: 14, lineHeight: 1.7, color: '#666' }}>
                    {isKn ? person.descKn : person.descEn}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
