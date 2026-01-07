'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';

interface GalleryBeforeAfterProps {
    beforeSrc: string;
    afterSrc: string;
    alt?: string;
}

const GalleryBeforeAfter = ({ beforeSrc, afterSrc }: GalleryBeforeAfterProps) => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [activeImage, setActiveImage] = useState<'before' | 'after' | null>(null);
    const [zoomLevel, setZoomLevel] = useState(1);
    const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    const openLightbox = (type: 'before' | 'after') => {
        setActiveImage(type);
        setZoomLevel(1);
        setPanPosition({ x: 0, y: 0 });
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setActiveImage(null);
        setZoomLevel(1);
        setPanPosition({ x: 0, y: 0 });
        document.body.style.overflow = 'auto';
    };

    const switchImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setActiveImage(prev => prev === 'before' ? 'after' : 'before');
        setZoomLevel(1);
        setPanPosition({ x: 0, y: 0 });
    };

    const handleZoom = (e: React.MouseEvent, delta: number) => {
        e.stopPropagation();
        setZoomLevel(prev => Math.max(1, Math.min(4, prev + delta)));
    };

    // Pan Logic
    const handleMouseDown = (e: React.MouseEvent) => {
        if (zoomLevel > 1) {
            setIsDragging(true);
            setDragStart({ x: e.clientX - panPosition.x, y: e.clientY - panPosition.y });
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging && zoomLevel > 1) {
            e.preventDefault();
            setPanPosition({
                x: e.clientX - dragStart.x,
                y: e.clientY - dragStart.y
            });
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    // Touch Support for Pan
    const handleTouchStart = (e: React.TouchEvent) => {
        if (zoomLevel > 1) {
            setIsDragging(true);
            const touch = e.touches[0];
            setDragStart({ x: touch.clientX - panPosition.x, y: touch.clientY - panPosition.y });
        }
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (isDragging && zoomLevel > 1) {
            // Prevent default to stop scrolling while panning
            // Note: In React, sometimes e.preventDefault() in passive listeners is problematic,
            // but for a modal overlay with overflow hidden it is often needed.
            setPanPosition({
                x: e.touches[0].clientX - dragStart.x,
                y: e.touches[0].clientY - dragStart.y
            });
        }
    };

    const handleTouchEnd = () => {
        setIsDragging(false);
    };

    const handleMove = useCallback((event: React.MouseEvent | React.TouchEvent) => {
        if (!containerRef.current) return;

        const containerRect = containerRef.current.getBoundingClientRect();
        let clientX;

        if ('touches' in event) {
            clientX = event.touches[0].clientX;
        } else {
            clientX = (event as React.MouseEvent).clientX;
        }

        const positionX = clientX - containerRect.left;
        const width = containerRect.width;
        const percentage = Math.max(0, Math.min(100, (positionX / width) * 100));

        setSliderPosition(percentage);
    }, []);

    // Width handling to avoid ref access during render
    const [containerWidth, setContainerWidth] = useState<number | null>(null);

    useEffect(() => {
        if (containerRef.current) {
            const updateWidth = () => {
                if (containerRef.current) {
                    setContainerWidth(containerRef.current.clientWidth);
                }
            };

            updateWidth();
            window.addEventListener('resize', updateWidth);
            return () => window.removeEventListener('resize', updateWidth);
        }
    }, []);

    return (
        <div
            ref={containerRef}
            className="before-after-container"
            style={{
                position: 'relative',
                width: '100%',
                paddingBottom: '66.66%', // 3:2 Aspect Ratio
                overflow: 'hidden',
                borderRadius: 'var(--radius-md)',
                cursor: 'ew-resize',
                userSelect: 'none',
                WebkitUserSelect: 'none',
                touchAction: 'none'
            }}
            onMouseMove={handleMove}
            onTouchMove={handleMove}
        >
            {/* After Image (Background) */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                <div style={{ width: '100%', height: '100%', background: 'url(' + afterSrc + ') center/cover no-repeat' }}></div>
            </div>

            {/* Before Image (Clipped) */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: `${sliderPosition}%`,
                height: '100%',
                overflow: 'hidden',
                borderRight: '2px solid var(--color-white)'
            }}>
                <div style={{ width: '100vw', maxWidth: 'var(--container-width)', height: '100%' }}>
                    <div style={{
                        width: containerWidth ? `${containerWidth}px` : '100%',
                        height: '100%',
                        background: 'url(' + beforeSrc + ') center/cover no-repeat'
                    }}></div>
                </div>
            </div>

            {/* Labels */}
            <span style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                background: 'rgba(0,0,0,0.6)',
                color: '#fff',
                padding: '0.25rem 0.75rem',
                borderRadius: '4px',
                fontSize: '0.8rem',
                zIndex: 10
            }}>ÖNCESİ</span>
            <span style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'rgba(0,0,0,0.6)',
                color: '#fff',
                padding: '0.25rem 0.75rem',
                borderRadius: '4px',
                fontSize: '0.8rem',
                zIndex: 10
            }}>SONRASI</span>

            {/* Slider Handle */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: `${sliderPosition}%`,
                transform: 'translate(-50%, -50%)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'var(--color-gold-base)',
                border: '3px solid white',
                boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
                zIndex: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <svg fill="white" width="20" height="20" viewBox="0 0 24 24"><path d="M18 12l-5-5v10l5-5zm-12 0l5 5v-10l-5 5z" /></svg>
            </div>

            {/* Expand Buttons */}
            <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', zIndex: 25 }}>
                <button
                    onClick={(e) => { e.stopPropagation(); openLightbox('before'); }}
                    onTouchStart={(e) => { e.stopPropagation(); }}
                    title="Öncesini Büyüt"
                    style={{
                        background: 'rgba(0,0,0,0.7)',
                        color: 'white',
                        border: '1px solid rgba(255,255,255,0.3)',
                        padding: '0.5rem',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '36px',
                        height: '36px',
                        transition: 'transform 0.2s, background 0.2s'
                    }}
                >
                    <svg fill="currentColor" width="18" height="18" viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" /></svg>
                </button>
            </div>

            <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', zIndex: 25 }}>
                <button
                    onClick={(e) => { e.stopPropagation(); openLightbox('after'); }}
                    onTouchStart={(e) => { e.stopPropagation(); }}
                    title="Sonrasını Büyüt"
                    style={{
                        background: 'rgba(0,0,0,0.7)',
                        color: 'white',
                        border: '1px solid rgba(255,255,255,0.3)',
                        padding: '0.5rem',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '36px',
                        height: '36px',
                        transition: 'transform 0.2s, background 0.2s'
                    }}
                >
                    <svg fill="currentColor" width="18" height="18" viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" /></svg>
                </button>
            </div>

            {/* Lightbox Modal */}
            {activeImage && (
                <div
                    onClick={closeLightbox}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    onMouseMove={handleMouseMove}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0,0,0,0.95)',
                        zIndex: 99999,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0',
                        backdropFilter: 'blur(5px)'
                    }}
                >
                    {/* Controls Toolbar */}
                    <div style={{
                        position: 'absolute',
                        top: '20px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        gap: '1rem',
                        zIndex: 100001,
                        background: 'rgba(255,255,255,0.1)',
                        padding: '0.5rem 1rem',
                        borderRadius: '2rem',
                        backdropFilter: 'blur(10px)'
                    }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button onClick={(e) => handleZoom(e, -0.5)} style={{ color: 'white', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>−</button>
                        <span style={{ color: 'white', minWidth: '40px', textAlign: 'center' }}>{Math.round(zoomLevel * 100)}%</span>
                        <button onClick={(e) => handleZoom(e, 0.5)} style={{ color: 'white', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>+</button>
                    </div>

                    <div
                        style={{
                            position: 'relative',
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default',
                            overflow: 'hidden',
                            touchAction: 'none'
                        }}
                        onMouseDown={handleMouseDown}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={activeImage === 'before' ? beforeSrc : afterSrc}
                            alt="Full View"
                            fill
                            style={{
                                objectFit: 'contain',
                                transform: `scale(${zoomLevel}) translate(${panPosition.x / zoomLevel}px, ${panPosition.y / zoomLevel}px)`,
                                transition: isDragging ? 'none' : 'transform 0.2s cubic-bezier(0.2, 0, 0.2, 1)'
                            }}
                            draggable={false}
                            quality={100}
                        />

                        {/* Navigation Arrow */}
                        <button
                            onClick={switchImage}
                            onTouchStart={(e) => e.stopPropagation()}
                            style={{
                                position: 'absolute',
                                top: '50%',
                                right: activeImage === 'before' ? '20px' : 'auto',
                                left: activeImage === 'after' ? '20px' : 'auto',
                                transform: 'translateY(-50%)',
                                background: 'rgba(255,255,255,0.1)',
                                color: 'white',
                                border: 'none',
                                width: '50px',
                                height: '50px',
                                borderRadius: '50%',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'background 0.2s',
                                zIndex: 100002
                            }}
                        >
                            {activeImage === 'before' ? (
                                <svg fill="currentColor" width="24" height="24" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" /></svg>
                            ) : (
                                <svg fill="currentColor" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" /></svg>
                            )}
                        </button>

                        {/* Label Badge */}
                        <div style={{
                            position: 'absolute',
                            bottom: '30px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: activeImage === 'before' ? 'var(--color-dark)' : 'var(--color-gold-base)',
                            color: activeImage === 'before' ? 'white' : 'black',
                            padding: '0.5rem 1.5rem',
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            zIndex: 100000,
                            boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                        }}>
                            {activeImage === 'before' ? 'ÖNCESİ' : 'SONRASI'}
                        </div>
                    </div>

                    <button
                        onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
                        style={{
                            position: 'absolute',
                            top: '20px',
                            right: '25px',
                            background: 'rgba(0,0,0,0.5)',
                            border: 'none',
                            color: 'white',
                            fontSize: '2rem',
                            cursor: 'pointer',
                            borderRadius: '50%',
                            width: '44px',
                            height: '44px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 100002
                        }}
                    >
                        &times;
                    </button>
                </div>
            )}
        </div>
    );
};

export default GalleryBeforeAfter;
