import { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabase';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://www.arkautogarage.com';

    // Fetch gallery items for image sitemap
    const { data: galleryItems } = await supabase
        .from('gallery_items')
        .select('before_image_url, after_image_url, title');

    const galleryImages = galleryItems?.flatMap(item => [
        item.before_image_url,
        item.after_image_url
    ]).filter(Boolean) as string[] || [];

    // Main pages
    const routes = [
        '',
        '/hizmetler',
        '/galeri',
        '/hakkimizda',
        '/iletisim',
        '/gizlilik-politikasi',
        '/kvkk',
        '/kullanim-sartlari',
    ].map((route) => {
        const isGallery = route === '/galeri';
        return {
            url: `${baseUrl}${route}`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: route === '' ? 1 : 0.8,
            // Attach all gallery images to the gallery page entry
            // Google recommends up to 1,000 images per page in sitemaps
            images: isGallery ? galleryImages : undefined
        };
    });

    return routes;
}
