'use client';

import { Link, usePathname, useRouter } from '@/navigation';
import Image from 'next/image';
import { useState, useTransition } from 'react';
import { FaPhoneAlt, FaBars, FaTimes, FaChevronDown, FaGlobe } from 'react-icons/fa';
import { useLocale, useTranslations } from 'next-intl';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesHovered, setIsServicesHovered] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations('Navigation');
  const [isPending, startTransition] = useTransition();

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const onSelectChange = (nextLocale: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
    setIsLangMenuOpen(false);
  };

  const navItems = [
    { name: t('home'), href: '/' },
    { name: t('services'), href: '/hizmetler' },
    { name: t('gallery'), href: '/galeri' },
    { name: t('about'), href: '/hakkimizda' },
    { name: t('contact'), href: '/iletisim' }
  ];

  const languages = [
    { code: 'tr', label: 'TR' },
    { code: 'ar', label: 'AR' }
  ];

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      backgroundColor: 'var(--color-dark)',
      borderBottom: '2px solid var(--color-gold-base)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: 'var(--header-height)',
        padding: '0 1rem'
      }}>
        {/* Logo */}
        <Link href="/" onClick={handleLogoClick} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <Image
            src="/logo.webp"
            alt="ARK Auto Garage Logo"
            width={300}
            height={100}
            style={{
              objectFit: 'contain',
              height: 'calc(var(--header-height) - 4px)',
              width: 'auto',
              maxWidth: 'none'
            }}
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="desktop-nav" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          {navItems.map((item) => {
            if (item.href === '/hizmetler') {
              return (
                <div
                  key={item.href}
                  style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}
                  onMouseEnter={() => setIsServicesHovered(true)}
                  onMouseLeave={() => setIsServicesHovered(false)}
                >
                  <Link
                    href={item.href}
                    style={{
                      color: 'var(--color-light)',
                      fontWeight: 500,
                      fontSize: '0.95rem',
                      transition: 'color 0.2s',
                      padding: '1rem 0', // Increase hit area
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                    className="nav-link"
                  >
                    {item.name}
                    <FaChevronDown style={{
                      fontSize: '0.7rem',
                      transition: 'transform 0.3s ease',
                      transform: isServicesHovered ? 'rotate(180deg)' : 'rotate(0deg)'
                    }} />
                  </Link>

                  {/* Dropdown Menu */}
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: '50%',
                    transform: `translateX(-50%) translateY(${isServicesHovered ? '0' : '10px'})`,
                    opacity: isServicesHovered ? 1 : 0,
                    pointerEvents: isServicesHovered ? 'auto' : 'none',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    background: 'var(--color-white)', // Metallic White
                    minWidth: '280px',
                    borderRadius: 'var(--radius-md)',
                    borderTop: '4px solid var(--color-gold-base)',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.2), 0 5px 15px rgba(0,0,0,0.1)', // Deep 3D Shadow
                    padding: '0.5rem 0',
                    zIndex: 1100,
                    visibility: isServicesHovered ? 'visible' : 'hidden',
                    textAlign: locale === 'ar' ? 'right' : 'left'
                  }}>
                    {/* Little Triangle Pointer */}
                    <div style={{
                      position: 'absolute',
                      top: '-8px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 0,
                      height: 0,
                      borderLeft: '8px solid transparent',
                      borderRight: '8px solid transparent',
                      borderBottom: '8px solid var(--color-gold-base)',
                    }}></div>

                    {/* Dropdown Menu Items */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <Link href="/hizmetler/boya" style={{ display: 'block', padding: '0.85rem 1.5rem', color: '#000', fontSize: '0.9rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                        {t('serviceItems.boya')}
                      </Link>
                      <Link href="/hizmetler/kaporta" style={{ display: 'block', padding: '0.85rem 1.5rem', color: '#000', fontSize: '0.9rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                        {t('serviceItems.kaporta')}
                      </Link>
                      <Link href="/hizmetler/firin-boya" style={{ display: 'block', padding: '0.85rem 1.5rem', color: '#000', fontSize: '0.9rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                        {t('serviceItems.firinBoya')}
                      </Link>
                      <Link href="/hizmetler/seramik-kaplama" style={{ display: 'block', padding: '0.85rem 1.5rem', color: '#000', fontSize: '0.9rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                        {t('serviceItems.seramik')}
                      </Link>
                      <Link href="/hizmetler/pasta-cila" style={{ display: 'block', padding: '0.85rem 1.5rem', color: '#000', fontSize: '0.9rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                        {t('serviceItems.pastaCila')}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  color: 'var(--color-light)',
                  fontWeight: 500,
                  fontSize: '0.95rem',
                  transition: 'color 0.2s',
                  position: 'relative'
                }}
                className="nav-link"
              >
                {item.name}
              </Link>
            );
          })}

          {/* Language Switcher */}
          <div
            style={{ position: 'relative', marginLeft: '0.5rem' }}
            onMouseEnter={() => setIsLangMenuOpen(true)}
            onMouseLeave={() => setIsLangMenuOpen(false)}
          >
            <button style={{
              background: 'transparent',
              border: '1px solid var(--color-gold-base)',
              color: 'var(--color-gold-base)',
              padding: '0.4rem 0.8rem',
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.9rem'
            }}>
              <FaGlobe /> {locale.toUpperCase()} <FaChevronDown size={10} />
            </button>
            {isLangMenuOpen && (
              <div style={{
                position: 'absolute',
                top: '100%',
                right: 0, // Aligned to right
                background: 'var(--color-dark-surface)',
                border: '1px solid var(--color-gold-base)',
                borderRadius: '4px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                minWidth: '80px',
                zIndex: 1200
              }}>
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => onSelectChange(lang.code)}
                    disabled={isPending}
                    style={{
                      background: locale === lang.code ? 'var(--color-gold-base)' : 'transparent',
                      color: locale === lang.code ? 'var(--color-dark)' : 'var(--color-light)',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      textAlign: 'center',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* CTA Button & Mobile Menu */}
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <a
            href="tel:+905555555555"
            className="btn btn-primary desktop-only"
            style={{
              padding: '0.5rem 1rem',
              fontSize: '0.85rem',
              gap: '0.5rem',
              alignItems: 'center'
            }}
          >
            <FaPhoneAlt />
            <span>{t('callNow')}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="mobile-menu-btn"
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-gold-base)',
              fontSize: '1.5rem',
              cursor: 'pointer',
              padding: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            aria-label="Menü"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--color-dark-surface)',
          padding: '0.5rem 0',
          borderTop: '1px solid #333',
          boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
          direction: locale === 'ar' ? 'rtl' : 'ltr'
        }}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              style={{
                display: 'block',
                padding: '1rem 1.5rem',
                color: 'var(--color-light)',
                borderBottom: '1px solid #333',
                fontSize: '1rem'
              }}
            >
              {item.name}
            </Link>
          ))}

          {/* Mobile Language Switcher */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', padding: '1rem' }}>
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  onSelectChange(lang.code);
                  setIsMenuOpen(false);
                }}
                style={{
                  background: locale === lang.code ? 'var(--color-gold-base)' : 'transparent',
                  color: locale === lang.code ? 'var(--color-dark)' : 'var(--color-light)',
                  border: '1px solid var(--color-gold-base)',
                  padding: '0.3rem 0.8rem',
                  borderRadius: '4px'
                }}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <a
            href="tel:+905555555555"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '1rem',
              background: 'var(--color-gold-base)',
              color: 'var(--color-dark)',
              fontWeight: 600,
              margin: '1rem',
              borderRadius: 'var(--radius-md)'
            }}
          >
            <FaPhoneAlt /> {t('callNow')}
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
