'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';

export interface GalleryCardItem {
    id: string;
    title: string;
    categoryKey: string;
    categoryLabel: string;
    imageUrl?: string;
    alt: string;
}

const CATEGORIES = [
    { key: 'all', label: 'Tout' },
    { key: 'construction', label: 'Construction' },
    { key: 'evenements', label: 'Événements' },
    { key: 'jeunesse', label: 'Jeunesse' },
    { key: 'liturgie', label: 'Liturgie' },
];

const PAGE_SIZE = 9;

interface GalleryClientProps {
    items: GalleryCardItem[];
}

export default function GalleryClient({ items }: GalleryClientProps) {
    const [activeCategory, setActiveCategory] = useState<string>('all');
    const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const filteredItems = useMemo(() => {
        if (activeCategory === 'all') return items;
        return items.filter((item) => item.categoryKey === activeCategory);
    }, [items, activeCategory]);

    const visibleItems = filteredItems.slice(0, visibleCount);
    const hasMore = visibleCount < filteredItems.length;

    const handleCategoryChange = (key: string) => {
        setActiveCategory(key);
        setVisibleCount(PAGE_SIZE);
        setLightboxIndex(null);
    };

    useEffect(() => {
        if (lightboxIndex === null) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setLightboxIndex(null);
            } else if (event.key === 'ArrowRight') {
                setLightboxIndex((prev) =>
                    prev === null ? null : (prev + 1) % filteredItems.length
                );
            } else if (event.key === 'ArrowLeft') {
                setLightboxIndex((prev) =>
                    prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
                );
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [lightboxIndex, filteredItems.length]);

    const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

    return (
        <div>
            {/* Category Filter Buttons */}
            <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 mb-10 sm:mb-12 justify-center">
                {CATEGORIES.map((cat) => {
                    const isSelected = activeCategory === cat.key;
                    return (
                        <button
                            type="button"
                            key={cat.key}
                            onClick={() => handleCategoryChange(cat.key)}
                            aria-pressed={isSelected}
                            className={`px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 rounded-full border-2 text-sm sm:text-base font-bold transition-all cursor-pointer ${
                                isSelected
                                    ? 'bg-deep-red text-white border-deep-red shadow-md'
                                    : 'border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                        >
                            {cat.label}
                        </button>
                    );
                })}
            </div>

            {/* Grid */}
            {visibleItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {visibleItems.map((item, idx) => (
                        <button
                            type="button"
                            key={item.id}
                            onClick={() => setLightboxIndex(idx)}
                            className="aspect-video bg-slate-100 rounded-2xl overflow-hidden group relative cursor-pointer border border-slate-200 text-left focus:outline-none focus:ring-2 focus:ring-gold"
                        >
                            {item.imageUrl ? (
                                <Image
                                    src={item.imageUrl}
                                    alt={item.alt}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 p-4 text-center">
                                    <span className="font-bold text-slate-500">{item.title}</span>
                                </div>
                            )}
                            <span className="text-[11px] font-bold uppercase text-deep-red absolute top-4 left-4 bg-white/95 px-3 py-1 rounded-full shadow-sm">
                                {item.categoryLabel}
                            </span>
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 opacity-95 group-hover:opacity-100 transition-opacity">
                                <p className="text-white font-bold line-clamp-1">{item.title}</p>
                            </div>
                        </button>
                    ))}
                </div>
            ) : (
                <div className="p-12 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-300 text-gray-500">
                    Aucune photo disponible dans cette catégorie pour le moment.
                </div>
            )}

            {/* Load More Button */}
            {hasMore && (
                <div className="mt-14 text-center">
                    <button
                        type="button"
                        onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                        className="bg-slate-800 text-white px-10 py-4 rounded-xl font-bold hover:bg-slate-700 transition-colors cursor-pointer shadow"
                    >
                        Charger plus d&apos;images ({filteredItems.length - visibleCount} restantes)
                    </button>
                </div>
            )}

            {/* Lightbox Modal */}
            {activePhoto && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={activePhoto.title}
                    onClick={() => setLightboxIndex(null)}
                    className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative max-w-5xl w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl"
                    >
                        <button
                            type="button"
                            onClick={() => setLightboxIndex(null)}
                            aria-label="Fermer"
                            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-gold hover:text-slate-900 font-bold flex items-center justify-center transition-colors cursor-pointer"
                        >
                            ✕
                        </button>

                        {filteredItems.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setLightboxIndex((prev) =>
                                            prev === null
                                                ? 0
                                                : (prev - 1 + filteredItems.length) % filteredItems.length
                                        )
                                    }
                                    aria-label="Image précédente"
                                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 text-white hover:bg-gold hover:text-slate-900 font-bold flex items-center justify-center transition-colors cursor-pointer"
                                >
                                    ‹
                                </button>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setLightboxIndex((prev) =>
                                            prev === null ? 0 : (prev + 1) % filteredItems.length
                                        )
                                    }
                                    aria-label="Image suivante"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 text-white hover:bg-gold hover:text-slate-900 font-bold flex items-center justify-center transition-colors cursor-pointer"
                                >
                                    ›
                                </button>
                            </>
                        )}

                        <div className="relative w-full aspect-video bg-black flex items-center justify-center">
                            {activePhoto.imageUrl ? (
                                <Image
                                    src={activePhoto.imageUrl}
                                    alt={activePhoto.alt}
                                    fill
                                    className="object-contain"
                                />
                            ) : (
                                <p className="text-gray-400">{activePhoto.title}</p>
                            )}
                        </div>
                        <div className="p-5 bg-slate-900 text-white flex items-center justify-between gap-4">
                            <div>
                                <p className="font-bold text-lg">{activePhoto.title}</p>
                                <span className="text-gold text-xs font-bold uppercase">
                                    {activePhoto.categoryLabel}
                                </span>
                            </div>
                            <span className="text-xs text-gray-400">
                                {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
