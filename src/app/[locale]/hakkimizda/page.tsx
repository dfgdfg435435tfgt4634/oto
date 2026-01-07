
import Image from 'next/image';
import { Link } from '@/navigation';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { FaAward, FaUsers, FaCar, FaTools, FaCheckCircle, FaCertificate, FaHandshake, FaClock } from 'react-icons/fa';
import FadeIn from '@/components/FadeIn';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'AboutPage' });

    return {
        title: t('title'),
        description: t('description'),
    };
}

export default function HakkimizdaPage() {
    const t = useTranslations('AboutPage');

    return (
        <>
            {/* Hero */}
            <section style={{
                background: 'linear-gradient(135deg, var(--color-dark) 0%, #2a2a2a 100%)',
                color: 'var(--color-white)',
                padding: '6rem 0 4rem',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '400px',
                    height: '400px',
                    background: 'radial-gradient(circle, rgba(214,179,109,0.1) 0%, transparent 70%)',
                    pointerEvents: 'none'
                }}></div>

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <FadeIn direction="right">
                            <div>
                                <span style={{
                                    color: 'var(--color-gold-base)',
                                    fontWeight: 600,
                                    letterSpacing: '2px',
                                    fontSize: '0.85rem'
                                }}>
                                    {t('hero.badge')}
                                </span>
                                <h1 style={{ fontSize: '3rem', marginTop: '0.5rem', marginBottom: '1.5rem', color: '#fff' }}>
                                    <span style={{ color: 'var(--color-gold-base)' }}>{t('hero.title')}</span> {t('hero.subtitle')}
                                </h1>
                                <p style={{ color: '#fff', lineHeight: 1.8, fontSize: '1.1rem' }}>
                                    {t('hero.desc')}
                                </p>
                            </div>
                        </FadeIn>
                        <FadeIn direction="left">
                            <div style={{ display: 'flex', justifyContent: 'center' }}>
                                <Image
                                    src="/logo.webp"
                                    alt="ARK Auto Garage"
                                    width={300}
                                    height={100}
                                    style={{ width: '100%', maxWidth: '300px', height: 'auto', filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.5))' }}
                                />
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section style={{ background: 'var(--color-gold-base)', padding: '2rem 0' }}>
                <div className="container">
                    <div className="grid md:grid-cols-4 gap-4" style={{ textAlign: 'center' }}>
                        {[
                            { value: '20+', label: t('stats.exp'), icon: <FaAward /> },
                            { value: '5000+', label: t('stats.happy'), icon: <FaUsers /> },
                            { value: '10.000+', label: t('stats.jobs'), icon: <FaCar /> },
                            { value: '15+', label: t('stats.expert'), icon: <FaTools /> }
                        ].map((stat, i) => (
                            <FadeIn key={i} delay={i * 0.1} direction="up">
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '1rem',
                                    padding: '0.5rem'
                                }}>
                                    <div style={{ fontSize: '2rem', color: 'var(--color-dark)' }}>{stat.icon}</div>
                                    <div style={{ textAlign: 'left' }}>
                                        <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-dark)' }}>{stat.value}</div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--color-dark)', opacity: 0.8 }}>{stat.label}</div>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="section">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <FadeIn direction="right">
                            <div style={{
                                position: 'relative',
                                height: '500px',
                                borderRadius: 'var(--radius-lg)',
                                overflow: 'hidden',
                                boxShadow: '0 20px 50px rgba(0,0,0,0.15)'
                            }}>
                                <Image
                                    src="https://images.unsplash.com/photo-1597328290883-50c5787b7c7e?auto=format&fit=crop&q=80"
                                    alt="ARK Auto Garage History"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    style={{ objectFit: 'cover' }}
                                />
                                <div style={{
                                    position: 'absolute',
                                    bottom: '2rem',
                                    left: '2rem',
                                    background: 'var(--color-gold-base)',
                                    padding: '1.5rem 2rem',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--color-dark)',
                                    zIndex: 10
                                }}>
                                    <div style={{ fontSize: '2rem', fontWeight: 800 }}>2005</div>
                                    <div style={{ fontSize: '0.9rem' }}>{t('story.year')}</div>
                                </div>
                            </div>
                        </FadeIn>

                        <FadeIn direction="left">
                            <div>
                                <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: '#000' }}>
                                    {t('story.title')}
                                </h2>
                                <p style={{ marginBottom: '1.5rem', lineHeight: 1.8, color: '#000' }}>
                                    {t.rich('story.p1', {
                                        bold: (chunks) => <strong>{chunks}</strong>
                                    })}
                                </p>
                                <p style={{ marginBottom: '1.5rem', lineHeight: 1.8, color: '#000' }}>
                                    {t.rich('story.p2', {
                                        bold: (chunks) => <strong>{chunks}</strong>
                                    })}
                                </p>
                                <p style={{ lineHeight: 1.8, color: '#000' }}>
                                    {t.rich('story.p3', {
                                        bold: (chunks) => <strong>{chunks}</strong>
                                    })}
                                </p>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="section" style={{ background: 'var(--color-light)' }}>
                <div className="container">
                    <FadeIn>
                        <div className="text-center" style={{ marginBottom: '3rem' }}>
                            <h2 style={{ fontSize: '2.5rem', color: '#000' }}>{t('values.title')}</h2>
                            <p style={{ color: '#000', marginTop: '1rem' }}>{t('values.subtitle')}</p>
                        </div>
                    </FadeIn>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <FaCertificate />,
                                title: t('values.items.quality.title'),
                                desc: t('values.items.quality.desc')
                            },
                            {
                                icon: <FaHandshake />,
                                title: t('values.items.transparency.title'),
                                desc: t('values.items.transparency.desc')
                            },
                            {
                                icon: <FaClock />,
                                title: t('values.items.delivery.title'),
                                desc: t('values.items.delivery.desc')
                            }
                        ].map((value, i) => (
                            <FadeIn key={i} delay={i * 0.2} direction="up">
                                <div style={{
                                    background: 'var(--color-white)',
                                    padding: '2.5rem',
                                    borderRadius: 'var(--radius-md)',
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                                    textAlign: 'center',
                                    borderTop: '4px solid var(--color-gold-base)',
                                    height: '100%'
                                }}>
                                    <div style={{
                                        width: '70px',
                                        height: '70px',
                                        background: 'rgba(214,179,109,0.15)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 1.5rem',
                                        fontSize: '1.75rem',
                                        color: 'var(--color-gold-base)'
                                    }}>
                                        {value.icon}
                                    </div>
                                    <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{value.title}</h3>
                                    <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6 }}>{value.desc}</p>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* Equipment Section */}
            <section className="section">
                <div className="container">
                    <FadeIn>
                        <div className="text-center" style={{ marginBottom: '3rem' }}>
                            <h2 style={{ fontSize: '2.5rem' }}>{t('equipment.title')}</h2>
                            <p style={{ color: 'var(--color-text-muted)', marginTop: '1rem' }}>{t('equipment.subtitle')}</p>
                        </div>
                    </FadeIn>

                    <div className="grid md:grid-cols-2 gap-4">
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                            <FadeIn key={i} delay={i * 0.1} direction="left" fullWidth>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '1rem 1.5rem',
                                    background: 'var(--color-light)',
                                    borderRadius: 'var(--radius-sm)',
                                    borderLeft: '4px solid var(--color-gold-base)'
                                }}>
                                    <FaCheckCircle style={{ color: 'var(--color-gold-base)', flexShrink: 0 }} />
                                    <span style={{ fontSize: '1rem' }}>{t(`equipment.items.${i}`)}</span>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{
                background: 'var(--color-dark)',
                padding: '4rem 0',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h2 style={{ color: 'var(--color-gold-base)', fontSize: '2rem', marginBottom: '1rem' }}>
                        {t('cta.title')}
                    </h2>
                    <p style={{ color: 'var(--color-metal-highlight)', marginBottom: '2rem' }}>
                        {t('cta.desc')}
                    </p>
                    <Link href="/iletisim" className="btn btn-primary" style={{ padding: '1rem 2.5rem' }}>
                        {t('cta.button')}
                    </Link>
                </div>
            </section>
        </>
    );
}
