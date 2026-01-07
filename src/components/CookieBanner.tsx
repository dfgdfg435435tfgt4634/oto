'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            // Defer state update to avoid synchronous update warning
            const timer = setTimeout(() => {
                setIsVisible(true);
            }, 0);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'true');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div style={{
            position: 'fixed',
            bottom: '20px',
            left: '20px',
            right: '20px',
            maxWidth: '500px',
            background: 'white',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            padding: '1.5rem',
            borderRadius: '8px',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            border: '1px solid #eee'
        }}>
            <h4 style={{ margin: 0 }}>Çerez Kullanımı</h4>
            <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: '1.5', margin: 0 }}>
                Sizlere daha iyi hizmet sunabilmek için sitemizde çerezler kullanılmaktadır.
                Detaylı bilgi için <Link href="/tr/gizlilik-politikasi" style={{ color: 'var(--color-gold-base)', textDecoration: 'underline' }}>Gizlilik Politikası</Link>'nı inceleyebilirsiniz.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                <button
                    onClick={handleAccept}
                    style={{
                        padding: '0.5rem 1.5rem',
                        background: 'var(--color-dark)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    Kabul Et
                </button>
            </div>
        </div>
    );
}
