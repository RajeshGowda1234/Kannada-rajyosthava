import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useLang } from '../context/LanguageContext.jsx';

// ── Gallery Data — All images: verified Wikimedia Commons originals ─────────
const galleryItems = [
  // Monuments
  {
    id: 1,
    category: 'monuments',
    title: { kn: 'ಹಂಪಿ – ವಿಠ್ಠಲ ದೇವಾಲಯ', en: 'Hampi – Vittala Temple' },
    caption: { kn: 'ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯದ ಅದ್ಭುತ ವಾಸ್ತುಶಿಲ್ಪ', en: 'Magnificent architecture of the Vijayanagara Empire' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Iconic_Stone_Chariot_%40_Vittala_Temple%2C_Hampi%2C_Karnataka.jpg/960px-Iconic_Stone_Chariot_%40_Vittala_Temple%2C_Hampi%2C_Karnataka.jpg',
    location: { kn: 'ಹಂಪಿ, ವಿಜಯನಗರ', en: 'Hampi, Vijayanagara' },
  },
  {
    id: 2,
    category: 'monuments',
    title: { kn: 'ಗೋಲ್ ಗುಂಬಝ್', en: 'Gol Gumbaz' },
    caption: { kn: 'ಆದಿಲ್ ಶಾಹಿ ಕಾಲದ ಬೃಹತ್ ಗುಮ್ಮಟ', en: "World's second largest dome from the Adil Shahi era" },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Gol_Gumbaz_-4%2C_Bijapur%2C_Karnataka.jpg/960px-Gol_Gumbaz_-4%2C_Bijapur%2C_Karnataka.jpg',
    location: { kn: 'ಬಿಜಾಪುರ (ವಿಜಯಪುರ)', en: 'Bijapur (Vijayapura)' },
  },
  {
    id: 3,
    category: 'monuments',
    title: { kn: 'ಮೈಸೂರು ಅರಮನೆ', en: 'Mysore Palace' },
    caption: { kn: 'ವಾಡಿಯಾರ್ ರಾಜ ಮನೆತನದ ಭವ್ಯ ಅರಮನೆ', en: 'Grand palace of the Wadiyar royal dynasty' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Illuminated_Mysore_palace_at_night.JPG/960px-Illuminated_Mysore_palace_at_night.JPG',
    location: { kn: 'ಮೈಸೂರು', en: 'Mysore' },
  },
  {
    id: 4,
    category: 'monuments',
    title: { kn: 'ಬೇಲೂರು ಚೆನ್ನಕೇಶವ ದೇವಾಲಯ', en: 'Belur Chennakeshava Temple' },
    caption: { kn: 'ಹೊಯ್ಸಳ ವಾಸ್ತುಶಿಲ್ಪ ಕಲೆಯ ಮೇರುಕೃತಿ', en: 'Masterpiece of Hoysala architecture' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/The_Courtyard_of_Chennakesava_Temple_-_Belur.jpg/960px-The_Courtyard_of_Chennakesava_Temple_-_Belur.jpg',
    location: { kn: 'ಬೇಲೂರು, ಹಾಸನ', en: 'Belur, Hassan' },
  },
  {
    id: 5,
    category: 'monuments',
    title: { kn: 'ಬಾದಾಮಿ ಗುಹಾ ದೇವಾಲಯ', en: 'Badami Cave Temples' },
    caption: { kn: '6ನೇ ಶತಮಾನದ ಚಾಲುಕ್ಯ ರಾಕ್ ಕಟ್ ವಾಸ್ತುಶಿಲ್ಪ', en: '6th century Chalukya rock-cut architectural marvel' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Cave_Temple_3%2C_Badami.JPG/960px-Cave_Temple_3%2C_Badami.JPG',
    location: { kn: 'ಬಾದಾಮಿ, ಬಾಗಲಕೋಟೆ', en: 'Badami, Bagalkote' },
  },
  // Temples
  {
    id: 6,
    category: 'temples',
    title: { kn: 'ಹಳೇಬೀಡು ಹೊಯ್ಸಳೇಶ್ವರ ದೇವಾಲಯ', en: 'Halebidu Hoysaleshwara Temple' },
    caption: { kn: 'ಹೊಯ್ಸಳ ಶಿಲ್ಪ ಕಲೆಯ ಅಮರ ಕೃತಿ', en: 'Immortal work of Hoysala sculpture art' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Hoysaleshwara_temple_in_Monsoon.JPG/960px-Hoysaleshwara_temple_in_Monsoon.JPG',
    location: { kn: 'ಹಳೇಬೀಡು, ಹಾಸನ', en: 'Halebidu, Hassan' },
  },
  {
    id: 7,
    category: 'temples',
    title: { kn: 'ಶ್ರವಣಬೆಳಗೊಳ ಗೊಮ್ಮಟೇಶ್ವರ', en: 'Shravanabelagola Gommateshwara' },
    caption: { kn: 'ಏಕ ಶಿಲಾ 57 ಅಡಿ ಎತ್ತರದ ಬಾಹುಬಲಿ ವಿಗ್ರಹ', en: "World's tallest monolithic 57-foot Bahubali statue" },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Shravanabelagola_-_Gommateshwara_Statue_1.jpg/960px-Shravanabelagola_-_Gommateshwara_Statue_1.jpg',
    location: { kn: 'ಶ್ರವಣಬೆಳಗೊಳ, ಹಾಸನ', en: 'Shravanabelagola, Hassan' },
  },
  {
    id: 8,
    category: 'temples',
    title: { kn: 'ಉಡುಪಿ ಶ್ರೀ ಕೃಷ್ಣ ಮಠ', en: 'Udupi Sri Krishna Matha' },
    caption: { kn: '13ನೇ ಶತಮಾನದ ಮಧ್ವಾಚಾರ್ಯ ಸ್ಥಾಪಿತ ಕೃಷ್ಣ ಮಠ', en: '13th century Krishna Matha founded by Madhvacharya' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Udupi_Sri_Krishna_Matha_Temple.jpg/960px-Udupi_Sri_Krishna_Matha_Temple.jpg',
    location: { kn: 'ಉಡುಪಿ', en: 'Udupi' },
  },
  {
    id: 9,
    category: 'temples',
    title: { kn: 'ಸೋಮನಾಥಪುರ ಕೇಶವ ದೇವಾಲಯ', en: 'Somnathapura Keshava Temple' },
    caption: { kn: '1268ರ ಹೊಯ್ಸಳ ತ್ರಿಕೂಟ ದೇವಾಲಯ – UNESCO ಪರಂಪರೆ', en: '1268 Hoysala trikuta temple – UNESCO Heritage' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Front_View_of_Chennakesava_Temple%2C_Somanathapura.jpg/960px-Front_View_of_Chennakesava_Temple%2C_Somanathapura.jpg',
    location: { kn: 'ಸೋಮನಾಥಪುರ, ಮೈಸೂರು', en: 'Somnathapura, Mysuru' },
  },
  // Nature
  {
    id: 10,
    category: 'nature',
    title: { kn: 'ಜೋಗ ಜಲಪಾತ', en: 'Jog Falls' },
    caption: { kn: '253 ಮೀ ಎತ್ತರದಿಂದ ಧುಮ್ಮಿಕ್ಕುವ ಜಲಪಾತ', en: "India's second highest plunge waterfall at 253 m" },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Jog_Falls_05092016.jpg/960px-Jog_Falls_05092016.jpg',
    location: { kn: 'ಶಿವಮೊಗ್ಗ', en: 'Shivamogga' },
  },
  {
    id: 11,
    category: 'nature',
    title: { kn: 'ಕೊಡಗು – ಪಶ್ಚಿಮ ಘಟ್ಟ', en: 'Coorg – Western Ghats' },
    caption: { kn: 'ಭಾರತದ ಸ್ಕಾಟ್‌ಲ್ಯಾಂಡ್ – ಕಾಫಿ ತೋಟ ಮತ್ತು ಮಿಸ್ಟಿ ಬೆಟ್ಟ', en: 'Scotland of India – coffee estates and misty hills' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/960px-Tadiandamol_Valley%2C_Western_Ghats.jpg',
    location: { kn: 'ಕೊಡಗು (ಕೂರ್ಗ)', en: 'Kodagu (Coorg)' },
  },
  {
    id: 12,
    category: 'nature',
    title: { kn: 'ಮುರುಡೇಶ್ವರ ಶಿವ ಮೂರ್ತಿ', en: 'Murudeshwar Shiva Statue' },
    caption: { kn: 'ಸಮುದ್ರ ತೀರದಲ್ಲಿ ವಿಶ್ವದ 2ನೇ ಅತಿ ಎತ್ತರದ ಶಿವ ಮೂರ್ತಿ', en: "World's second tallest Shiva statue on the Arabian Sea coast" },
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Shiva_Statue_Murdeshwara_Temple.jpg',
    location: { kn: 'ಮುರುಡೇಶ್ವರ, ಉತ್ತರ ಕನ್ನಡ', en: 'Murudeshwar, Uttara Kannada' },
  },
  {
    id: 13,
    category: 'nature',
    title: { kn: 'ನಂದಿ ಬೆಟ್ಟ', en: 'Nandi Hills' },
    caption: { kn: 'ಬೆಂಗಳೂರಿನ ಹತ್ತಿರ 1478 ಮೀ ಐತಿಹಾಸಿಕ ಬೆಟ್ಟ', en: 'Historic 1478 m hill near Bengaluru, famous sunrise viewpoint' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Sun_rising_over_a_blanket_of_clouds%2C_Nandi_Hills%2C_Karnataka_%28edit%29.jpg/960px-Sun_rising_over_a_blanket_of_clouds%2C_Nandi_Hills%2C_Karnataka_%28edit%29.jpg',
    location: { kn: 'ನಂದಿ ಬೆಟ್ಟ, ಚಿಕ್ಕಬಳ್ಳಾಪುರ', en: 'Nandi Hills, Chikkaballapura' },
  },
  // Festivals
  {
    id: 14,
    category: 'festivals',
    title: { kn: 'ಮೈಸೂರು ದಸರಾ ಜಂಬೂ ಸವಾರಿ', en: 'Mysuru Dasara Jamboo Savari' },
    caption: { kn: 'ಭವ್ಯ ರಾಜ ಆನೆ ಮೆರವಣಿಗೆ – ಕರ್ನಾಟಕ ಹೆಮ್ಮೆ', en: 'Grand elephant procession – pride of Karnataka' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Mysore_Dasara_procession.jpg/960px-Mysore_Dasara_procession.jpg',
    location: { kn: 'ಮೈಸೂರು', en: 'Mysuru' },
  },
  {
    id: 15,
    category: 'festivals',
    title: { kn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಧ್ವಜ', en: 'Karnataka State Flag' },
    caption: { kn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಕೆಂಪು-ಹಳದಿ ಧ್ವಜ', en: 'The red and yellow flag of Karnataka' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Flag_of_the_Kannada_people.svg/960px-Flag_of_the_Kannada_people.svg.png',
    location: { kn: 'ಕರ್ನಾಟಕ', en: 'Karnataka' },
  },
  {
    id: 16,
    category: 'festivals',
    title: { kn: 'ಯುಗಾದಿ ಪಚ್ಚಡಿ', en: 'Ugadi Pachadi' },
    caption: { kn: 'ಕನ್ನಡಿಗರ ಹೊಸ ವರ್ಷ ನೈವೇದ್ಯ', en: 'Sacred Kannada New Year offering' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/A_Happy_Ugadi_puja_tray_Telugu_Hindu_New_Year_Vaisakhi.jpg/960px-A_Happy_Ugadi_puja_tray_Telugu_Hindu_New_Year_Vaisakhi.jpg',
    location: { kn: 'ಕರ್ನಾಟಕ', en: 'Karnataka' },
  },
  // Folk Dances
  {
    id: 17,
    category: 'dances',
    title: { kn: 'ಯಕ್ಷಗಾನ', en: 'Yakshagana' },
    caption: { kn: 'ಕರ್ನಾಟಕ ಕರಾವಳಿಯ ಪ್ರಾಚೀನ ನೃತ್ಯ ನಾಟಕ', en: 'Ancient dance drama of coastal Karnataka' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Yakshagana_prepping.jpg/960px-Yakshagana_prepping.jpg',
    location: { kn: 'ಕರಾವಳಿ ಕರ್ನಾಟಕ', en: 'Coastal Karnataka' },
  },
  {
    id: 18,
    category: 'dances',
    title: { kn: 'ಡೊಳ್ಳು ಕುಣಿತ', en: 'Dollu Kunitha' },
    caption: { kn: 'ವೀರ ಯೋಧರ ವಾದ್ಯ ನೃತ್ಯ', en: 'Warrior drum dance of Karnataka' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Dollu-kunitha.jpg/960px-Dollu-kunitha.jpg',
    location: { kn: 'ದಕ್ಷಿಣ ಕರ್ನಾಟಕ', en: 'South Karnataka' },
  },
  // Food
  {
    id: 19,
    category: 'food',
    title: { kn: 'ಬಿಸಿ ಬೇಳೆ ಭಾತ್', en: 'Bisi Bele Bath' },
    caption: { kn: 'ಕರ್ನಾಟಕದ ಸ್ವಾದಿಷ್ಟ ಸಾಂಪ್ರದಾಯಿಕ ಖಾದ್ಯ', en: "Karnataka's signature traditional dish" },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Bisi_Bele_Bath_%28Bisibelebath%29.JPG/960px-Bisi_Bele_Bath_%28Bisibelebath%29.JPG',
    location: { kn: 'ಕರ್ನಾಟಕ', en: 'Karnataka' },
  },
  {
    id: 20,
    category: 'food',
    title: { kn: 'ಮೈಸೂರು ಪಾಕ', en: 'Mysore Pak' },
    caption: { kn: 'ಮೈಸೂರಿನ ಪ್ರಸಿದ್ಧ ಸಿಹಿ ತಿನಿಸು', en: 'Famous sweet delicacy from Mysuru' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Mysore_pak.jpg/960px-Mysore_pak.jpg',
    location: { kn: 'ಮೈಸೂರು', en: 'Mysuru' },
  },
  {
    id: 21,
    category: 'food',
    title: { kn: 'ರಾಗಿ ಮುದ್ದೆ', en: 'Ragi Mudde' },
    caption: { kn: 'ಕರ್ನಾಟಕದ ಸಾಂಪ್ರದಾಯಿಕ ಊಟ', en: 'Traditional Karnataka staple meal' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/RAGI_MUDDE.JPG/960px-RAGI_MUDDE.JPG',
    location: { kn: 'ಕರ್ನಾಟಕ ಎಲ್ಲಡೆ', en: 'Across Karnataka' },
  },
  // Rajyotsava
  {
    id: 22,
    category: 'rajyotsava',
    title: { kn: 'ಮೈಸೂರು ಅರಮನೆ ದಸರಾ ಬೆಳಕು', en: 'Mysore Palace Dasara Illumination' },
    caption: { kn: '100000 ದೀಪಗಳ ಭವ್ಯ ಅಲಂಕಾರ', en: 'Grand illumination with 100000 light bulbs' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Illuminated_Mysore_palace_at_night.JPG/960px-Illuminated_Mysore_palace_at_night.JPG',
    location: { kn: 'ಮೈಸೂರು', en: 'Mysuru' },
  },
  {
    id: 23,
    category: 'rajyotsava',
    title: { kn: 'ವಿಧಾನ ಸೌಧ', en: 'Vidhana Soudha' },
    caption: { kn: 'ರಾಜ್ಯೋತ್ಸವ ಬೆಳಕಿನಲ್ಲಿ ಕರ್ನಾಟಕದ ಶಾಸನ ಸಭೆ', en: 'The state legislature lit for Rajyotsava' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Lighting_of_Vidhana_Soudha.jpg/960px-Lighting_of_Vidhana_Soudha.jpg',
    location: { kn: 'ಬೆಂಗಳೂರು', en: 'Bengaluru' },
  },
  {
    id: 24,
    category: 'dances',
    title: { kn: 'ವೀರಗಾಸೆ', en: 'Veeragase' },
    caption: { kn: 'ದಸರಾ ವೇಳೆ ನಡೆಯುವ ವೀರಶೈವ ಜಾನಪದ ನೃತ್ಯ', en: 'Veerashaiva folk dance performed during Dasara' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Viragase_02.jpg',
    location: { kn: 'ಮಧ್ಯ ಕರ್ನಾಟಕ', en: 'Central Karnataka' },
  },
  {
    id: 25,
    category: 'dances',
    title: { kn: 'ಭೂತ ಕೋಲ', en: 'Bhoota Kola' },
    caption: { kn: 'ತುಳುನಾಡಿನ ದೈವ ಆರಾಧನೆಯ ಜಾನಪದ', en: 'Spirit ritual of Tulu Nadu' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/BhutaKolaPandal.jpg/960px-BhutaKolaPandal.jpg',
    location: { kn: 'ಕರಾವಳಿ ಕರ್ನಾಟಕ', en: 'Coastal Karnataka' },
  },
  {
    id: 26,
    category: 'festivals',
    title: { kn: 'ಮೈಸೂರು ಅರಮನೆ ದಸರಾ', en: 'Mysuru Palace at Dasara' },
    caption: { kn: 'ದಸರಾ ರಾತ್ರಿ ಅರಮನೆಯ ಬೆಳಕಿನ ಅಲಂಕಾರ', en: 'Palace lit for the Dasara festival' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Mysore_Palace_Dussera_%2829633564994%29.jpg/960px-Mysore_Palace_Dussera_%2829633564994%29.jpg',
    location: { kn: 'ಮೈಸೂರು', en: 'Mysuru' },
  },
  {
    id: 27,
    category: 'rajyotsava',
    title: { kn: 'ಕನ್ನಡ ಧ್ವಜ', en: 'Kannada Flag' },
    caption: { kn: 'ರಾಜ್ಯೋತ್ಸವದ ಕೆಂಪು-ಹಳದಿ ಧ್ವಜ', en: 'Red and yellow flag flown on Rajyotsava' },
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Flag_of_the_Kannada_people.svg/960px-Flag_of_the_Kannada_people.svg.png',
    location: { kn: 'ಕರ್ನಾಟಕ', en: 'Karnataka' },
  },
];

const categories = [
  { id: 'all', label: { kn: 'ಎಲ್ಲಾ', en: 'All' }, icon: '🌟' },
  { id: 'monuments', label: { kn: 'ಸ್ಮಾರಕಗಳು', en: 'Monuments' }, icon: '🏛️' },
  { id: 'temples', label: { kn: 'ದೇವಾಲಯಗಳು', en: 'Temples' }, icon: '🛕' },
  { id: 'nature', label: { kn: 'ಪ್ರಕೃತಿ', en: 'Nature' }, icon: '🌿' },
  { id: 'festivals', label: { kn: 'ಹಬ್ಬಗಳು', en: 'Festivals' }, icon: '🎊' },
  { id: 'dances', label: { kn: 'ನೃತ್ಯ', en: 'Folk Dances' }, icon: '💃' },
  { id: 'food', label: { kn: 'ಆಹಾರ', en: 'Food' }, icon: '🍛' },
  { id: 'rajyotsava', label: { kn: 'ರಾಜ್ಯೋತ್ಸವ', en: 'Rajyotsava' }, icon: '🎉' },
];

// ── Component ─────────────────────────────────────────────────────────────────
export default function Gallery() {
  const { lang, t, tObj } = useLang();
  const isKn = lang === 'kn';

  const [activeCategory, setActiveCategory] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const [loaded, setLoaded] = useState({});

  const filtered = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(g => g.category === activeCategory);

  const catCount = (id) => id === 'all'
    ? galleryItems.length
    : galleryItems.filter(g => g.category === id).length;

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handler = (e) => {
      if (lightbox === null) return;
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox(prev => (prev + 1) % filtered.length);
      if (e.key === 'ArrowLeft') setLightbox(prev => (prev - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, filtered.length]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightbox]);

  return (
    <>
      {/* ── Hero ── */}
      <div className="page-hero">
        <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: '#FFE082' }}>
          📸 {t('gallery.title')}
        </div>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif' }}
        >
          {t('gallery.title')}
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          {t('gallery.subtitle')}
        </motion.p>
      </div>

      {/* ── Category Filters ── */}
      <div style={{ background: '#fff', padding: '24px 0', borderBottom: '1px solid #E8E0D0', position: 'sticky', top: 72, zIndex: 100 }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`filter-chip ${activeCategory === cat.id ? 'active' : ''}`}
                style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', display: 'flex', alignItems: 'center', gap: 6 }}
              >
                {cat.icon} {tObj(cat.label)}
                <span style={{
                  background: activeCategory === cat.id ? 'rgba(255,255,255,0.3)' : '#f0f0f0',
                  borderRadius: 100, padding: '1px 7px', fontSize: 11, fontFamily: 'Inter, sans-serif',
                }}>
                  {catCount(cat.id)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Gallery Grid ── */}
      <section className="page-section" style={{ background: '#FFF8E7' }}>
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}
            >
              {filtered.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (idx % 6) * 0.07 }}
                  onClick={() => setLightbox(idx)}
                  whileHover={{ y: -6 }}
                  style={{ cursor: 'pointer', borderRadius: 16, overflow: 'hidden', background: '#1A1A1A', boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }}
                >
                  {/* Image */}
                  <div style={{ aspectRatio: '4/3', overflow: 'hidden', position: 'relative', background: '#f0ece4' }}>
                    {!loaded[item.id] && (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, color: '#C62828', opacity: 0.4 }}>
                        📸
                      </div>
                    )}
                    <img
                      src={item.image}
                      alt={tObj(item.title)}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: loaded[item.id] ? 'block' : 'none', transition: 'transform 0.4s ease' }}
                      onLoad={() => setLoaded(prev => ({ ...prev, [item.id]: true }))}
                      onError={e => { e.currentTarget.style.display = 'none'; }}
                    />
                    {/* Zoom icon */}
                    <div style={{
                      position: 'absolute', top: 10, right: 10,
                      width: 32, height: 32, borderRadius: '50%',
                      background: 'rgba(255,255,255,0.9)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C62828',
                    }}>
                      <ZoomIn size={15} />
                    </div>
                  </div>

                  {/* Caption */}
                  <div style={{ padding: '14px 16px', background: '#fff' }}>
                    <div style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', fontSize: 14, fontWeight: 700, color: '#1A1A1A', marginBottom: 4 }}>
                      {tObj(item.title)}
                    </div>
                    <div style={{ fontSize: 11, color: '#C62828', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>
                      📍 {tObj(item.location)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <img
                className="lightbox-img"
                src={filtered[lightbox].image}
                alt={tObj(filtered[lightbox].title)}
                onError={e => { e.currentTarget.style.opacity = '0.3'; }}
              />
              <div style={{ background: 'rgba(0,0,0,0.85)', color: '#fff', padding: '16px 24px', borderRadius: '0 0 8px 8px', textAlign: 'center', maxWidth: '90vw' }}>
                <div style={{ fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif', fontSize: 18, fontWeight: 700, marginBottom: 6 }}>
                  {tObj(filtered[lightbox].title)}
                </div>
                <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif', marginBottom: 4 }}>
                  {tObj(filtered[lightbox].caption)}
                </div>
                <div style={{ fontSize: 12, color: '#FFC107', fontFamily: 'Inter, sans-serif' }}>
                  📍 {tObj(filtered[lightbox].location)}
                </div>
              </div>

              {filtered.length > 1 && (
                <>
                  <button onClick={e => { e.stopPropagation(); setLightbox(prev => (prev - 1 + filtered.length) % filtered.length); }}
                    style={{ position: 'fixed', left: 16, top: '50%', transform: 'translateY(-50%)', width: 48, height: 48, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <ChevronLeft size={24} />
                  </button>
                  <button onClick={e => { e.stopPropagation(); setLightbox(prev => (prev + 1) % filtered.length); }}
                    style={{ position: 'fixed', right: 16, top: '50%', transform: 'translateY(-50%)', width: 48, height: 48, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <ChevronRight size={24} />
                  </button>
                </>
              )}

              <div style={{ position: 'fixed', top: 16, left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '6px 16px', borderRadius: 100, fontSize: 13, fontFamily: 'Inter, sans-serif' }}>
                {lightbox + 1} / {filtered.length}
              </div>

              <button onClick={() => setLightbox(null)}
                style={{ position: 'fixed', top: 16, right: 16, width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
