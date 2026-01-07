import Link from 'next/link';

export default function NotFound() {
    return (
        <section style={{
            minHeight: 'calc(100vh - var(--header-height) - 200px)',
            marginTop: 'var(--header-height)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '4rem 1rem',
            background: 'var(--color-light)'
        }}>
            <h1 style={{
                fontSize: '8rem',
                fontWeight: 800,
                color: 'var(--color-gold-base)',
                lineHeight: 1,
                marginBottom: '1rem'
            }}>
                404
            </h1>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--color-dark)' }}>
                Sayfa Bulunamadı
            </h2>
            <p style={{ color: '#D1D5DB', marginBottom: '2rem', maxWidth: '400px' }}>
                Aradığınız sayfa taşınmış, silinmiş veya hiç var olmamış olabilir.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link href="/" className="btn btn-primary">
                    Ana Sayfaya Dön
                </Link>
                <Link href="/iletisim" className="btn btn-secondary">
                    İletişime Geç
                </Link>
            </div>
        </section>
    );
}
