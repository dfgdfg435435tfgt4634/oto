'use client';

import Image from "next/image";
import { Link } from '@/navigation';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FaSprayCan, FaCarCrash, FaShieldAlt, FaStar, FaWrench, FaTools, FaAward, FaClock, FaHandshake, FaArrowRight, FaCar } from 'react-icons/fa';
import ServiceCard from '@/components/ServiceCard';
import GalleryBeforeAfter from '@/components/GalleryBeforeAfter';
import { galleryItems } from '@/data/gallery';
import FadeIn from '@/components/FadeIn';
import { useTranslations } from 'next-intl';

export default function Home() {
  const t = useTranslations('HomePage');
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={containerRef}>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden" style={{ height: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        {/* Background Image with Parallax */}
        <motion.div
          style={{ y, opacity, position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 10 }} />
          <Image
            src="/hero-bg.png"
            alt="Lüks Araç Boya ve Kaporta Servisi"
            fill
            style={{ objectFit: 'cover' }}
            priority
            quality={90}
          />
        </motion.div>

        {/* Content */}
        <div className="container relative z-20 text-center text-white px-4" style={{ position: 'relative', zIndex: 20, color: 'white', textAlign: 'center' }}>
          <FadeIn delay={0.2} direction="up">
            <span style={{
              display: 'inline-block',
              padding: '0.5rem 1.5rem',
              borderRadius: '50px',
              background: 'rgba(214, 180, 109, 0.2)',
              border: '1px solid var(--color-gold-base)',
              color: 'var(--color-gold-base)',
              fontSize: '0.9rem',
              fontWeight: 600,
              marginBottom: '1.5rem',
              backdropFilter: 'blur(5px)'
            }}>
              {t('Hero.badge')}
            </span>
          </FadeIn>

          <FadeIn delay={0.4} direction="up">
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1, color: 'white' }}>
              {t.rich('Hero.title', {
                newline: () => <br />,
                br: () => <br />,
                gold: (chunks) => <span style={{
                  background: 'var(--gradient-gold)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '0 10px 30px rgba(214, 179, 109, 0.3)'
                }}>{chunks}</span>
              })}
            </h1>
          </FadeIn>

          <FadeIn delay={0.6} direction="up">
            <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', color: '#e5e5e5', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
              {t('Hero.description')}
            </p>
          </FadeIn>

          <FadeIn delay={0.8} direction="up">
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/hizmetler" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                <FaCar style={{ marginRight: '0.5rem' }} /> {t('Hero.ctaServices')}
              </Link>
              <Link href="/iletisim" className="btn btn-secondary" style={{
                padding: '1rem 2.5rem',
                fontSize: '1.1rem',
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'white'
              }}>
                <FaWrench style={{ marginRight: '0.5rem' }} /> {t('Hero.ctaBook')}
              </Link>
            </div>
          </FadeIn>
        </div>


      </section>

      {/* Services Teaser */}
      <section className="section" style={{ position: 'relative', zIndex: 30, background: 'var(--color-light)' }}>
        <div className="container">
          <FadeIn>
            <div className="text-center" style={{ marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>
                {t.rich('Services.title', {
                  gold: (chunks) => <span style={{ color: 'var(--color-gold-base)' }}>{chunks}</span>
                })}
              </h2>
              <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                {t('Services.description')}
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            <FadeIn delay={0.2} direction="up" fullWidth>
              <ServiceCard
                title={t('Services.items.otoBoya.title')}
                description={t('Services.items.otoBoya.description')}
                icon={<FaSprayCan />}
                href="/hizmetler/oto-boya"
              />
            </FadeIn>
            <FadeIn delay={0.4} direction="up" fullWidth>
              <ServiceCard
                title={t('Services.items.kaporta.title')}
                description={t('Services.items.kaporta.description')}
                icon={<FaCarCrash />}
                href="/hizmetler/kaporta"
              />
            </FadeIn>
            <FadeIn delay={0.6} direction="up" fullWidth>
              <ServiceCard
                title={t('Services.items.koruma.title')}
                description={t('Services.items.koruma.description')}
                icon={<FaShieldAlt />}
                href="/hizmetler/koruma"
              />
            </FadeIn>
          </div>

          <FadeIn delay={0.4} direction="up">
            <div className="text-center" style={{ marginTop: '3rem' }}>
              <Link href="/hizmetler" className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                {t('Services.ctaAll')} <FaArrowRight />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ background: 'var(--color-dark-surface)', color: 'white', padding: '5rem 0' }}>
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div>
                <span style={{ color: 'var(--color-gold-base)', fontWeight: 600, letterSpacing: '2px', fontSize: '0.9rem' }}>
                  {t('WhyUs.badge')}
                </span>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginTop: '0.5rem', marginBottom: '1.5rem', color: 'white' }}>
                  {t.rich('WhyUs.title', {
                    newline: () => <br />,
                    br: () => <br />,
                    gold: (chunks) => <span style={{ color: 'var(--color-gold-base)' }}>{chunks}</span>
                  })}
                </h2>
                <p style={{ color: 'var(--color-text-light)', marginBottom: '2rem', lineHeight: 1.8 }}>
                  {t('WhyUs.description')}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {[
                    { icon: <FaStar />, title: t('WhyUs.items.expert.title'), desc: t('WhyUs.items.expert.description') },
                    { icon: <FaTools />, title: t('WhyUs.items.tech.title'), desc: t('WhyUs.items.tech.description') },
                    { icon: <FaAward />, title: t('WhyUs.items.guarantee.title'), desc: t('WhyUs.items.guarantee.description') },
                    { icon: <FaClock />, title: t('WhyUs.items.speed.title'), desc: t('WhyUs.items.speed.description') }
                  ].map((item, index) => (
                    <FadeIn key={index} delay={index * 0.1} direction="left" className="flex gap-4 items-start">
                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                        <div style={{
                          background: 'rgba(214, 179, 109, 0.1)',
                          padding: '12px',
                          borderRadius: '12px',
                          color: 'var(--color-gold-base)',
                          fontSize: '1.2rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          {item.icon}
                        </div>
                        <div>
                          <h4 style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.2rem', color: 'white' }}>{item.title}</h4>
                          <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>{item.desc}</p>
                        </div>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left">
              <div style={{ position: 'relative' }}>
                <div style={{
                  position: 'absolute',
                  top: '-20px',
                  right: '-20px',
                  bottom: '-20px',
                  left: '-20px',
                  border: '2px solid var(--color-gold-base)',
                  opacity: 0.3,
                  borderRadius: '24px',
                  zIndex: 0
                }}></div>
                <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
                  <Image
                    src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&q=80"
                    alt="Atölye Çalışması"
                    width={600}
                    height={800}
                    style={{ objectFit: 'cover', width: '100%', height: 'auto' }}
                  />

                  {/* Floating Stats */}
                  <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-gold-base)' }}>{t('WhyUs.stats.value')}</div>
                      <div style={{ fontSize: '0.9rem', color: 'white', lineHeight: 1.2 }}>
                        {t.rich('WhyUs.stats.label', {
                          newline: () => <br />
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Gallery Teaser */}
      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="text-center" style={{ marginBottom: '3rem' }}>
              <span style={{ color: 'var(--color-gold-shadow)', fontWeight: 600, letterSpacing: '2px', fontSize: '0.85rem' }}>
                {t('Gallery.badge')}
              </span>
              <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>
                {t.rich('Gallery.title', {
                  gold: (chunks) => <span style={{ color: 'var(--color-gold-base)' }}>{chunks}</span>
                })}
              </h2>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            {galleryItems.slice(0, 2).map((item, index) => (
              <FadeIn key={index} delay={index * 0.2} fullWidth>
                <GalleryBeforeAfter
                  beforeSrc={item.before}
                  afterSrc={item.after}
                  alt={item.title}
                />
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4} direction="up">
            <div className="text-center" style={{ marginTop: '3rem' }}>
              <Link href="/galeri" className="btn btn-secondary">
                {t('Gallery.cta')}
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        background: 'linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed', // Simple CSS Parallax for bg
        padding: '100px 0',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <FadeIn direction="up">
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1.5rem', color: 'white' }}>{t('CTA.title')}</h2>
            <p style={{ fontSize: '1.25rem', color: '#d1d5db', marginBottom: '2.5rem', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
              {t('CTA.description')}
            </p>
            <Link href="/iletisim" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 3rem' }}>
              <FaHandshake style={{ marginRight: '0.5rem' }} /> {t('CTA.button')}
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
