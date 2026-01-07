import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'İletişim | ARK Auto Garage',
    description: 'Randevu almak veya fiyat teklifi istemek için bilgilerimiz. Maslak Oto Sanayi Sitesi.',
};

export default function IletisimLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
