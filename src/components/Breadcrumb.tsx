'use client';

import { Link, usePathname } from '@/navigation';
import { useTranslations } from 'next-intl';
import { FaChevronRight, FaHome } from 'react-icons/fa';

const pathNames: Record<string, string> = {
    'hizmetler': 'Hizmetler',
    'galeri': 'Galeri',
    'hakkimizda': 'Hakkımızda',
    'iletisim': 'İletişim'
};

const Breadcrumb = () => {
    const pathname = usePathname();
    const t = useTranslations('Navigation');
    const isHome = pathname === '/';

    const segments = pathname.split('/').filter(Boolean);

    return (
        <nav aria-label="Breadcrumb" style={{
            background: 'var(--color-light)',
            padding: '1rem 0',
            borderBottom: '1px solid #eee',
            marginTop: 'var(--header-height)',
            display: isHome ? 'none' : 'block'
        }}>
            <div className="container">
                <ol style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    listStyle: 'none',
                    fontSize: '0.9rem',
                    flexWrap: 'wrap'
                }}>
                    <li>
                        <Link href="/" style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            color: 'var(--color-gold-shadow)'
                        }}>
                            <FaHome /> {t('home')}
                        </Link>
                    </li>
                    {segments.map((segment, index) => {
                        const href = '/' + segments.slice(0, index + 1).join('/');
                        const isLast = index === segments.length - 1;
                        const label = pathNames[segment] || segment;

                        return (
                            <li key={segment} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FaChevronRight style={{ fontSize: '0.7rem', color: '#999' }} />
                                {isLast ? (
                                    <span style={{ color: '#D1D5DB' }}>{label}</span>
                                ) : (
                                    <Link href={href} style={{ color: 'var(--color-gold-shadow)' }}>
                                        {label}
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </div>
        </nav>
    );
};

export default Breadcrumb;
