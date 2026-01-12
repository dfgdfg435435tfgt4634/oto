import GalleryBeforeAfter from '@/components/GalleryBeforeAfter';
import FadeIn from '@/components/FadeIn';
import { getTranslations } from 'next-intl/server';
import { supabase } from '@/lib/supabase';

interface GalleryItem {
  id: number;
  created_at: string;
  title: string;
  description: string;
  before_image_url: string;
  after_image_url: string;
}

// Helper to fetch data
async function getGalleryItems(): Promise<GalleryItem[]> {
    const { data, error } = await supabase
        .from('gallery_items')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching gallery items:', error);
        return [];
    }
    return (data as GalleryItem[]) || [];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'GalleryPage' });

    return {
        title: t('title'),
        description: t('description'),
    };
}

export default async function GalleryPage() {
    const t = await getTranslations('GalleryPage');
    const galleryItems = await getGalleryItems();

    return (
        <>
            <section style={{
                background: 'var(--color-dark)',
                color: 'var(--color-white)',
                padding: '6rem 0 3rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <FadeIn direction="up">
                        <h1 style={{ fontSize: '3rem', color: 'var(--color-gold-base)', marginBottom: '1rem' }}>{t('hero.title')}</h1>
                        <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-light)' }}>
                            {t('hero.desc')}
                        </p>
                    </FadeIn>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    {galleryItems.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '3rem' }}>
                            <p>Henüz galeriye görsel eklenmemiş.</p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 gap-8">
                            {galleryItems.map((work, index) => (
                                <FadeIn key={work.id} delay={index * 0.1} fullWidth>
                                    <div style={{ marginBottom: '2rem' }}>
                                        <GalleryBeforeAfter
                                            beforeSrc={work.before_image_url}
                                            afterSrc={work.after_image_url}
                                            alt={work.title}
                                        />
                                        <div style={{ marginTop: '1.5rem', background: 'var(--color-white)', padding: '1.5rem', borderRadius: 'var(--radius-md)', borderTop: '4px solid var(--color-gold-base)' }}>
                                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{work.title}</h3>
                                            <p style={{ color: 'var(--color-text-muted)' }}>{work.description}</p>
                                        </div>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
