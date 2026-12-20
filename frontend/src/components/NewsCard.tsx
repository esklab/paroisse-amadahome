import Image from 'next/image';
import Link from 'next/link';

interface NewsCardProps {
    title: string;
    excerpt: string;
    date: string;
    image?: string;
    slug: string;
}

export default function NewsCard({ title, excerpt, date, image, slug }: NewsCardProps) {
    return (
        <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-50 group">
            <div className="h-56 bg-slate-200 relative overflow-hidden">
                {image ? (
                    <Image src={image} alt={title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-soft-blue/20 text-soft-blue font-bold">Image</div>
                )}
            </div>
            <div className="p-6">
                <span className="text-xs font-bold text-gold uppercase tracking-widest">{date}</span>
                <h4 className="text-xl font-bold mt-2 mb-3 text-slate-800 line-clamp-2">{title}</h4>
                <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">{excerpt}</p>
                <Link href={`/news/${slug}`} className="text-deep-red font-bold hover:text-gold transition-colors inline-flex items-center">
                    Lire la suite <span className="ml-2">→</span>
                </Link>
            </div>
        </div>
    );
}
