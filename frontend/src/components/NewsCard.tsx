import Image from 'next/image';
import Link from 'next/link';

interface NewsCardProps {
    title: string;
    excerpt: string;
    date: string;
    image?: string;
    slug: string;
    tag?: string;
}

export default function NewsCard({ title, excerpt, date, image, slug, tag }: NewsCardProps) {
    const resolvedImage = image || '/divine-mercy-rays.jpg';

    return (
        <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 group flex flex-col h-full">
            <div className="h-52 sm:h-56 bg-slate-900 relative overflow-hidden">
                <Image
                    src={resolvedImage}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-white/95 backdrop-blur-sm text-deep-red text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                        {date}
                    </span>
                    {tag && (
                        <span className="bg-mercy-blue/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                            {tag}
                        </span>
                    )}
                </div>
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                    <h4 className="font-display text-2xl font-bold mb-3 text-slate-900 group-hover:text-deep-red transition-colors line-clamp-2 leading-snug">
                        <Link href={`/news/${slug}`}>{title}</Link>
                    </h4>
                    <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed">{excerpt}</p>
                </div>
                <Link
                    href={`/news/${slug}`}
                    className="text-deep-red font-bold text-sm hover:text-gold transition-colors inline-flex items-center gap-1.5"
                >
                    <span>Lire l&apos;article</span>
                    <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
                </Link>
            </div>
        </article>
    );
}
