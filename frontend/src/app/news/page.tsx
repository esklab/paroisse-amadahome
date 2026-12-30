import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NewsCard from '@/components/NewsCard';
import {
    FALLBACK_NEWS,
    formatFrenchDate,
    getAllNews,
    stripHtml,
} from '@/lib/wordpress';

export const metadata: Metadata = {
    title: 'Actualités',
    description: "Toutes les actualités, annonces et nouvelles du chantier de la Paroisse Jésus Miséricordieux d'Amadahomé.",
};

export default async function NewsPage() {
    const wpNews = await getAllNews(24);

    const news = wpNews.length > 0
        ? wpNews.map((item) => ({
            title: item.title,
            excerpt: stripHtml(item.excerpt),
            date: formatFrenchDate(item.date),
            slug: item.slug,
            image: item.featuredImage?.node?.sourceUrl || undefined,
        }))
        : FALLBACK_NEWS;

    return (
        <main className="min-h-screen bg-ivory text-slate-900">
            <Header />
            <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-slate-950 via-mercy-blue to-deep-red/90 text-white">
                <div className="container mx-auto px-4 text-center">
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-gold-light mb-3">
                        Vie Paroissiale · PJMA
                    </span>
                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight">
                        Toute l&apos;<span className="text-gold-light italic">Actualité</span>
                    </h1>
                    <p className="text-base sm:text-xl max-w-2xl mx-auto text-slate-200">
                        Restez informé des temps forts spirituels, projets, célébrations et de la vie de notre communauté à Amadahomé.
                    </p>
                </div>
            </section>

            <section className="py-12 sm:py-16 md:py-20 bg-ivory">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
                        {news.map((item) => (
                            <NewsCard key={item.slug} {...item} />
                        ))}
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
