'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface GalleryItem {
    id: number;
    title: string;
    description: string;
    before_image_url: string;
    after_image_url: string;
    created_at: string;
}

export default function DashboardPage() {
    const [items, setItems] = useState<GalleryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push('/k5s2-yonetim-paneli/login');
                return;
            }
            fetchItems();
        };
        checkUser();
    }, [router]);

    const fetchItems = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('gallery_items')
            .select('*')
            .order('created_at', { ascending: false });

        if (!error && data) {
            setItems(data);
        }
        setLoading(false);
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Bu öğeyi silmek istediğinize emin misiniz?')) return;

        const { error } = await supabase
            .from('gallery_items')
            .delete()
            .eq('id', id);

        if (error) {
            alert('Silme işlemi başarısız: ' + error.message);
        } else {
            setItems(items.filter(item => item.id !== id));
        }
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/k5s2-yonetim-paneli/login');
    };

    if (loading) {
        return <div style={{ padding: '2rem', textAlign: 'center' }}>Yükleniyor...</div>;
    }

    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem' }}>Galeri Yönetim Paneli</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link
                        href="/k5s2-yonetim-paneli/ekle"
                        style={{
                            padding: '0.75rem 1.5rem',
                            background: '#2563eb',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '4px',
                            fontWeight: 'bold'
                        }}
                    >
                        + Yeni Ekle
                    </Link>
                    <button
                        onClick={handleLogout}
                        style={{
                            padding: '0.75rem 1.5rem',
                            background: '#dc2626',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Çıkış
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                {items.length === 0 ? (
                    <p>Henüz içerik eklenmemiş.</p>
                ) : (
                    items.map(item => (
                        <div key={item.id} style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', background: 'white' }}>
                            <div style={{ height: '200px', position: 'relative', display: 'flex' }}>
                                <div style={{ flex: 1, background: `url(${item.before_image_url}) center/cover` }} />
                                <div style={{ flex: 1, background: `url(${item.after_image_url}) center/cover`, borderLeft: '2px solid white' }} />
                            </div>
                            <div style={{ padding: '1rem' }}>
                                <h3 style={{ margin: '0 0 0.5rem 0' }}>{item.title}</h3>
                                <p style={{ fontSize: '0.875rem', color: '#666', marginBottom: '1rem' }}>{item.description}</p>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    style={{
                                        width: '100%',
                                        padding: '0.5rem',
                                        background: '#fee2e2',
                                        color: '#991b1b',
                                        border: '1px solid #fecaca',
                                        borderRadius: '4px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Sil
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
