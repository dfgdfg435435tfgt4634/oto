
import { services } from '@/data/services';
import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import Image from 'next/image';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import FadeIn from '@/components/FadeIn';

export default function ServicesPage() {
    const t = useTranslations('ServicesPage');

    return (
        <>
            {/* Page Header */}
            <section style={{
                background: 'var(--color-dark)',
                color: 'var(--color-white)',
                padding: '6rem 0 3rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <FadeIn direction="up">
                        <h1 style={{ fontSize: '3rem', color: 'var(--color-gold-base)', marginBottom: '1rem' }}>{t('title')}</h1>
                        <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-light)' }}>
                            {t('description')}
                        </p>
                    </FadeIn>
                </div>
            </section>

            <div className="container" style={{ padding: '4rem 1rem' }}>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <FadeIn key={service.id} delay={index * 0.1} fullWidth>
                            <div style={{
                                background: 'var(--color-white)',
                                borderRadius: 'var(--radius-md)',
                                overflow: 'hidden',
                                boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                                transition: 'transform 0.3s ease',
                                borderTop: '3px solid var(--color-gold-base)',
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%'
                            }}>
                                <div style={{
                                    width: '100%',
                                    height: '200px',
                                    position: 'relative'
                                }}>
                                    <Image
                                        src={service.image}
                                        alt={t(`items.${service.id}.title`)}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                </div>

                                <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                                        <div style={{ fontSize: '1.5rem', color: 'var(--color-gold-base)' }}>{service.icon}</div>
                                        <h2 style={{ fontSize: '1.25rem', margin: 0 }}>{t(`items.${service.id}.title`)}</h2>
                                    </div>
                                    <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--color-text-muted)', marginBottom: '1.5rem', flex: 1 }}>
                                        {t(`items.${service.id}.description`)}
                                    </p>

                                    <ul style={{ marginBottom: '1.5rem', listStyle: 'none' }}>
                                        {service.features.slice(0, 3).map((_, i) => (
                                            <li key={i} style={{ display: 'flex', alignItems: 'center', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                                                <FaCheckCircle style={{ color: 'var(--color-gold-base)', marginRight: '0.5rem', fontSize: '0.8rem' }} />
                                                {t(`items.${service.id}.features.${i}`)}
                                            </li>
                                        ))}
                                    </ul>

                                    <Link href={`/hizmetler/${service.id}`} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                                        {t('ctaDetail')} <FaArrowRight style={{ marginLeft: '0.5rem', fontSize: '0.8rem' }} />
                                    </Link>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </>
    );
}
