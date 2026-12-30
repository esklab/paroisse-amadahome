import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ParishEmblem from '@/components/ParishEmblem';
import { CELEBRATION_VENUES, PARISH_INFO } from '@/lib/parish-config';
import {
    FALLBACK_STAFF,
    getStaffData,
    type NormalizedStaffMember,
} from '@/lib/wordpress';

export const metadata: Metadata = {
    title: 'La Paroisse',
    description: "Découvrez l'histoire, la mission, les 3 lieux de célébration et l'équipe presbytérale de la Paroisse Jésus Miséricordieux d'Amadahomé (Archidiocèse de Lomé).",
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
        <main className="min-h-screen bg-ivory text-slate-900">
            <Header />

            <section className="py-16 sm:py-22 bg-gradient-to-br from-slate-950 via-mercy-blue to-deep-red/90 text-white relative overflow-hidden">
                <div className="container mx-auto px-4 text-center relative z-10">
                    <div className="flex justify-center mb-5">
                        <ParishEmblem size="lg" />
                    </div>
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-gold-light mb-3">
                        {PARISH_INFO.archdiocese} · {PARISH_INFO.acronym}
                    </span>
                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight">
                        Notre <span className="text-gold-light italic">Paroisse</span>
                    </h1>
                    <p className="font-display italic text-xl sm:text-2xl text-sky-100 mb-3">
                        &laquo; {PARISH_INFO.mottos.family} &raquo;
                    </p>
                    <p className="text-sm sm:text-lg max-w-2xl mx-auto text-slate-200">
                        {PARISH_INFO.bio}
                    </p>
                </div>
            </section>

            <section className="py-12 sm:py-16 md:py-20 bg-ivory">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="space-y-14 sm:space-y-18">
                        {/* Histoire & Ancrage Diocésain */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            <div className="lg:col-span-7">
                                <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-4 border-l-4 border-gold pl-4">
                                    Histoire &amp; Identité
                                </h2>
                                <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-4">
                                    Érigée au cœur du quartier d&apos;Amadahomé à Lomé pour accompagner la croissance spirituelle et démographique de la zone,
                                    la <strong>{PARISH_INFO.name} ({PARISH_INFO.acronym})</strong> rassemble aujourd&apos;hui des milliers de fidèles autour de l&apos;Eucharistie,
                                    des sacrements, de la dévotion à la Divine Miséricorde et de la solidarité fraternelle.
                                </p>
                                <p className="text-base text-slate-600 leading-relaxed">
                                    Portée par la devise <strong>{PARISH_INFO.mottos.trilogy}</strong>, la paroisse vit en communion avec l&apos;Église du Togo et
                                    l&apos;{PARISH_INFO.archdiocese}, tout en bâtissant une nouvelle église paroissiale capable d&apos;accueillir plus de 4&nbsp;000 fidèles.
                                </p>
                            </div>

                            <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/80 shadow-sm">
                                <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-mercy-blue bg-blue-50 px-3 py-1 rounded-full mb-3">
                                    Communion Diocésaine
                                </span>
                                <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">
                                    {PARISH_INFO.archdiocese}
                                </h3>
                                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                    En communion avec la Conférence des Évêques du Togo (CET) et notre pasteur diocésain,{' '}
                                    <strong className="text-slate-800">{PARISH_INFO.archbishop}</strong>, {PARISH_INFO.archbishopTitle}.
                                </p>
                                <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1.5">
                                    <p><strong className="text-slate-700">Sigle :</strong> {PARISH_INFO.acronym}</p>
                                    <p><strong className="text-slate-700">Devise :</strong> {PARISH_INFO.mottos.trilogy}</p>
                                    <p><strong className="text-slate-700">Communauté en ligne :</strong> {PARISH_INFO.social.facebookFollowers} sur Facebook</p>
                                </div>
                            </div>
                        </div>

                        {/* L'Équipe Presbytérale */}
                        <div>
                            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-8 border-l-4 border-deep-red pl-4">
                                L&apos;Équipe Presbytérale
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                                {staff.map((member, i) => (
                                    <div
                                        key={`${member.name}-${i}`}
                                        className="flex flex-col items-center text-center bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-lg transition-all"
                                    >
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 bg-deep-red/10 rounded-full overflow-hidden relative border-4 border-gold/30 shadow-md mb-5">
                                            {member.image ? (
                                                <Image
                                                    src={member.image}
                                                    alt={member.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-deep-red to-mercy-blue text-gold-light text-2xl font-black uppercase">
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

                        {/* Nos 3 Lieux de Célébration */}
                        <div>
                            <div className="flex flex-wrap items-end justify-between gap-3 mb-7">
                                <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 border-l-4 border-mercy-blue pl-4">
                                    Nos Lieux de Célébration
                                </h2>
                                <Link href="/masses" className="text-sm font-bold text-deep-red hover:text-gold transition-colors">
                                    Voir le programme des messes →
                                </Link>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {CELEBRATION_VENUES.map((venue) => (
                                    <div
                                        key={venue.name}
                                        className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between"
                                    >
                                        <div>
                                            <span className="text-[11px] font-bold uppercase tracking-wider text-mercy-blue">
                                                {venue.isPrimary ? 'Siège Paroissial' : 'Station & Chapelle'}
                                            </span>
                                            <h3 className="font-display text-2xl font-bold text-slate-900 mt-1 mb-1">
                                                {venue.shortName}
                                            </h3>
                                            <p className="text-xs text-slate-500 mb-3">{venue.subtitle}</p>
                                            <p className="text-sm text-slate-600 leading-relaxed mb-4">{venue.note}</p>
                                        </div>
                                        <div className="pt-3 border-t border-slate-100 text-xs font-bold text-deep-red">
                                            Dimanches : {venue.sundayTimes}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Mission & Communautés */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
                                <h2 className="font-display text-3xl font-bold text-slate-900 mb-4">Notre Mission</h2>
                                <p className="text-base text-slate-700 leading-relaxed mb-4">
                                    Animer la vie sacramentelle, nourrir la foi par les enseignements et l&apos;adoration, accompagner les familles et les plus démunis,
                                    et témoigner de la Miséricorde de Dieu au cœur d&apos;Amadahomé.
                                </p>
                                <p className="font-display italic text-xl text-deep-red">
                                    &laquo; {PARISH_INFO.mottos.hope}. &raquo;
                                </p>
                            </div>

                            <div className="bg-gradient-to-br from-deep-red to-slate-950 text-white p-7 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between">
                                <div>
                                    <h2 className="font-display text-3xl font-bold text-gold-light mb-3">
                                        Communautés &amp; Mouvements
                                    </h2>
                                    <p className="text-sm sm:text-base text-white/90 leading-relaxed mb-6">
                                        Renouveau Charismatique, Gethsémani, Légion de Marie, Chorale Sainte Cécile, Communauté Mère du Divin Amour et bien d&apos;autres groupes animent notre paroisse.
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    <Link
                                        href="/communities"
                                        className="inline-block bg-white text-deep-red hover:bg-gold-light hover:text-slate-950 px-6 py-3 rounded-full font-bold text-sm sm:text-base transition-colors shadow"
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
