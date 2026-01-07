
import { services } from '@/data/services';
import { Link } from '@/navigation';
import Image from 'next/image';
import { FaCheckCircle, FaChevronRight, FaPhoneAlt, FaClock, FaMapMarkerAlt, FaShieldAlt, FaCalendarCheck } from 'react-icons/fa';
import ServiceSidebar from '@/components/ServiceSidebar';
import FadeIn from '@/components/FadeIn';

// Static params generation
export async function generateStaticParams() {
    return services.map((service) => ({
        slug: service.id,
    }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const service = services.find((s) => s.id === slug);

    if (!service) {
        return <div className="container py-20 text-center">Hizmet bulunamadı.</div>; // Should be translated too
    }

    return <ServiceDetailContent slug={slug} serviceImage={service.image} serviceIcon={service.icon} />;
}

// Separate component to allow using `useTranslations` cleanly if needed,
// though `useTranslations` works in async components too.
// Let's keep it in one file but ensure we import generic `t` for static labels
// and dynamic `t` for service content.

import { getTranslations } from 'next-intl/server';


async function ServiceDetailContent({ slug, serviceImage, serviceIcon }: { slug: string, serviceImage: string, serviceIcon: any }) {
    const t = await getTranslations('ServicesDetail');
    const tServices = await getTranslations('ServicesPage');
    const tItems = await getTranslations(`ServicesPage.items.${slug}`);

    // Fetch original service data for lists (fallback)
    const service = services.find((s) => s.id === slug);
    if (!service) return null;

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
                        <span style={{ color: 'var(--color-gold-base)', fontWeight: '600', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>
                            {t('breadcrumbTitle')}
                        </span>
                        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{tItems('title')}</h1>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', fontSize: '0.9rem', color: '#E5E7EB', alignItems: 'center' }}>
                            <Link href="/" className="hover:text-white transition-colors">{tServices('title')}</Link> {/* Should be Home actually, but breadcrumb logic */}
                            <FaChevronRight style={{ fontSize: '0.7rem' }} />
                            <Link href="/hizmetler" className="hover:text-white transition-colors">{tServices('title')}</Link>
                            <FaChevronRight style={{ fontSize: '0.7rem' }} />
                            <span style={{ color: 'var(--color-gold-base)' }}>{tItems('title')}</span>
                        </div>
                    </FadeIn>
                </div>
            </section>

            <div className="container" style={{ padding: '4rem 1rem', display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'flex-start' }}>

                {/* Sidebar Navigation */}
                <ServiceSidebar currentSlug={slug} />

                {/* Main Content */}
                <div style={{ flex: '999 1 600px' }}>

                    {/* Hero Image */}
                    <FadeIn fullWidth>
                        <div style={{
                            width: '100%',
                            height: 'auto', // Allow height to adjust based on image ratio
                            position: 'relative',
                            borderRadius: 'var(--radius-md)',
                            overflow: 'hidden',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                            marginBottom: '3rem',
                            border: '1px solid rgba(255,255,255,0.1)'
                        }}>
                            <Image
                                src={serviceImage}
                                alt={tItems('title')}
                                width={1200}
                                height={675}
                                priority
                                sizes="(max-width: 768px) 100vw, 100vw"
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    display: 'block' // Remove inline image gap
                                }}
                            />
                            <div style={{
                                position: 'absolute',
                                top: 0, left: 0, right: 0, bottom: 0,
                                background: 'linear-gradient(to bottom, rgba(0,0,0,0) 70%, rgba(0,0,0,0.5) 100%)',
                                borderRadius: 'var(--radius-md)',
                                pointerEvents: 'none'
                            }}></div>
                        </div>
                    </FadeIn>

                    {/* Overview */}
                    <FadeIn fullWidth>
                        <div style={{ marginBottom: '4rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{
                                    width: '64px', height: '64px',
                                    background: 'var(--color-dark)',
                                    borderRadius: '12px',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'var(--color-gold-base)',
                                    fontSize: '2rem',
                                    boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                                }}>
                                    {serviceIcon}
                                </div>
                                <h2 style={{ fontSize: '2.2rem', margin: 0, color: '#000' }}>{tItems('title')}</h2>
                            </div>
                            <p style={{ fontSize: '1.2rem', lineHeight: 1.8, color: '#000', borderLeft: '4px solid var(--color-gold-base)', paddingLeft: '1.5rem' }}>
                                {tItems('description')}
                            </p>
                        </div>
                    </FadeIn>

                    {/* Why Us Section */}
                    <FadeIn fullWidth>
                        <div style={{ marginBottom: '4rem', background: 'var(--color-dark)', padding: '2.5rem', borderRadius: 'var(--radius-md)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--color-gold-base)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FaShieldAlt /> {t('whyUs')}
                            </h3>
                            <ul style={{ listStyle: 'none', display: 'grid', gap: '1rem' }}>
                                {(Object.values(t.raw(`items.${slug}.whyUs`) || {}) as string[]).map((item, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: '#E5E7EB' }}>
                                        <FaCheckCircle style={{ color: 'var(--color-gold-base)', marginTop: '0.25rem', flexShrink: 0 }} />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </FadeIn>

                    {/* Process Section */}
                    <FadeIn fullWidth>
                        <div style={{ marginBottom: '4rem' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: '#000' }}>
                                {t('processTitle')}
                            </h3>
                            <div style={{ display: 'grid', gap: '1.5rem' }}>
                                {(Object.values(t.raw(`items.${slug}.process`) || {}) as { title: string, desc: string }[]).map((step, i) => (
                                    <div key={i} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                                        <div style={{
                                            width: '48px', height: '48px',
                                            background: 'var(--gradient-gold)',
                                            borderRadius: '50%',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: 'var(--color-dark)',
                                            fontWeight: '700',
                                            fontSize: '1.2rem',
                                            flexShrink: 0
                                        }}>
                                            {i + 1}
                                        </div>
                                        <div>
                                            <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem', color: '#000' }}>{step.title}</h4>
                                            <p style={{ color: '#000', lineHeight: 1.6 }}>{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </FadeIn>

                    {/* Scope Section */}
                    <FadeIn fullWidth>
                        <div style={{ marginBottom: '4rem', background: '#f8f9fa', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#000' }}>
                                {t('scopeTitle')}
                            </h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
                                {(Object.values(t.raw(`items.${slug}.scope`) || {}) as string[]).map((item, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <FaCheckCircle style={{ color: 'var(--color-gold-base)', fontSize: '0.9rem' }} />
                                        <span style={{ color: '#000' }}>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </FadeIn>

                    {/* Delivery Time & Policy */}
                    <FadeIn fullWidth>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
                            <div style={{ background: 'var(--color-white)', border: '1px solid #eee', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                    <FaClock style={{ color: 'var(--color-gold-base)', fontSize: '1.5rem' }} />
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: '600', margin: 0 }}>{t('deliveryTitle')}</h4>
                                </div>
                                <p style={{ color: '#000', lineHeight: 1.6, fontSize: '0.95rem' }}>{t.raw(`items.${slug}.deliveryTime`) as string || service.deliveryTime}</p>
                            </div>
                            <div style={{ background: 'var(--color-white)', border: '1px solid #eee', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                    <FaShieldAlt style={{ color: 'var(--color-gold-base)', fontSize: '1.5rem' }} />
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: '600', margin: 0 }}>{t('policyTitle')}</h4>
                                </div>
                                <p style={{ color: '#000', lineHeight: 1.6, fontSize: '0.95rem' }}>{t.raw(`items.${slug}.policy`) as string || service.policy}</p>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Service Area */}
                    <FadeIn fullWidth>
                        <div style={{ marginBottom: '4rem', background: 'linear-gradient(135deg, var(--color-dark) 0%, #2a2b27 100%)', padding: '2rem', borderRadius: 'var(--radius-md)', color: 'white' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                <FaMapMarkerAlt style={{ color: 'var(--color-gold-base)', fontSize: '1.5rem' }} />
                                <h4 style={{ fontSize: '1.1rem', fontWeight: '600', margin: 0, color: '#fff' }}>{t('areaTitle')}</h4>
                            </div>
                            <p style={{ color: '#E5E7EB', lineHeight: 1.6 }}>{t.raw(`items.${slug}.serviceArea`) as string || service.serviceArea}</p>
                        </div>
                    </FadeIn>

                    {/* CTA Box - 3D Style with Shake Animation */}
                    <FadeIn fullWidth>
                        <div
                            className="cta-box-3d"
                            style={{
                                background: 'var(--gradient-gold)',
                                padding: '3rem',
                                borderRadius: 'var(--radius-md)',
                                textAlign: 'center',
                                boxShadow: '0 20px 40px rgba(214, 179, 109, 0.4), 0 10px 20px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3)',
                                transform: 'perspective(1000px) rotateX(2deg)',
                                border: '1px solid rgba(255,255,255,0.3)',
                                position: 'relative',
                                animation: 'subtleShake 3s ease-in-out infinite'
                            }}
                        >
                            {/* 3D Highlight Effect */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                height: '50%',
                                background: 'linear-gradient(to bottom, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%)',
                                borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
                                pointerEvents: 'none'
                            }} />

                            <FaCalendarCheck style={{ fontSize: '3.5rem', color: 'var(--color-dark)', marginBottom: '1rem', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))' }} />
                            <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--color-dark)', textShadow: '0 1px 2px rgba(255,255,255,0.3)' }}>
                                {t('ctaBoxTitle')}
                            </h3>
                            <p style={{ color: 'rgba(0,0,0,0.7)', marginBottom: '1.5rem', maxWidth: '500px', margin: '0 auto 1.5rem', fontSize: '1.1rem' }}>
                                {t('ctaBoxDesc')}
                            </p>
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <Link
                                    href="/iletisim"
                                    className="btn"
                                    style={{
                                        background: 'var(--color-dark)',
                                        color: 'white',
                                        padding: '1.1rem 2.5rem',
                                        fontSize: '1.1rem',
                                        boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                                        transform: 'translateY(0)',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    {t('ctaBoxButton')}
                                </Link>
                                <a
                                    href="tel:+905551234567"
                                    className="btn"
                                    style={{
                                        background: 'white',
                                        color: 'var(--color-dark)',
                                        padding: '1.1rem 2.5rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        fontSize: '1.1rem',
                                        boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    <FaPhoneAlt /> {t('ctaBoxPhone')}
                                </a>
                            </div>
                        </div>
                    </FadeIn>

                </div>
            </div>
        </>
    );
}
