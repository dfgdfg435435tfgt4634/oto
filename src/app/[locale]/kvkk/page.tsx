import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'KVKK Aydınlatma Metni | ARK Auto Garage',
    description: '6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında aydınlatma metni.',
};

export default function KVKKPage() {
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
                        KVKK Aydınlatma Metni
                    </h1>
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div style={{ lineHeight: 1.8, color: '#000' }}>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>Veri Sorumlusu</h2>
                        <p>
                            <strong>ARK Auto Garage</strong><br />
                            Adres: Maslak Atatürk Oto Sanayi Sitesi, 2. Kısım 24. Sokak No: 1234, Sarıyer / İstanbul<br />
                            Telefon: +90 555 555 55 55<br />
                            E-posta: info@arkautogarage.com
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>İşlenen Kişisel Veriler</h2>
                        <p>Web sitemiz ve hizmetlerimiz kapsamında aşağıdaki kişisel veriler işlenmektedir:</p>
                        <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
                            <li><strong>Kimlik Bilgileri:</strong> Ad, soyad</li>
                            <li><strong>İletişim Bilgileri:</strong> Telefon numarası, e-posta adresi</li>
                            <li><strong>Araç Bilgileri:</strong> Plaka, marka, model (hizmet talepleri için)</li>
                            <li><strong>Dijital Veriler:</strong> IP adresi, çerez verileri</li>
                        </ul>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>İşleme Amaçları</h2>
                        <ul style={{ marginLeft: '1.5rem' }}>
                            <li>Hizmet taleplerinin değerlendirilmesi ve randevu oluşturulması</li>
                            <li>Fiyat teklifi hazırlanması</li>
                            <li>Müşteri iletişiminin sağlanması</li>
                            <li>Yasal yükümlülüklerin yerine getirilmesi</li>
                            <li>Hizmet kalitesinin artırılması</li>
                        </ul>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>Hukuki Sebepler</h2>
                        <p>Kişisel verileriniz aşağıdaki hukuki sebeplere dayanarak işlenmektedir:</p>
                        <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
                            <li>Sözleşmenin kurulması veya ifası</li>
                            <li>Hukuki yükümlülüklerin yerine getirilmesi</li>
                            <li>Meşru menfaatlerimiz</li>
                            <li>Açık rızanız (pazarlama amaçlı iletişim için)</li>
                        </ul>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>Veri Aktarımı</h2>
                        <p>
                            Kişisel verileriniz, yasal zorunluluklar ve iş ortaklıkları (sigorta şirketleri, ekspertiz firmaları)
                            kapsamında üçüncü taraflara aktarılabilir.
                        </p>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>Haklarınız (KVKK Madde 11)</h2>
                        <p>6698 sayılı Kanun kapsamında aşağıdaki haklara sahipsiniz:</p>
                        <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
                            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
                            <li>İşlenmişse buna ilişkin bilgi talep etme</li>
                            <li>İşlenme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenme</li>
                            <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri öğrenme</li>
                            <li>Eksik veya yanlış işlenmiş ise düzeltilmesini isteme</li>
                            <li>Silinmesini veya yok edilmesini isteme</li>
                            <li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme</li>
                            <li>Kanuna aykırı işleme sebebiyle zarara uğramanız halinde tazminat talep etme</li>
                        </ul>

                        <h2 style={{ marginBottom: '1rem', marginTop: '2rem' }}>Başvuru</h2>
                        <p>
                            Haklarınızı kullanmak için info@arkautogarage.com adresine e-posta gönderebilir
                            veya <Link href="/iletisim" style={{ color: 'var(--color-gold-shadow)' }}>iletişim formumuzu</Link> kullanabilirsiniz.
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
