import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
    FALLBACK_STAFF,
    getStaffData,
    type NormalizedStaffMember,
} from '@/lib/wordpress';

export const metadata: Metadata = {
    title: 'La Paroisse',
    description: "Découvrez l'histoire, la mission et les prêtres (Curé et Vicaires) de la Paroisse Jésus Miséricordieux d'Amadahomé à Lomé.",
};

function getInitials(name: string): string {
    const parts = name
        .replace(/^RP\s+/i, '')
        .replace(/^Père\s+/i, '')
        .trim()
        .split(/\s+/);
    if (parts.length === 0) return 'JM';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default async function ParishPage() {
    const wpStaff = await getStaffData();

    const staff: NormalizedStaffMember[] = wpStaff.length > 0
        ? wpStaff.map((member) => ({
            name: member.title,
            role: member.staffDetails?.staffRole || "Prêtre de la paroisse",
            image: member.featuredImage?.node?.sourceUrl || undefined,
        }))
        : FALLBACK_STAFF;

    return (
        <main className="min-h-screen bg-white text-slate-900">
            <Header />

            <section className="py-16 sm:py-20 bg-slate-900 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 sm:mb-6 uppercase tracking-tight">
                        Notre <span className="text-gold">Paroisse</span>
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto text-gray-300">
                        Paroisse Jésus Miséricordieux d&apos;Amadahomé — une famille de Dieu en marche, portée par la charité et l&apos;annonce de l&apos;Évangile.
                    </p>
                </div>
            </section>

            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="space-y-12 sm:space-y-16">
                        <div className="max-w-3xl">
                            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-4 border-l-8 border-gold pl-4">
                                Histoire
                            </h2>
                            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                                Fondée pour répondre à la croissance rapide du quartier d&apos;Amadahomé, notre paroisse
                                est devenue un point de ralliement spirituel essentiel dans la zone, rassemblant des
                                milliers de fidèles autour de la prière, des sacrements et de la solidarité fraternelle.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-8 border-l-8 border-deep-red pl-4">
                                L&apos;Équipe Presbytérale
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                                {staff.map((member, i) => (
                                    <div
                                        key={`${member.name}-${i}`}
                                        className="flex flex-col items-center text-center bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                                    >
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 bg-deep-red/10 rounded-full overflow-hidden relative border-4 border-white shadow-md mb-5">
                                            {member.image ? (
                                                <Image
                                                    src={member.image}
                                                    alt={member.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-deep-red text-gold text-2xl font-black uppercase">
                                                    {getInitials(member.name)}
                                                </div>
                                            )}
                                        </div>
                                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-deep-red bg-gold/15 px-3 py-1 rounded-full mb-3">
                                            {member.role}
                                        </span>
                                        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                                            {member.name}
                                        </h3>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                            <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200">
                                <h2 className="text-2xl font-bold text-slate-800 mb-4">Notre Mission</h2>
                                <p className="text-base text-gray-700 leading-relaxed">
                                    Animer la vie sacramentelle, accompagner les plus démunis et bâtir une communauté
                                    solide capable de témoigner de la Miséricorde de Dieu au cœur d&apos;Amadahomé.
                                </p>
                            </div>

                            <div className="bg-deep-red text-white p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-gold mb-3">
                                        Communautés &amp; Mouvements
                                    </h2>
                                    <p className="text-sm sm:text-base text-white/90 leading-relaxed mb-6">
                                        Renouveau Charismatique, Gethsémani, Légion de Marie, Sainte Cécile et bien d&apos;autres groupes animent notre paroisse.
                                    </p>
                                </div>
                                <div>
                                    <Link
                                        href="/communities"
                                        className="inline-block bg-white text-deep-red hover:bg-gold hover:text-white px-6 py-3 rounded-full font-bold text-sm sm:text-base transition-colors shadow"
                                    >
                                        Voir toutes les communautés →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
