import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext.jsx';

export default function NotFound() {
  const { lang } = useLang();
  const isKn = lang === 'kn';

  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #FFF8E7 0%, #fff 100%)',
      padding: '40px 24px',
      textAlign: 'center',
    }}>
      <div>
        <div style={{
          fontSize: 'clamp(80px, 20vw, 160px)',
          fontFamily: 'Playfair Display, serif',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #C62828, #FFC107)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: 1,
          marginBottom: 8,
        }}>
          404
        </div>

        <div style={{
          fontSize: 32,
          fontFamily: 'Noto Sans Kannada, sans-serif',
          color: '#C62828',
          marginBottom: 16,
        }}>
          ಕ್ಷಮಿಸಿ, ಈ ಪುಟ ಕಾಣೆಯಾಗಿದೆ
        </div>

        <div style={{
          fontSize: 18,
          fontFamily: 'Inter, sans-serif',
          color: '#777',
          marginBottom: 12,
        }}>
          Page Not Found
        </div>

        <p style={{
          fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
          fontSize: isKn ? 16 : 15,
          color: '#555',
          maxWidth: 480,
          margin: '0 auto 40px',
          lineHeight: 1.7,
        }}>
          {isKn
            ? 'ನೀವು ಹುಡುಕುತ್ತಿರುವ ಪುಟ ಲಭ್ಯವಿಲ್ಲ. ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ ಕರ್ನಾಟಕದ ಸಂಸ್ಕೃತಿ ಅನ್ವೇಷಿಸಿ.'
            : 'The page you are looking for does not exist. Return to the homepage and explore the rich heritage of Karnataka.'}
        </p>

        <div style={{ fontSize: 28, marginBottom: 32, letterSpacing: 8 }}>
          🌸 🏛️ 🌿 🎭 🌸
        </div>

        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 32px',
            background: '#C62828',
            color: '#fff',
            borderRadius: 10,
            fontFamily: isKn ? 'Noto Sans Kannada, sans-serif' : 'Inter, sans-serif',
            fontSize: 16,
            fontWeight: 600,
            textDecoration: 'none',
            boxShadow: '0 4px 16px rgba(198,40,40,0.3)',
            transition: 'all 0.2s',
          }}
        >
          🏠 {isKn ? 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ' : 'Return to Homepage'}
        </Link>

        <div style={{
          marginTop: 48,
          fontFamily: 'Noto Sans Kannada, sans-serif',
          fontSize: 18,
          color: '#C62828',
          fontWeight: 600,
        }}>
          ಜೈ ಕರ್ನಾಟಕ ಮಾತೆ! ❤️💛
        </div>
      </div>
    </div>
  );
}
