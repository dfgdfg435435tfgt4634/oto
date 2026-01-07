
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://www.arkautogarage.com'; // Domain to be updated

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
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: route === '' ? 1 : 0.8,
        // Adding image to sitemap for main pages (example)
        images: route === '/galeri' ? [
           'https://images.unsplash.com/photo-1616400619175-5beda3a17896', // Example
           // Ideally we would fetch these from DB or define them
        ] : undefined
    }));

    return routes;
}
