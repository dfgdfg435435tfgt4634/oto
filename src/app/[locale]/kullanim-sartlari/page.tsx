import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Kullanım Şartları | ARK Auto Garage',
    description: 'ARK Auto Garage web sitesi kullanım şartları ve koşulları.',
};

export default function KullanimSartlari() {
    return (
        <>
            <section style={{
                background: 'var(--color-dark)',
                color: 'var(--color-white)',
                padding: '6rem 0 3rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h1 style={{ fontSize: '2.5rem', color: 'var(--color-gold-base)', marginBottom: '1rem' }}>
                        Kullanım Şartları
                    </h1>
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div style={{ lineHeight: 1.8, color: '#000' }}>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>1. Kabul</h2>
                        <p>
                            Bu web sitesini kullanarak aşağıdaki şartları kabul etmiş sayılırsınız.
                            Şartları kabul etmiyorsanız siteyi kullanmayınız.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>2. Hizmet Tanımı</h2>
                        <p>
                            ARK Auto Garage, oto boya, kaporta onarımı ve ilgili otomotiv hizmetleri sunan bir işletmedir.
                            Web sitemiz, hizmetlerimiz hakkında bilgi vermek ve müşterilerimizle iletişim kurmak amacıyla hizmet vermektedir.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>3. Fikri Mülkiyet</h2>
                        <p>
                            Bu web sitesindeki tüm içerikler (metin, görsel, logo, tasarım) ARK Auto Garage&apos;a aittir.
                            İzinsiz kopyalanması, dağıtılması veya kullanılması yasaktır.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>4. Fiyatlandırma</h2>
                        <p>
                            Web sitesinde belirtilen fiyatlar bilgilendirme amaçlıdır ve değişiklik gösterebilir.
                            Kesin fiyat için mutlaka ekspertiz yaptırmanız gerekmektedir.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>5. Garanti</h2>
                        <p>
                            Yapılan işlemler için sunulan garanti koşulları, işlem türüne göre değişiklik gösterir.
                            Garanti detayları hizmet alımı sırasında yazılı olarak bildirilir.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>6. Sorumluluk Sınırı</h2>
                        <p>
                            Web sitemizdeki bilgilerin doğruluğu için azami özen gösterilmektedir, ancak hatalar olabilir.
                            Bu bilgilere dayanarak yapılan işlemlerden doğacak zararlardan sorumlu tutulamayız.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>7. Bağlantılar</h2>
                        <p>
                            Web sitemiz üçüncü taraf sitelerine bağlantılar içerebilir.
                            Bu sitelerin içeriğinden sorumlu değiliz.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>8. Değişiklikler</h2>
                        <p>
                            Bu kullanım şartlarını önceden haber vermeksizin değiştirme hakkımız saklıdır.
                            Güncel şartları düzenli olarak kontrol etmenizi öneririz.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>9. Uygulanacak Hukuk</h2>
                        <p>
                            Bu şartlar Türkiye Cumhuriyeti kanunlarına tabidir.
                            Uyuşmazlıklarda İstanbul Mahkemeleri ve İcra Daireleri yetkilidir.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>10. İletişim</h2>
                        <p>
                            Kullanım şartlarıyla ilgili sorularınız için:<br />
                            E-posta: info@arkautogarage.com<br />
                            Telefon: +90 555 555 55 55
                        </p>

                        <p style={{ marginTop: '2rem', color: '#D1D5DB', fontSize: '0.9rem' }}>
                            Son güncelleme: Ocak 2026
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}
