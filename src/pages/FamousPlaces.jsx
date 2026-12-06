import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext.jsx';

const famousPlaces = [
  {
    id: 1,
    nameKn: 'ಜೋಗ ಜಲಪಾತ',
    nameEn: 'Jog Falls',
    districtKn: 'ಶಿವಮೊಗ್ಗ',
    districtEn: 'Shivamogga',
    descKn: 'ಜೋಗ ಜಲಪಾತ ಭಾರತದ ಅತ್ಯಂತ ಎತ್ತರದ ಜಲಪಾತಗಳಲ್ಲಿ ಒಂದು. ೨೫೩ ಮೀ ಎತ್ತರದಿಂದ ನೀರು ಜಿಗಿಯುತ್ತದೆ. ರಾಜ, ರಾಣಿ, ರೋರೆರ್ ಮತ್ತು ರಾಕೆಟ್ ಎಂಬ ನಾಲ್ಕು ಬಾಗಗಳಿವೆ.',
    descEn: 'Jog Falls is one of the highest plunge waterfalls in India, with water falling from a height of 253 meters. The four distinct falls are called Raja, Rani, Rover, and Rocket.',
    attractionsKn: ['ರಾಜ ಜಲಪಾತ', 'ರಾಣಿ ಜಲಪಾತ', 'ವೀಕ್ಷಣಾ ಡೆಕ್', 'ಲಿಂಗನಮಕ್ಕಿ ಅಣೆಕಟ್ಟು'],
    attractionsEn: ['Raja Falls', 'Rani Falls', 'Viewing Deck', 'Linganamakki Dam'],
    bestTimeKn: 'ಮಳೆಗಾಲ ನಂತರ (ಅಕ್ಟೋಬರ್ – ಜನವರಿ)',
    bestTimeEn: 'Post-monsoon (October – January)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Jog_Falls_05092016.jpg/1280px-Jog_Falls_05092016.jpg',
    icon: '💧',
  },
  {
    id: 2,
    nameKn: 'ಕೊಡಗು (ಕೂರ್ಗ್)',
    nameEn: 'Coorg (Kodagu)',
    districtKn: 'ಕೊಡಗು',
    districtEn: 'Kodagu',
    descKn: 'ಕೊಡಗು "ಭಾರತದ ಸ್ಕಾಟ್ಲೆಂಡ್" ಎಂದು ಕರೆಯಲ್ಪಡುತ್ತದೆ. ಕಾಫಿ ತೋಟಗಳು, ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ಸೌಂದರ್ಯ ಮತ್ತು ಕೊಡವ ಸಂಸ್ಕೃತಿ ಇಲ್ಲಿಯ ವಿಶೇಷ.',
    descEn: 'Coorg, often called the "Scotland of India", is famous for its coffee plantations, misty hills, and the unique Kodava culture. It is one of India\'s most popular hill stations.',
    attractionsKn: ['ಅಬ್ಬಿ ಜಲಪಾತ', 'ರಾಜಾ ಸೀಟ್', 'ಇರ್ಪು ಜಲಪಾತ', 'ನಾಲ್ಕನಾಡ್ ಅರಮನೆ', 'ತಡಿಯಂಡಮೋಲ್'],
    attractionsEn: ['Abbey Falls', 'Raja\'s Seat', 'Iruppu Falls', 'Nalknad Palace', 'Tadiandamol Peak'],
    bestTimeKn: 'ಅಕ್ಟೋಬರ್ – ಮಾರ್ಚ್',
    bestTimeEn: 'October – March',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/1280px-Tadiandamol_Valley%2C_Western_Ghats.jpg',
    icon: '☕',
  },
  {
    id: 3,
    nameKn: 'ಗೋಕರ್ಣ',
    nameEn: 'Gokarna',
    districtKn: 'ಉತ್ತರ ಕನ್ನಡ',
    districtEn: 'Uttara Kannada',
    descKn: 'ಗೋಕರ್ಣ ಒಂದು ಪ್ರಾಚೀನ ತೀರ್ಥ ಕ್ಷೇತ್ರ ಮತ್ತು ಸೂಂದರ ಕಡಲ ತಾಣ. ಮಹಾಬಲೇಶ್ವರ ದೇವಾಲಯ ಮತ್ತು ಓಮ್ ಬೀಚ್ ಇಲ್ಲಿಯ ಪ್ರಮುಖ ಆಕರ್ಷಣೆ.',
    descEn: 'Gokarna is both a sacred pilgrimage town and a stunning beach destination. The Mahabaleshwara Temple and the famous Om Beach (shaped like the Om symbol) draw visitors year-round.',
    attractionsKn: ['ಮಹಾಬಲೇಶ್ವರ ದೇವಾಲಯ', 'ಓಮ್ ಬೀಚ್', 'ಕುಡ್ಲೆ ಬೀಚ್', 'ಹಾಫ್ ಮೂನ್ ಬೀಚ್'],
    attractionsEn: ['Mahabaleshwara Temple', 'Om Beach', 'Kudle Beach', 'Half Moon Beach'],
    bestTimeKn: 'ಅಕ್ಟೋಬರ್ – ಮಾರ್ಚ್',
    bestTimeEn: 'October – March',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Om_Beach_Gokarna_%28259788351%29.jpeg/1280px-Om_Beach_Gokarna_%28259788351%29.jpeg',
    icon: '🏖️',
  },
  {
    id: 4,
    nameKn: 'ಮುರುಡೇಶ್ವರ',
    nameEn: 'Murudeshwar',
    districtKn: 'ಉತ್ತರ ಕನ್ನಡ',
    districtEn: 'Uttara Kannada',
    descKn: 'ಮುರುಡೇಶ್ವರ ಸಮುದ್ರ ತೀರದಲ್ಲಿ ಇರುವ ಶಿವ ದೇವಾಲಯ. ವಿಶ್ವದ ಎರಡನೇ ಅತ್ಯಂತ ಎತ್ತರದ ಶಿವ ಮೂರ್ತಿ ಇಲ್ಲಿದೆ. ರಾಜಾ ಗೋಪುರ ಮತ್ತು ಸಮುದ್ರ ದೃಶ್ಯ ಅದ್ಭುತ.',
    descEn: 'Murudeshwar is a coastal temple town with the world\'s second-tallest Shiva statue (123 feet). The temple\'s gopura with a lift provides panoramic views of the Arabian Sea.',
    attractionsKn: ['ಮುರುಡೇಶ್ವರ ದೇವಾಲಯ', 'ಶಿವ ಮೂರ್ತಿ', 'ರಾಜಗೋಪುರ', 'ನೇತ್ರಾಣಿ ದ್ವೀಪ'],
    attractionsEn: ['Murudeshwar Temple', 'Shiva Statue', 'Rajagopura', 'Netrani Island'],
    bestTimeKn: 'ಅಕ್ಟೋಬರ್ – ಮಾರ್ಚ್',
    bestTimeEn: 'October – March',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Shiva_Statue_Murdeshwara_Temple.jpg',
    icon: '🕉️',
  },
  {
    id: 5,
    nameKn: 'ನಂದಿ ಬೆಟ್ಟ',
    nameEn: 'Nandi Hills',
    districtKn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ',
    districtEn: 'Chikkaballapura',
    descKn: 'ನಂದಿ ಬೆಟ್ಟ ಬೆಂಗಳೂರಿನ ಸಮೀಪದ ಜನಪ್ರಿಯ ಪ್ರವಾಸಿ ತಾಣ. ಚಾರಣ, ಸೈಕ್ಲಿಂಗ್ ಮತ್ತು ಮೋಡಗಳ ದೃಶ್ಯ ಇಲ್ಲಿಯ ವಿಶೇಷ.',
    descEn: 'Nandi Hills is a popular hill retreat near Bengaluru, famous for its sunrise views, trekking trails, and the historic Tipu Sultan\'s summer residence. At 1,478 metres above sea level.',
    attractionsKn: ['ಸೂರ್ಯೋದಯ ದೃಶ್ಯ', 'ಭೋಗನಂದೀಶ್ವರ ದೇವಾಲಯ', 'ಟಿಪ್ಪು ಸುಲ್ತಾನ ಬೇಸಿಗೆ ಮನೆ', 'ಚಾರಣ ಮಾರ್ಗ'],
    attractionsEn: ['Sunrise View', 'Bhoga Nandeeshwara Temple', 'Tipu\'s Summer Residence', 'Trekking Trails'],
    bestTimeKn: 'ಅಕ್ಟೋಬರ್ – ಫೆಬ್ರವರಿ',
    bestTimeEn: 'October – February',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Nandi_Hills.jpg',
    icon: '⛰️',
  },
  {
    id: 6,
    nameKn: 'ಚಿಕ್ಕಮಗಳೂರು',
    nameEn: 'Chikkamagaluru',
    districtKn: 'ಚಿಕ್ಕಮಗಳೂರು',
    districtEn: 'Chikkamagaluru',
    descKn: 'ಚಿಕ್ಕಮಗಳೂರು ಭಾರತದ ಕಾಫಿ ಭೂಮಿ. ಮುಳ್ಳಯ್ಯನ ಗಿರಿ, ಕಳಸ, ಭದ್ರಾ ಅಭಯಾರಣ್ಯ ಮತ್ತು ಕಾಫಿ ತೋಟಗಳು ಇಲ್ಲಿಯ ಮುಖ್ಯ ಆಕರ್ಷಣೆ.',
    descEn: 'Chikkamagaluru is the birthplace of Indian coffee. Mullayyanagiri (the highest peak in Karnataka at 1,930 m), the Bhadra Wildlife Sanctuary, and coffee estates make it a nature lover\'s paradise.',
    attractionsKn: ['ಮುಳ್ಳಯ್ಯನ ಗಿರಿ', 'ಭದ್ರಾ ಅಭಯಾರಣ್ಯ', 'ಕಳಸ', 'ಕಾಫಿ ತೋಟ', 'ಹೇಬ್ಬೆ ಜಲಪಾತ'],
    attractionsEn: ['Mullayyanagiri Peak', 'Bhadra Wildlife Sanctuary', 'Kalasa', 'Coffee Estates', 'Hebbe Falls'],
    bestTimeKn: 'ಅಕ್ಟೋಬರ್ – ಮಾರ್ಚ್',
    bestTimeEn: 'October – March',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Mullayanagiri_peak.jpg/1280px-Mullayanagiri_peak.jpg',
    icon: '🌿',
  },
  {
    id: 7,
    nameKn: 'ಡಂಡೇಲಿ',
    nameEn: 'Dandeli',
    districtKn: 'ಉತ್ತರ ಕನ್ನಡ',
    districtEn: 'Uttara Kannada',
    descKn: 'ಡಂಡೇಲಿ ಕರ್ನಾಟಕದ ಸಾಹಸ ಕ್ರೀಡಾ ಕೇಂದ್ರ. ಕಾಳಿ ನದಿಯ ಮೇಲೆ ರಾಫ್ಟಿಂಗ್, ಕಾಳಿ ಹುಲಿ ಮೀಸಲು ಅರಣ್ಯ ಮತ್ತು ಕಾಡಿನ ಸಾಹಸ ಯಾತ್ರೆ ಇಲ್ಲಿ ಸಾಧ್ಯ.',
    descEn: 'Dandeli is Karnataka\'s adventure capital, famous for white-water rafting on the Kali River, the Kali Tiger Reserve, and jungle wildlife safaris. Home to black panthers and various wildlife.',
    attractionsKn: ['ಕಾಳಿ ನದಿ ರಾಫ್ಟಿಂಗ್', 'ಕಾಳಿ ಹುಲಿ ಮೀಸಲು', 'ಅಂಶಿ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನ', 'ಸಿಂಥೇರಿ ಬಂಡೆ'],
    attractionsEn: ['Kali River Rafting', 'Kali Tiger Reserve', 'Anshi National Park', 'Syntheri Rocks'],
    bestTimeKn: 'ಅಕ್ಟೋಬರ್ – ಮೇ',
    bestTimeEn: 'October – May',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Dandeli_1.jpg',
    icon: '🏕️',
  },
  {
    id: 8,
    nameKn: 'ಕಬಿನಿ',
    nameEn: 'Kabini',
    districtKn: 'ಮೈಸೂರು',
    districtEn: 'Mysuru',
    descKn: 'ಕಬಿನಿ ಕರ್ನಾಟಕದ ಅತ್ಯಂತ ಪ್ರಸಿದ್ಧ ವನ್ಯಜೀವಿ ಸಫಾರಿ ತಾಣ. ಕಾಳಿ ಹುಲಿ ಅಭಯಾರಣ್ಯ ಮತ್ತು ಕಾಡಾನೆ ವೀಕ್ಷಣೆ ಇಲ್ಲಿ ಪ್ರಸಿದ್ಧ.',
    descEn: 'Kabini is one of India\'s premier wildlife destinations, part of the Nagarhole Tiger Reserve. Famous for elephant sightings, tiger safaris, and the black panther of Kabini.',
    attractionsKn: ['ಜೀಪ್ ಸಫಾರಿ', 'ದೋಣಿ ಸಫಾರಿ', 'ಕಾಡಾನೆ ವೀಕ್ಷಣೆ', 'ಕಾಳಿ ನದಿ ತೀರ'],
    attractionsEn: ['Jeep Safari', 'Boat Safari', 'Elephant Sighting', 'Kabini Riverside'],
    bestTimeKn: 'ಅಕ್ಟೋಬರ್ – ಮೇ',
    bestTimeEn: 'October – May',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Kabani_River.jpg/960px-Kabani_River.jpg',
    icon: '🐘',
  },
  {
    id: 9,
    nameKn: 'ಅಗುಂಬೆ',
    nameEn: 'Agumbe',
    districtKn: 'ಶಿವಮೊಗ್ಗ',
    districtEn: 'Shivamogga',
    descKn: 'ಅಗುಂಬೆ "ದಕ್ಷಿಣ ಭಾರತದ ಚೆರಾಪುಂಜಿ" ಎಂದು ಕರೆಯಲ್ಪಡುತ್ತದೆ. ಕಿಂಗ್ ಕೋಬ್ರಾ ಸಂಶೋಧನ ಕೇಂದ್ರ ಮತ್ತು ಸೂರ್ಯಾಸ್ತ ದೃಶ್ಯ ಇಲ್ಲಿ ಪ್ರಸಿದ್ಧ.',
    descEn: 'Agumbe is called the "Cherrapunji of South India" due to its heavy rainfall. It is home to the King Cobra and the Agumbe Rainforest Research Station. The sunset point is breathtaking.',
    attractionsKn: ['ಸೂರ್ಯಾಸ್ತ ಬಿಂದು', 'ಕಿಂಗ್ ಕೋಬ್ರಾ ಸಂಶೋಧನ ಕೇಂದ್ರ', 'ಜೋಗ ಜಲಪಾತ ಸಮೀಪ'],
    attractionsEn: ['Sunset Point', 'King Cobra Research Station', 'Near Jog Falls'],
    bestTimeKn: 'ಅಕ್ಟೋಬರ್ – ಜನವರಿ',
    bestTimeEn: 'October – January',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Agumbe.jpg',
    icon: '🌅',
  },
  {
    id: 10,
    nameKn: 'ಕುದ್ರೆಮುಖ',
    nameEn: 'Kudremukh',
    districtKn: 'ಚಿಕ್ಕಮಗಳೂರು',
    districtEn: 'Chikkamagaluru',
    descKn: 'ಕುದ್ರೆಮುಖ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನ ಶ್ರೇಣಿ ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ಮಡಿಲಲ್ಲಿ ಇದೆ. ಅಪರೂಪದ ಜೀವ ವೈವಿಧ್ಯ, ಶ್ವಾಸನ ಶ್ರೇಣಿ ಮತ್ತು ಚಾರಣ ಮಾರ್ಗಗಳು ಇಲ್ಲಿ ಇವೆ.',
    descEn: 'Kudremukh National Park in the Western Ghats is a UNESCO World Heritage Site and one of India\'s biodiversity hotspots. The Kudremukh peak (1,892 m) is shaped like a horse\'s face.',
    attractionsKn: ['ಕುದ್ರೆಮುಖ ಶಿಖರ', 'ಕಾಳಿ ನದಿ ಉಗಮ', 'ಭದ್ರಾ ನದಿ ಉಗಮ', 'ರೈನ್ ಫಾರೆಸ್ಟ್'],
    attractionsEn: ['Kudremukh Peak', 'Bhadra River Origin', 'Tunga River', 'Rainforest Trek'],
    bestTimeKn: 'ಅಕ್ಟೋಬರ್ – ಮಾರ್ಚ್',
    bestTimeEn: 'October – March',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Kudremukh.jpg/1280px-Kudremukh.jpg',
    icon: '🏔️',
  },
  {
    id: 11,
    nameKn: 'ಸಕಲೇಶಪುರ',
    nameEn: 'Sakleshpur',
    districtKn: 'ಹಾಸನ',
    districtEn: 'Hassan',
    descKn: 'ಸಕಲೇಶಪುರ ಚಹಾ ಮತ್ತು ಕಾಫಿ ತೋಟಗಳ ನಾಡು. ಬಿಸಲೆ ಘಾಟ್ ಮತ್ತು ಮಂಜರಾಬಾದ್ ಕೋಟೆ ಇಲ್ಲಿಯ ವಿಶೇಷ.',
    descEn: 'Sakleshpur is a picturesque hill station known for its tea and coffee estates in Hassan district. Manjarabad Fort and Bisle Ghat viewpoint offer stunning Western Ghats views.',
    attractionsKn: ['ಮಂಜರಾಬಾದ್ ಕೋಟೆ', 'ಬಿಸಲೆ ಘಾಟ್', 'ಚಹಾ ತೋಟ', 'ಅಗ್ನಿ ಗುಂಡಿ ಜಲಪಾತ'],
    attractionsEn: ['Manjarabad Fort', 'Bisle Ghat', 'Tea Estates', 'Agni Gundi Falls'],
    bestTimeKn: 'ಸೆಪ್ಟೆಂಬರ್ – ಮಾರ್ಚ್',
    bestTimeEn: 'September – March',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/960px-Tadiandamol_Valley%2C_Western_Ghats.jpg',
    icon: '🍃',
  },
  {
    id: 12,
    nameKn: 'ಹಂಪಿ',
    nameEn: 'Hampi',
    districtKn: 'ವಿಜಯನಗರ',
    districtEn: 'Vijayanagara',
    descKn: 'ಹಂಪಿ UNESCO ವಿಶ್ವ ಪರಂಪರೆ ತಾಣ. ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯದ ರಾಜಧಾನಿ ಅವಶೇಷಗಳು ತುಂಗಭದ್ರಾ ನದಿ ದಡದಲ್ಲಿ ಹರಡಿವೆ.',
    descEn: 'Hampi, a UNESCO World Heritage Site, contains the ruins of the Vijayanagara Empire spread over 4,187 hectares along the Tungabhadra River. The Stone Chariot and Virupaksha Temple are iconic.',
    attractionsKn: ['ವಿರೂಪಾಕ್ಷ ದೇವಾಲಯ', 'ವಿಠ್ಠಲ ದೇವಾಲಯ', 'ಶಿಲಾ ರಥ', 'ಲೋಟಸ್ ಮಹಲ್', 'ಆನೆ ಲಾಯ'],
    attractionsEn: ['Virupaksha Temple', 'Vittala Temple', 'Stone Chariot', 'Lotus Mahal', 'Elephant Stables'],
    bestTimeKn: 'ಅಕ್ಟೋಬರ್ – ಫೆಬ್ರವರಿ',
    bestTimeEn: 'October – February',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg/1280px-Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg',
    icon: '🏛️',
  },
];

