import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GalleryClient, { type GalleryCardItem } from '@/components/GalleryClient';
import { extractSelectValue, getGalleryData } from '@/lib/wordpress';

export const metadata: Metadata = {
    title: 'Galerie Photos',
    description: "Revivez en images les moments forts de la Paroisse Jésus Miséricordieux d'Amadahomé et l'avancement du chantier de construction.",
};

const CATEGORY_LABELS: Record<string, string> = {
    construction: 'Construction',
    evenements: 'Événements',
    jeunesse: 'Jeunesse',
    liturgie: 'Liturgie',
};

function normalizeCategoryKey(raw: string): string {
    const cleaned = raw
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
    if (cleaned in CATEGORY_LABELS) return cleaned;
    return 'evenements';
}

export default async function GalleryPage() {
    const wpGallery = await getGalleryData(60);

    const items: GalleryCardItem[] = wpGallery.length > 0
        ? wpGallery.map((item, i) => {
            const rawCategory = extractSelectValue(item.galleryDetails?.galleryCategory);
            const categoryKey = normalizeCategoryKey(rawCategory || 'construction');
            return {
                id: `${item.title}-${i}`,
                title: item.title,
                categoryKey,
                categoryLabel: CATEGORY_LABELS[categoryKey] || rawCategory || 'Paroisse',
                imageUrl: item.featuredImage?.node?.sourceUrl || undefined,
                alt: item.featuredImage?.node?.altText || item.title,
            };
        })
        : [
            {
                id: 'fallback-construction-1',
                title: "Avancement de la nouvelle église d'Amadahomé",
                categoryKey: 'construction',
                categoryLabel: 'Construction',
                imageUrl: '/hero-church.png',
                alt: "Chantier de construction de l'église Paroisse Jésus Miséricordieux d'Amadahomé",
            },
            {
                id: 'fallback-liturgie-1',
                title: "Dévotion à la Divine Miséricorde & Adoration",
                categoryKey: 'liturgie',
                categoryLabel: 'Liturgie',
                imageUrl: '/divine-mercy-rays.jpg',
                alt: "Rayons de la Divine Miséricorde — Paroisse Jésus Miséricordieux d'Amadahomé",
            },
        ];

    return (
        <main className="min-h-screen bg-white text-slate-900">
            <Header />
            <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-slate-950 via-mercy-blue to-deep-red/90 text-white">
                <div className="container mx-auto px-4 text-center">
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-gold-light mb-3">
                        Mémoire en Images · PJMA
                    </span>
                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight">
                        Galerie <span className="text-gold-light italic">Photos</span>
                    </h1>
                    <p className="text-base sm:text-xl max-w-2xl mx-auto text-slate-200">
                        Revivez en images les moments forts de notre vie paroissiale, nos célébrations liturgiques et l&apos;avancement du chantier.
                    </p>
                </div>
            </section>

            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4">
                    <GalleryClient items={items} />
                </div>
            </section>
            <Footer />
        </main>
    );
}
