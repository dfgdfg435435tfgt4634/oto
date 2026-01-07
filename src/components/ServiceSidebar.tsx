
'use client';

import { useState, useEffect } from 'react';
import { Link } from '@/navigation';
import { FaChevronDown, FaChevronRight } from 'react-icons/fa';
import { services } from '@/data/services';
import { useTranslations } from 'next-intl';

export default function ServiceSidebar({ currentSlug }: { currentSlug: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const t = useTranslations('ServicesPage');

    // Initial check for desktop to auto-open
    useEffect(() => {
        const checkDesktop = () => {
            if (window.innerWidth >= 1024) {
                setIsOpen(true);
            }
        };

        checkDesktop(); // Run on mount

        // Optional: Listen for resize if you want dynamic behavior upon resizing
        // window.addEventListener('resize', checkDesktop);
        // return () => window.removeEventListener('resize', checkDesktop);
    }, []);

    return (
        <aside
            className="services-sidebar"
            style={{ flex: '1 1 280px' }}
        >
            <div style={{
                background: 'var(--color-white)',
                borderRadius: 'var(--radius-md)',
                boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                border: '1px solid #eee',
                overflow: 'hidden'
            }}>
                {/* Header / Toggle Button */}
                <div
                    onClick={() => setIsOpen(!isOpen)}
                    className={`service-sidebar-header ${isOpen ? 'open' : ''}`}
                    style={{
                        padding: '1.5rem',
                        background: 'var(--color-white)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    <h3 style={{ margin: 0, fontSize: '1.25rem', borderBottom: '2px solid var(--color-gold-base)', paddingBottom: '0.5rem', display: 'inline-block' }}>{t('title')}</h3>

                    {/* Chevron visible on all screens now */}
                    <FaChevronDown
                        className="sidebar-chevron"
                        style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.3s',
                            color: 'var(--color-gold-base)'
                        }}
                    />
                </div>

                {/* List Content */}
                <div className={`sidebar-menu-list ${isOpen ? 'active' : ''}`}>
                    <ul style={{ listStyle: 'none', padding: '1rem' }}>
                        {services.map(s => (
                            <li key={s.id} style={{ marginBottom: '0.5rem' }}>
                                <Link
                                    href={`/hizmetler/${s.id}`}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '0.75rem',
                                        borderRadius: '4px',
                                        color: s.id === currentSlug ? '#fff' : '#000',
                                        background: s.id === currentSlug ? 'var(--color-gold-base)' : 'transparent',
                                        fontWeight: s.id === currentSlug ? '600' : '400',
                                        transition: 'all 0.2s',
                                    }}
                                    className={s.id !== currentSlug ? "hover:bg-gray-100" : ""}
                                // onClick={() => setIsOpen(false)} // Optional: Don't close on selection for desktop usability? User didn't request auto-close. Better to leave open if navigating.
                                >
                                    {t(`items.${s.id}.title`)}
                                    {s.id === currentSlug && <FaChevronRight size={12} />}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </aside>
    );
}
