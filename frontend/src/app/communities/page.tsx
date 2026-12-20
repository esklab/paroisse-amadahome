import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CommunitiesClient from '@/components/CommunitiesClient';
import {
    FALLBACK_COMMUNITIES,
    getCommunitiesData,
    type NormalizedCommunity,
} from '@/lib/wordpress';

export const metadata: Metadata = {
    title: 'Communautés & Mouvements',
    description: "Découvrez les communautés, groupes de prière et mouvements de la Paroisse Jésus Miséricordieux d'Amadahomé et leurs responsables.",
};

export default async function CommunitiesPage() {
    const wpCommunities = await getCommunitiesData(100);

    const communities: NormalizedCommunity[] = wpCommunities.length > 0
        ? wpCommunities.map((item) => ({
            name: item.title,
            leader: item.communityDetails?.communityLeader || 'Secrétariat paroissial',
            phone: item.communityDetails?.communityPhone || '',
            schedule: item.communityDetails?.communitySchedule || undefined,
            description: item.communityDetails?.communityDescription || undefined,
            image: item.featuredImage?.node?.sourceUrl || undefined,
        }))
        : FALLBACK_COMMUNITIES;

    return (
        <main className="min-h-screen bg-white text-slate-900">
            <Header />

            <section className="py-16 sm:py-20 md:py-24 bg-slate-900 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 sm:mb-6 uppercase tracking-tight">
                        Nos <span className="text-gold">Communautés</span>
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto text-gray-300">
                        Rejoignez un groupe de prière, une chorale ou un mouvement d&apos;action catholique au sein de la Paroisse Jésus Miséricordieux d&apos;Amadahomé.
                    </p>
                </div>
            </section>

            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4">
                    <CommunitiesClient communities={communities} />

                    <div className="mt-14 sm:mt-20 max-w-4xl mx-auto bg-soft-blue/15 border border-soft-blue/30 rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-center">
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-3">
                            Votre communauté ne figure pas encore dans la liste ?
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 mb-6 max-w-2xl mx-auto">
                            Contactez le secrétariat paroissial avec le nom de votre groupe, son responsable et un numéro de contact pour l&apos;ajouter facilement.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block bg-deep-red hover:bg-slate-800 text-white px-7 py-3 rounded-full font-bold text-sm sm:text-base transition-colors shadow"
                        >
                            Contacter le secrétariat
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