export default function FamousPlaces() {
  const { lang, t, tObj } = useLang();
  const isKn = lang === 'kn';

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="section-badge" style={{ marginBottom: 16, display: 'inline-flex', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: '#FFE082' }}>
          🗺️ {t('places.title')}
        </div>
        <h1>{t('places.title')}</h1>
        <p>{t('places.subtitle')}</p>
      </div>

      {/* Places */}
      <section className="page-section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 28 }}>
            {famousPlaces.map((place, i) => (
              <motion.div
                key={place.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
              >
                <div className="card" style={{ height: '100%' }}>
                  {/* Image */}
                  <div style={{ position: 'relative', overflow: 'hidden', height: 220 }}>
                    <img
                      src={place.image}
                      alt={isKn ? place.nameKn : place.nameEn}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                      loading="lazy"
                      onError={e => { e.currentTarget.style.opacity = '0.3'; }}
                    />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }} />
                    <div style={{ position: 'absolute', top: 14, left: 14, fontSize: 28 }}>{place.icon}</div>
                  </div>
                  <div style={{ padding: '20px 22px 26px' }}>
                    <h3 style={{
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Playfair Display, serif',
                      fontSize: isKn ? 19 : 20, fontWeight: 700, color: '#1A1A1A', marginBottom: 6,
                    }}>
                      {isKn ? place.nameKn : place.nameEn}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12, color: '#C62828', fontSize: 12, fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>
                      📍 {isKn ? place.districtKn : place.districtEn}
                    </div>
                    <p style={{
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                      fontSize: isKn ? 15 : 15, color: '#555', lineHeight: 1.7, marginBottom: 16,
                    }}>
                      {isKn ? place.descKn : place.descEn}
                    </p>
                    {/* Attractions */}
                    <div style={{ marginBottom: 14 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#C62828', marginBottom: 8, fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        {t('places.attractions')}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {(isKn ? place.attractionsKn : place.attractionsEn).map((attr, ai) => (
                          <span key={ai} className="tag" style={{ fontSize: 11 }}>{attr}</span>
                        ))}
                      </div>
                    </div>
                    {/* Best Time */}
                    <div style={{
                      background: '#FFF8E7', borderRadius: 8, padding: '10px 14px',
                      border: '1px solid #FFE082',
                      fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
                      fontSize: 13, color: '#666', display: 'flex', gap: 8,
                    }}>
                      <span>📅</span>
                      <div>
                        <span style={{ fontWeight: 600, color: '#F57F17' }}>{t('places.bestTime')}: </span>
                        {isKn ? place.bestTimeKn : place.bestTimeEn}
                      </div>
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
