'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

interface GalleryImageItem {
    url: string;
    alt: string;
    caption?: string;
}

interface GalleryGridProps {
    images: GalleryImageItem[];
}

export default function GalleryGrid({ images }: GalleryGridProps) {
    const [selectedImage, setSelectedImage] = useState<GalleryImageItem | null>(null);

    useEffect(() => {
        if (!selectedImage) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSelectedImage(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selectedImage]);

    if (images.length === 0) {
        return (
            <div className="p-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-gray-500 italic">
                Aucune photo disponible pour le moment.
            </div>
        );
    }

    return (
        <>
            <div className={`grid grid-cols-1 sm:grid-cols-2 ${images.length === 1 ? 'lg:grid-cols-1 max-w-3xl mx-auto' : 'lg:grid-cols-4'} gap-4`}>
                {images.map((img, i) => (
                    <button
                        type="button"
                        key={`${img.url}-${i}`}
                        onClick={() => setSelectedImage(img)}
                        className={`relative overflow-hidden group cursor-pointer rounded-xl text-left focus:outline-none focus:ring-2 focus:ring-gold ${
                            images.length === 1
                                ? 'h-[360px] sm:h-[440px]'
                                : i % 3 === 0
                                    ? 'sm:col-span-2 sm:row-span-2 h-[400px]'
                                    : 'h-[200px]'
                        }`}
                    >
                        <Image
                            src={img.url}
                            alt={img.alt}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                            <span className="text-white font-bold uppercase tracking-widest border border-white px-4 py-2">
                                Voir
                            </span>
                            {img.caption && (
                                <span className="text-white/90 text-sm mt-3 font-medium">{img.caption}</span>
                            )}
                        </div>
                    </button>
                ))}
            </div>

            {selectedImage && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedImage.alt}
                    onClick={() => setSelectedImage(null)}
                    className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative max-w-5xl w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl"
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedImage(null)}
                            aria-label="Fermer l'aperçu"
                            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-gold hover:text-slate-900 font-bold flex items-center justify-center transition-colors"
                        >
                            ✕
                        </button>
                        <div className="relative w-full aspect-video bg-black">
                            <Image
                                src={selectedImage.url}
                                alt={selectedImage.alt}
                                fill
                                className="object-contain"
                            />
                        </div>
                        <div className="p-4 bg-slate-900 text-white">
                            <p className="font-bold">{selectedImage.caption || selectedImage.alt}</p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
