'use client';

import Link from 'next/link';

interface ServiceCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    href: string;
}

const ServiceCard = ({ title, description, icon, href }: ServiceCardProps) => {
    return (
        <Link href={href} className="service-card" style={{ display: 'block', textDecoration: 'none' }}>
            <div
                style={{
                    background: 'var(--color-white)',
                    padding: '2rem',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                    transition: 'all 0.3s ease',
                    height: '100%',
                    border: '1px solid #eee',
                    position: 'relative',
                    overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px)';
                    e.currentTarget.style.boxShadow = '0 20px 25px rgba(0,0,0,0.1)';
                    e.currentTarget.style.borderColor = 'var(--color-gold-base)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
                    e.currentTarget.style.borderColor = '#eee';
                }}
            >
                <div style={{
                    fontSize: '2.5rem',
                    color: 'var(--color-gold-base)',
                    marginBottom: '1.5rem',
                    background: 'var(--color-light)',
                    width: '80px',
                    height: '80px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%'
                }}>
                    {icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--color-dark)' }}>{title}</h3>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>{description}</p>
                <div style={{
                    color: 'var(--color-gold-shadow)',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    Detaylı İncele &rarr;
                </div>
            </div>
        </Link>
    );
};

export default ServiceCard;
