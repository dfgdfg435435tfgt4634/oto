import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Gizlilik Politikası | ARK Auto Garage',
    description: 'ARK Auto Garage gizlilik politikası ve kişisel verilerin korunması hakkında bilgi.',
};

export default function GizlilikPolitikasi() {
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
                        Gizlilik Politikası
                    </h1>
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div style={{ lineHeight: 1.8, color: '#000' }}>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>1. Genel Bilgilendirme</h2>
                        <p>
                            ARK Auto Garage olarak, kişisel verilerinizin güvenliği konusunda azami hassasiyet göstermekteyiz.
                            Bu gizlilik politikası, web sitemizi ziyaret ettiğinizde toplanan bilgilerin nasıl kullanıldığını açıklamaktadır.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>2. Toplanan Bilgiler</h2>
                        <p>Web sitemiz aşağıdaki bilgileri toplayabilir:</p>
                        <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
                            <li>İletişim formundan gönderilen ad, telefon, e-posta bilgileri</li>
                            <li>Çerezler aracılığıyla toplanan anonim kullanım verileri</li>
                            <li>IP adresi ve tarayıcı bilgileri</li>
                        </ul>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>3. Bilgilerin Kullanımı</h2>
                        <p>Toplanan bilgiler aşağıdaki amaçlarla kullanılır:</p>
                        <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
                            <li>Randevu ve teklif taleplerinize yanıt vermek</li>
                            <li>Hizmet kalitemizi iyileştirmek</li>
                            <li>Yasal yükümlülüklerimizi yerine getirmek</li>
                        </ul>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>4. Çerezler (Cookies)</h2>
                        <p>
                            Web sitemiz, kullanıcı deneyimini iyileştirmek için çerezler kullanmaktadır.
                            Tarayıcı ayarlarınızdan çerezleri devre dışı bırakabilirsiniz.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>5. Üçüncü Taraflarla Paylaşım</h2>
                        <p>
                            Kişisel verileriniz, yasal zorunluluklar dışında üçüncü taraflarla paylaşılmaz.
                            Google Analytics gibi analiz araçları anonim veri toplayabilir.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>6. Veri Güvenliği</h2>
                        <p>
                            Verilerinizi korumak için SSL şifreleme ve güvenli sunucu altyapısı kullanmaktayız.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>7. Haklarınız</h2>
                        <p>
                            KVKK kapsamında kişisel verilerinize erişim, düzeltme veya silme talep edebilirsiniz.
                            Başvurularınız için <a href="/iletisim" style={{ color: 'var(--color-gold-shadow)' }}>iletişim sayfamızı</a> ziyaret edin.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>8. İletişim</h2>
                        <p>
                            Gizlilik politikamız hakkında sorularınız için:<br />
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
