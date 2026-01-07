import { Link } from '@/navigation';
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';
import { useTranslations } from 'next-intl';

const Footer = () => {
    const t = useTranslations('Footer');

    return (
        <footer style={{
            backgroundColor: 'var(--color-dark)',
            color: 'var(--color-light)',
            paddingTop: '3rem',
            paddingBottom: '1.5rem',
            borderTop: '4px solid var(--color-metal-shadow)'
        }}>
            <div className="container">
                <div className="grid md:grid-cols-3 gap-8" style={{ marginBottom: '2rem' }}>
                    {/* Brand & Info */}
                    <div style={{ textAlign: 'center' }}>
                        <h3 style={{ fontSize: '1.25rem', color: 'var(--color-gold-base)', marginBottom: '0.75rem' }}>
                            {t('brand')}
                        </h3>
                        <p style={{ color: 'var(--color-text-light)', lineHeight: 1.6, marginBottom: '1rem', fontSize: '0.9rem' }}>
                            {t('description')}
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <a href="#" aria-label="Instagram" style={{ color: 'var(--color-gold-base)', fontSize: '1.5rem' }}><FaInstagram /></a>
                            <a href="#" aria-label="Facebook" style={{ color: 'var(--color-gold-base)', fontSize: '1.5rem' }}><FaFacebook /></a>
                            <a href="https://wa.me/905555555555" aria-label="WhatsApp" style={{ color: 'var(--color-gold-base)', fontSize: '1.5rem' }}><FaWhatsapp /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div style={{ textAlign: 'center' }}>
                        <h4 style={{ color: 'var(--color-white)', marginBottom: '1rem', fontSize: '1.1rem' }}>{t('quickLinks')}</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <li><Link href="/hizmetler" style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>{t('links.services')}</Link></li>
                            <li><Link href="/galeri" style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>{t('links.gallery')}</Link></li>
                            <li><Link href="/hakkimizda" style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>{t('links.corporate')}</Link></li>
                            <li><Link href="/iletisim" style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>{t('links.contact')}</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div style={{ textAlign: 'center' }}>
                        <h4 style={{ color: 'var(--color-white)', marginBottom: '1rem', fontSize: '1.1rem' }}>{t('contactTitle')}</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                                <FaMapMarkerAlt style={{ color: 'var(--color-gold-base)', flexShrink: 0 }} />
                                <span style={{ color: 'var(--color-text-light)' }}>{t('address')}</span>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                                <FaPhone style={{ color: 'var(--color-gold-base)' }} />
                                <a href="tel:+905555555555" style={{ color: 'var(--color-text-light)' }}>+90 555 555 55 55</a>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                                <FaWhatsapp style={{ color: 'var(--color-gold-base)' }} />
                                <a href="https://wa.me/905555555555" style={{ color: '#25D366' }}>{t('whatsapp')}</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Legal Links & Copyright */}
                <div style={{ borderTop: '1px solid #333', paddingTop: '1.5rem', textAlign: 'center' }}>
                    <div style={{
                        marginBottom: '1rem',
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '1rem',
                        flexWrap: 'wrap',
                        fontSize: '0.8rem'
                    }}>
                        <Link href="/gizlilik-politikasi" style={{ color: 'var(--color-text-light)' }}>{t('legal.privacy')}</Link>
                        <Link href="/kvkk" style={{ color: 'var(--color-text-light)' }}>{t('legal.kvkk')}</Link>
                        <Link href="/kullanim-sartlari" style={{ color: 'var(--color-text-light)' }}>{t('legal.terms')}</Link>
                    </div>
                    <p style={{ color: 'var(--color-text-light)', fontSize: '0.8rem' }}>
                        {t('rights', { year: new Date().getFullYear() })}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
