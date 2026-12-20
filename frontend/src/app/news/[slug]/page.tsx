import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
    FALLBACK_NEWS,
    formatFrenchDate,
    getNewsBySlug,
    stripHtml,
} from '@/lib/wordpress';

interface NewsDetailPageProps {
    params: Promise<{ slug: string }>;
}

async function resolveArticle(slug: string) {
    const wpArticle = await getNewsBySlug(slug);
    if (wpArticle) {
        return {
            title: wpArticle.title,
            date: formatFrenchDate(wpArticle.date),
            excerpt: stripHtml(wpArticle.excerpt),
            content: wpArticle.content || `<p>${stripHtml(wpArticle.excerpt)}</p>`,
            image: wpArticle.featuredImage?.node?.sourceUrl || undefined,
            imageAlt: wpArticle.featuredImage?.node?.altText || wpArticle.title,
        };
    }

    const fallback = FALLBACK_NEWS.find((item) => item.slug === slug);
    if (fallback) {
        return {
            title: fallback.title,
            date: fallback.date,
            excerpt: fallback.excerpt,
            content: fallback.content || `<p>${fallback.excerpt}</p>`,
            image: fallback.image,
            imageAlt: fallback.title,
        };
    }

    return null;
}

export async function generateMetadata({ params }: NewsDetailPageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = await resolveArticle(slug);

    if (!article) {
        return {
            title: 'Article introuvable',
        };
    }

    return {
        title: article.title,
        description: article.excerpt || `Actualité de la Paroisse Jésus Miséricordieux d'Amadahomé`,
    };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
    const { slug } = await params;
    const article = await resolveArticle(slug);

    if (!article) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white text-slate-900">
            <Header />

            <article className="py-16 md:py-24">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="mb-8">
                        <Link
                            href="/news"
                            className="inline-flex items-center text-sm font-bold text-deep-red hover:text-gold transition-colors"
                        >
                            ← Retour aux actualités
                        </Link>
                    </div>

                    <span className="inline-block text-xs font-bold text-gold uppercase tracking-widest mb-3">
                        {article.date}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-8">
                        {article.title}
                    </h1>

                    {article.image && (
                        <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-xl mb-12 bg-slate-100">
                            <Image
                                src={article.image}
                                alt={article.imageAlt}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    )}

                    <div
                        className="space-y-6 text-lg text-slate-700 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mt-8 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-slate-800 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-deep-red [&_a]:underline"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />

                    <div className="mt-16 pt-10 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6 bg-slate-50 p-8 rounded-2xl">
                        <div>
                            <h3 className="text-xl font-bold text-slate-800 mb-1">
                                Soutenez notre paroisse
                            </h3>
                            <p className="text-sm text-gray-600">
                                Participez à la construction de notre nouvelle église à Amadahomé.
                            </p>
                        </div>
                        <Link
                            href="/donate"
                            className="bg-gold hover:bg-yellow-600 text-white px-8 py-3 rounded-full font-bold transition-colors shadow-md shrink-0"
                        >
                            Faire un don
                        </Link>
                    </div>
                </div>
            </article>

            <Footer />
        </main>
    );
}
