'use client';

import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useTranslations } from 'next-intl';

const ContactForm = () => {
    const t = useTranslations('ContactPage.form');
    const [formData, setFormData] = useState({
        name: '',
        subject: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Create WhatsApp message
        const whatsappMessage = `Merhaba, ben ${formData.name}.%0A%0AKonu: ${formData.subject}%0A%0AMesaj: ${formData.message}`;

        // Redirect to WhatsApp
        window.open(`https://wa.me/905555555555?text=${whatsappMessage}`, '_blank');
    };

    const inputStyle = {
        width: '100%',
        padding: '1rem',
        border: '1px solid #ddd',
        borderRadius: 'var(--radius-sm)',
        fontSize: '1rem',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        outline: 'none'
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
                <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#000' }}>
                    {t('nameLabel')}
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={t('namePlaceholder')}
                    style={inputStyle}
                />
            </div>

            <div>
                <label htmlFor="subject" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#000' }}>
                    {t('subjectLabel')}
                </label>
                <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    style={{ ...inputStyle, cursor: 'pointer' }}
                >
                    <option value="">{t('subjectPlaceholder')}</option>
                    <option value="Oto Boya">{t('subjectOptions.otoBoya')}</option>
                    <option value="Kaporta Onarımı">{t('subjectOptions.kaporta')}</option>
                    <option value="Boyasız Göçük Düzeltme">{t('subjectOptions.pdr')}</option>
                    <option value="Pasta Cila / Seramik">{t('subjectOptions.pastaCila')}</option>
                    <option value="Sigorta Hasar">{t('subjectOptions.sigorta')}</option>
                    <option value="Diğer">{t('subjectOptions.diger')}</option>
                </select>
            </div>

            <div>
                <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#000' }}>
                    {t('messageLabel')}
                </label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder={t('messagePlaceholder')}
                    style={{ ...inputStyle, resize: 'vertical' }}
                />
            </div>

            <button
                type="submit"
                className="btn"
                style={{
                    padding: '1rem 2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    background: '#25D366',
                    color: 'white',
                    border: 'none',
                    fontSize: '1rem',
                    fontWeight: 600
                }}
            >
                <FaWhatsapp style={{ fontSize: '1.25rem' }} /> {t('submitButton')}
            </button>

            <p style={{ fontSize: '0.85rem', color: '#D1D5DB', textAlign: 'center' }}>
                {t('note')}
            </p>
        </form>
    );
};

export default ContactForm;
