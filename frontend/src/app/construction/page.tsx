import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DonationProgress from '@/components/DonationProgress';
import ConstructionProgress from '@/components/ConstructionProgress';
import GalleryGrid from '@/components/GalleryGrid';
import {
    extractSelectValue,
    FALLBACK_CONSTRUCTION_STATS,
    getConstructionData,
    getGalleryData,
    normalizeStageStatus,
} from '@/lib/wordpress';

export const metadata: Metadata = {
    title: 'Projet de Construction',
    description: "Suivez l'avancement du chantier de construction de la nouvelle église de la Paroisse Jésus Miséricordieux d'Amadahomé (4000 places).",
};

const isDev = process.env.NODE_ENV === 'development';

export default async function ConstructionPage() {
    const [wpData, wpGallery] = await Promise.all([
        getConstructionData(),
        getGalleryData(20),
    ]);

    const stats = {
        totalBudget: Number(wpData?.constructionStats?.totalBudget) || FALLBACK_CONSTRUCTION_STATS.totalBudget,
        amountCollected: Number(wpData?.constructionStats?.amountCollected) || FALLBACK_CONSTRUCTION_STATS.amountCollected,
    };

    const stages = [
        {
            name: "Fondations & Sous-sol",
            status: normalizeStageStatus(wpData?.constructionDetails?.foundationStatus, "completed"),
        },
        {
            name: "Murs & Structure",
            status: normalizeStageStatus(wpData?.constructionDetails?.wallsStatus, "in_progress"),
        },
        {
            name: "Charpente & Toiture",
            status: normalizeStageStatus(wpData?.constructionDetails?.roofStatus, "pending"),
        },
        {
            name: "Aménagements Intérieurs",
            status: normalizeStageStatus(wpData?.constructionDetails?.interiorStatus, "pending"),
        },
    ];

    const constructionPhotos = wpGallery
        .filter((item) => {
            const cat = extractSelectValue(item.galleryDetails?.galleryCategory).toLowerCase();
            return cat === 'construction' && Boolean(item.featuredImage?.node?.sourceUrl);
        })
        .map((item) => ({
            url: item.featuredImage!.node!.sourceUrl!,
            alt: item.featuredImage?.node?.altText || item.title,
            caption: item.title,
        }));

    const galleryImages = constructionPhotos.length > 0
        ? constructionPhotos.slice(0, 5)
        : [
            { url: "/hero-church.png", alt: "Vue d'ensemble du chantier de la nouvelle église", caption: "Avancement de la structure principale" },
        ];

    return (
        <main className="min-h-screen bg-white text-slate-900">
            <Header />

            {isDev && (
                <div className={`p-2 text-center text-xs font-bold uppercase tracking-widest ${wpData ? 'bg-green-100 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                    {wpData
                        ? '● Mode Dev — Liaison WordPress Active'
                        : '● Mode Dev — WordPress non détecté (données de démonstration affichées)'}
                </div>
            )}

            {/* Hero Header */}
            <section className="bg-gradient-to-br from-slate-950 via-mercy-blue to-deep-red/90 text-white py-16 sm:py-20 md:py-24 relative overflow-hidden">
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage:
                            'linear-gradient(to right, rgba(212,175,55,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.4) 1px, transparent 1px)',
                        backgroundSize: '36px 36px',
                    }}
                ></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-gold-light mb-3">
                        Bâtissons Ensemble la Maison de Dieu · PJMA
                    </span>
                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight">
                        Le Projet de <span className="text-gold-light italic">Construction</span>
                    </h1>
                    <p className="text-base sm:text-xl max-w-3xl mx-auto text-slate-200">
                        Établir un lieu de culte digne pour accueillir plus de 4&nbsp;000 fidèles
                        au cœur de notre paroisse à Amadahomé.
                    </p>
                </div>
            </section>

            {/* Description & Financials */}
            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
                        <div>
                            <div className="mb-8 border-b-4 border-gold inline-block pb-2">
                                <h2 className="text-3xl font-bold text-slate-800">Vision du Projet</h2>
                            </div>

                            <div className="prose prose-lg text-gray-600 space-y-6">
                                <p>
                                    Depuis plusieurs années, notre communauté grandit et notre église actuelle ne suffit plus à accueillir
                                    dignement tous les fidèles lors des célébrations dominicales et des grands événements liturgiques.
                                </p>
                                <p>
                                    Le nouveau projet comprend une nef principale spacieuse, une mezzanine, un sous-sol pour les activités
                                    paroissiales et des espaces administratifs modernes.
                                    <strong> Capacité totale : plus de 4000 places.</strong>
                                </p>
                                <p>
                                    C&apos;est un défi immense que nous relevons ensemble, pierre après pierre, grâce à votre foi et votre générosité.
                                </p>
                            </div>

                            <div className="mt-12 p-8 bg-soft-blue/15 rounded-3xl border-2 border-soft-blue/30">
                                <h4 className="text-xl font-bold text-deep-red mb-4">Comment contribuer ?</h4>
                                <ul className="space-y-4 font-medium text-slate-700">
                                    <li className="flex items-center">✅ Dons en espèces au secrétariat</li>
                                    <li className="flex items-center">✅ Transferts Mobiles (T-Money / Flooz)</li>
                                    <li className="flex items-center">✅ Virements bancaires (RIB disponible)</li>
                                    <li className="flex items-center">✅ Engagement mensuel (Fiche de donateur)</li>
                                </ul>
                            </div>
                        </div>

                        <div>
                            <DonationProgress total={stats.totalBudget} collected={stats.amountCollected} />

                            <div className="mt-8 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                                <h4 className="font-bold text-slate-800 mb-4 uppercase text-sm tracking-widest text-center">
                                    Transparence Financière
                                </h4>
                                <p className="text-xs text-gray-600 text-center mb-6 italic">
                                    Chaque franc collecté est investi dans les matériaux et la main-d&apos;œuvre.
                                    Des rapports financiers détaillés sont publiés régulièrement et affichés au tableau d&apos;information.
                                </p>
                                <Link
                                    href="/financial-reports"
                                    className="block text-center text-sm font-bold text-deep-red hover:text-gold transition-colors underline underline-offset-4"
                                >
                                    Consulter les rapports financiers →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Progress Stages */}
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-4">
                    <ConstructionProgress stages={stages} />
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-16 text-slate-800 uppercase tracking-widest">
                        Le Chantier en <span className="text-gold">Photos</span>
                    </h2>
                    <GalleryGrid images={galleryImages} />
                    <div className="mt-12 text-center">
                        <Link
                            href="/gallery"
                            className="bg-deep-red text-white px-10 py-4 rounded-full font-bold hover:bg-slate-800 transition-all inline-block shadow-lg"
                        >
                            Voir toutes les photos du chantier
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 sm:py-20 md:py-24 bg-gold text-white text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl sm:text-4xl font-black mb-6 sm:mb-8 uppercase">Prêt à devenir bâtisseur ?</h2>
                    <p className="text-base sm:text-xl mb-8 sm:mb-12 max-w-2xl mx-auto opacity-95">
                        Votre don, quelle que soit sa taille, contribuera à l&apos;achèvement de cette œuvre pour les générations futures.
                    </p>
                    <Link
                        href="/donate"
                        className="inline-block bg-white text-deep-red px-8 sm:px-12 py-4 sm:py-5 rounded-full font-black text-base sm:text-xl hover:bg-slate-900 hover:text-white transition-all shadow-2xl uppercase"
                    >
                        Faire mon don maintenant
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
