'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import imageCompression from 'browser-image-compression';

export default function AddItemPage() {
    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const [beforeFile, setBeforeFile] = useState<File | null>(null);
    const [afterFile, setAfterFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, type: 'before' | 'after') => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];

            // Basic compression/conversion options
            const options = {
                maxSizeMB: 1,
                maxWidthOrHeight: 1920,
                useWebWorker: true,
                fileType: 'image/webp'
            };

            try {
                const compressedFile = await imageCompression(file, options);
                if (type === 'before') setBeforeFile(compressedFile);
                else setAfterFile(compressedFile);
            } catch (error) {
                console.error('Image compression error:', error);
                alert('Görsel işlenirken hata oluştu.');
            }
        }
    };

    const uploadImage = async (file: File) => {
        const fileExt = 'webp';
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error } = await supabase.storage
            .from('gallery-images')
            .upload(filePath, file);

        if (error) throw error;

        const { data: { publicUrl } } = supabase.storage
            .from('gallery-images')
            .getPublicUrl(filePath);

        return publicUrl;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!beforeFile || !afterFile) {
            alert('Lütfen her iki görseli de yükleyin.');
            return;
        }

        setLoading(true);

        try {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                alert('Oturumunuz sonlanmış.');
                router.push('/k5s2-yonetim-paneli/login');
                return;
            }

            const beforeUrl = await uploadImage(beforeFile);
            const afterUrl = await uploadImage(afterFile);

            const { error } = await supabase
                .from('gallery_items')
                .insert({
                    title,
                    description: desc,
                    before_image_url: beforeUrl,
                    after_image_url: afterUrl
                });

            if (error) throw error;

            router.push('/k5s2-yonetim-paneli');
        } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : 'Bilinmeyen bir hata oluştu';
            alert('Hata: ' + errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
            <h1 style={{ marginBottom: '2rem' }}>Yeni Çalışma Ekle</h1>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Başlık</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }}
                        required
                    />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Açıklama</label>
                    <textarea
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                        rows={4}
                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }}
                        required
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Öncesi (Fotoğraf)</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, 'before')}
                            style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                            required
                        />
                        {beforeFile && <p style={{ fontSize: '0.8rem', color: 'green', marginTop: '0.25rem' }}>✓ Seçildi ({beforeFile.size / 1024 > 1024 ? (beforeFile.size / 1024 / 1024).toFixed(2) + ' MB' : (beforeFile.size / 1024).toFixed(0) + ' KB'})</p>}
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Sonrası (Fotoğraf)</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, 'after')}
                            style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                            required
                        />
                        {afterFile && <p style={{ fontSize: '0.8rem', color: 'green', marginTop: '0.25rem' }}>✓ Seçildi ({afterFile.size / 1024 > 1024 ? (afterFile.size / 1024 / 1024).toFixed(2) + ' MB' : (afterFile.size / 1024).toFixed(0) + ' KB'})</p>}
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button
                        type="button"
                        onClick={() => router.back()}
                        style={{
                            padding: '0.75rem 1.5rem',
                            background: '#e5e7eb',
                            color: 'black',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        İptal
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            flex: 1,
                            padding: '0.75rem',
                            background: loading ? '#9ca3af' : 'var(--color-gold-base, #D6B36D)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            cursor: loading ? 'not-allowed' : 'pointer'
                        }}
                    >
                        {loading ? 'Yükleniyor...' : 'Kaydet'}
                    </button>
                </div>
            </form>
        </div>
    );
}
