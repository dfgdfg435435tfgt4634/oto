'use client';

import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton = () => {
    return (
        <a
            href="https://wa.me/905555555555?text=Merhaba,%20araç%20onarımı%20hakkında%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp ile iletişime geç"
            style={{
                position: 'fixed',
                bottom: '2rem',
                right: '2rem',
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                // 3D Gold Gradient Background
                background: 'linear-gradient(135deg, #F1D89A 0%, #D6B36D 50%, #9E7C3C 100%)',
                color: '#262626',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                // 3D Shadow Effect
                boxShadow: `
                    0 10px 20px rgba(0,0,0,0.3),
                    inset 0 4px 6px rgba(255,255,255,0.4),
                    inset 0 -4px 6px rgba(0,0,0,0.2)
                `,
                border: '2px solid rgba(255,255,255,0.3)',
                zIndex: 9999,
                transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1) translateY(-5px)';
                e.currentTarget.style.boxShadow = `
                    0 15px 30px rgba(214, 179, 109, 0.4),
                    inset 0 4px 6px rgba(255,255,255,0.4),
                    inset 0 -4px 6px rgba(0,0,0,0.2)
                `;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
                e.currentTarget.style.boxShadow = `
                    0 10px 20px rgba(0,0,0,0.3),
                    inset 0 4px 6px rgba(255,255,255,0.4),
                    inset 0 -4px 6px rgba(0,0,0,0.2)
                `;
            }}
        >
            <FaWhatsapp style={{ filter: 'drop-shadow(0 2px 2px rgba(255,255,255,0.3))' }} />
        </a>
    );
};

export default WhatsAppButton;
