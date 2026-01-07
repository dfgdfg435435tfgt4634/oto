
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaEnvelope, FaClock, FaDirections } from 'react-icons/fa';
import ContactForm from '@/components/ContactForm';
import FadeIn from '@/components/FadeIn';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'ContactPage' });

    return {
        title: t('title'),
        description: t('description'),
    };
}

export default function IletisimPage() {
    const t = useTranslations('ContactPage');

    return (
        <>
            {/* Hero */}
            <section style={{
                background: 'linear-gradient(135deg, var(--color-dark) 0%, #2a2a2a 100%)',
                color: 'var(--color-white)',
                padding: '6rem 0 4rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <FadeIn direction="up">
                        <span style={{
                            color: 'var(--color-gold-base)',
                            fontWeight: 600,
                            letterSpacing: '2px',
                            fontSize: '0.85rem'
                        }}>
                            {t('hero.badge')}
                        </span>
                        <h1 style={{ fontSize: '3rem', marginTop: '0.5rem', marginBottom: '1rem', color: '#fff' }}>
                            <span style={{ color: 'var(--color-gold-base)' }}>{t('hero.titleSuffix')}</span> {t('hero.title')}
                        </h1>
                        <p style={{ color: '#fff', maxWidth: '600px', margin: '0 auto' }}>
                            {t('hero.desc')}
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Quick Contact Cards */}
            <section style={{ marginTop: '-3rem', position: 'relative', zIndex: 10 }}>
                <div className="container">
                    <div className="grid md:grid-cols-3 gap-4">
                        {[
                            {
                                icon: <FaPhone />,
                                title: t('cards.phone.title'),
                                value: t('cards.phone.value'),
                                href: 'tel:+905555555555',
                                color: 'var(--color-gold-base)'
                            },
                            {
                                icon: <FaWhatsapp />,
                                title: t('cards.whatsapp.title'),
                                value: t('cards.whatsapp.value'),
                                href: 'https://wa.me/905555555555',
                                color: '#25D366'
                            },
                            {
                                icon: <FaEnvelope />,
                                title: t('cards.email.title'),
                                value: t('cards.email.value'),
                                href: 'mailto:info@arkautogarage.com',
                                color: 'var(--color-gold-base)'
                            }
                        ].map((item, i) => (
                            <FadeIn key={i} delay={i * 0.1}>
                                <a
                                    href={item.href}
                                    style={{
                                        background: 'var(--color-white)',
                                        padding: '1.5rem',
                                        borderRadius: 'var(--radius-md)',
                                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '1rem',
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        borderBottom: `4px solid ${item.color}`,
                                        transition: 'transform 0.2s',
                                        height: '100%'
                                    }}
                                >
                                    <div style={{
                                        width: '55px',
                                        height: '55px',
                                        background: `${item.color}20`,
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '1.5rem',
                                        color: item.color
                                    }}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{item.title}</div>
                                        <div style={{ fontWeight: 700, color: 'var(--color-dark)' }}>{item.value}</div>
                                    </div>
                                </a>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="section">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Contact Form */}
                        <FadeIn direction="right">
                            <div style={{
                                background: 'var(--color-white)',
                                padding: '2.5rem',
                                borderRadius: 'var(--radius-lg)',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                            }}>
                                <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: '#000' }}>{t('form.title')}</h2>
                                <p style={{ color: '#000', marginBottom: '2rem' }}>
                                    {t('form.desc')}
                                </p>
                                <ContactForm />
                            </div>
                        </FadeIn>

                        {/* Info & Map */}
                        <FadeIn direction="left">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                {/* Address Card */}
                                <div style={{
                                    background: 'var(--color-dark)',
                                    color: 'var(--color-white)',
                                    padding: '2rem',
                                    borderRadius: 'var(--radius-lg)'
                                }}>
                                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                        <div style={{
                                            width: '50px',
                                            height: '50px',
                                            background: 'rgba(214,179,109,0.2)',
                                            borderRadius: '12px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--color-gold-base)',
                                            fontSize: '1.25rem'
                                        }}>
                                            <FaMapMarkerAlt />
                                        </div>
                                        <div>
                                            <h3 style={{ marginBottom: '0.5rem', color: 'var(--color-gold-base)' }}>{t('info.address.title')}</h3>
                                            <p style={{ color: 'var(--color-metal-highlight)', lineHeight: 1.6 }}>
                                                {t.rich('info.address.text', {
                                                    br: () => <br />
                                                })}
                                            </p>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <div style={{
                                            width: '50px',
                                            height: '50px',
                                            background: 'rgba(214,179,109,0.2)',
                                            borderRadius: '12px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--color-gold-base)',
                                            fontSize: '1.25rem'
                                        }}>
                                            <FaClock />
                                        </div>
                                        <div>
                                            <h3 style={{ marginBottom: '0.5rem', color: 'var(--color-gold-base)' }}>{t('info.hours.title')}</h3>
                                            <p style={{ color: 'var(--color-metal-highlight)' }}>
                                                {t.rich('info.hours.text', {
                                                    br: () => <br />
                                                })}
                                            </p>
                                        </div>
                                    </div>

                                    <a
                                        href="https://maps.google.com/?q=Maslak+Oto+Sanayi"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn"
                                        style={{
                                            width: '100%',
                                            marginTop: '1.5rem',
                                            background: 'var(--color-gold-base)',
                                            color: 'var(--color-dark)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem'
                                        }}
                                    >
                                        <FaDirections /> {t('info.directions')}
                                    </a>
                                </div>

                                {/* Map */}
                                <div style={{
                                    flex: 1,
                                    minHeight: '300px',
                                    borderRadius: 'var(--radius-lg)',
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                                }}>
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3006.123456789!2d29.0212!3d41.1111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDA2JzQwLjAiTiAyOcKwMDEnMTYuMyJF!5e0!3m2!1str!2str!4v1600000000000!5m2!1str!2str"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0, minHeight: '100%' }}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section style={{
                background: 'var(--gradient-gold)',
                padding: '3rem 0',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--color-dark)', marginBottom: '0.5rem' }}>
                        {t('urgent.title')}
                    </h3>
                    <a
                        href="tel:+905555555555"
                        style={{
                            fontSize: '2rem',
                            fontWeight: 800,
                            color: 'var(--color-dark)',
                            textDecoration: 'none'
                        }}
                    >
                        {t('urgent.phone')}
                    </a>
                </div>
            </section>
        </>
    );
}
