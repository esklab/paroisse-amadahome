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
        <main className="min-h-screen bg-white text-slate-900">
            <Header />
            <section className="py-16 sm:py-20 md:py-24 bg-soft-blue/30 text-slate-800 border-b border-soft-blue/40">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 sm:mb-6 uppercase tracking-tight">
                        Toute l&apos;<span className="text-deep-red">Actualité</span>
                    </h1>
                    <p className="text-base sm:text-xl max-w-2xl mx-auto text-slate-600">
                        Restez informé des projets, célébrations et de la vie de notre communauté à Amadahomé.
                    </p>
                </div>
            </section>

            <section className="py-12 sm:py-16 md:py-20 bg-white">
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
