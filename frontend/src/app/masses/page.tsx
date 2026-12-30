import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CELEBRATION_VENUES, PARISH_INFO, SPIRITUAL_HIGHLIGHTS } from '@/lib/parish-config';
import { getMassesData } from '@/lib/wordpress';

export const metadata: Metadata = {
    title: 'Horaires des Messes',
    description: "Horaires des messes quotidiennes, dominicales et solennités sur les 3 lieux de célébration de la Paroisse Jésus Miséricordieux d'Amadahomé (Paroisse, Sœurs NDT, Communauté Mère du Divin Amour).",
};

export default async function MassesPage() {
    const wpMasses = await getMassesData();

    const masses = wpMasses.length > 0
        ? wpMasses.map((m) => ({
            day: m.massDetails?.massDay || m.title,
            morning: m.massDetails?.massMorning || "—",
            evening: m.massDetails?.massEvening || "—",
        }))
        : [
            { day: "Lundi - Vendredi", morning: "06h30", evening: "18h30" },
            { day: "Samedi", morning: "06h30", evening: "18h00 (Messe anticipée)" },
            { day: "Dimanche (À la Paroisse)", morning: "06h00 · 08h30 · 10h30", evening: "18h00" },
            { day: "Grandes Solennités (À la Paroisse)", morning: "04h30 · 06h30 · 09h30", evening: "Selon programme" },
        ];

    return (
        <main className="min-h-screen bg-ivory text-slate-900">
            <Header />
            <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-slate-950 via-mercy-blue to-deep-red/90 text-white">
                <div className="container mx-auto px-4 text-center">
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-gold-light mb-3">
                        {PARISH_INFO.mottos.trilogy}
                    </span>
                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight">
                        Horaires des <span className="text-gold-light italic">Messes</span>
                    </h1>
                    <p className="text-base sm:text-xl max-w-2xl mx-auto text-slate-200">
                        Retrouvez les célébrations eucharistiques à la Paroisse Jésus Miséricordieux d&apos;Amadahomé et dans nos chapelles et communautés annexes.
                    </p>
                </div>
            </section>

            {/* Nos 3 Lieux de Célébration */}
            <section className="py-12 sm:py-16 bg-ivory">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="mb-8 border-l-4 border-mercy-blue pl-4">
                        <span className="block text-xs font-bold uppercase tracking-[0.2em] text-gold mb-1">
                            Dimanches &amp; Grandes Solennités
                        </span>
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                            Nos 3 Lieux de Célébration
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
                        {CELEBRATION_VENUES.map((venue) => (
                            <div
                                key={venue.name}
                                className={`rounded-3xl p-6 sm:p-7 border shadow-sm flex flex-col justify-between ${
                                    venue.isPrimary
                                        ? 'bg-gradient-to-b from-deep-red to-slate-900 text-white border-gold/40 shadow-xl'
                                        : 'bg-white text-slate-900 border-slate-200/80'
                                }`}
                            >
                                <div>
                                    <span
                                        className={`inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 ${
                                            venue.isPrimary
                                                ? 'bg-gold/20 text-gold-light'
                                                : 'bg-blue-50 text-mercy-blue'
                                        }`}
                                    >
                                        {venue.isPrimary ? 'Église Principale' : 'Communauté / Chapelle'}
                                    </span>
                                    <h3 className="font-display text-2xl font-bold mb-1">{venue.shortName}</h3>
                                    <p className={`text-xs mb-5 ${venue.isPrimary ? 'text-slate-300' : 'text-slate-500'}`}>
                                        {venue.subtitle}
                                    </p>

                                    <div className="space-y-3 mb-5">
                                        <div className={`p-3 rounded-xl ${venue.isPrimary ? 'bg-white/10' : 'bg-ivory border border-slate-100'}`}>
                                            <span className={`block text-[10px] font-bold uppercase tracking-wider ${venue.isPrimary ? 'text-gold-light' : 'text-slate-500'}`}>
                                                Dimanches
                                            </span>
                                            <span className={`text-base font-black ${venue.isPrimary ? 'text-white' : 'text-deep-red'}`}>
                                                {venue.sundayTimes}
                                            </span>
                                        </div>
                                        <div className={`p-3 rounded-xl ${venue.isPrimary ? 'bg-white/10' : 'bg-ivory border border-slate-100'}`}>
                                            <span className={`block text-[10px] font-bold uppercase tracking-wider ${venue.isPrimary ? 'text-gold-light' : 'text-slate-500'}`}>
                                                Solennités
                                            </span>
                                            <span className={`text-sm font-bold ${venue.isPrimary ? 'text-sky-100' : 'text-slate-800'}`}>
                                                {venue.feastTimes}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <p className={`text-xs leading-relaxed ${venue.isPrimary ? 'text-slate-200' : 'text-slate-600'}`}>
                                    {venue.note}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Tableau hebdomadaire */}
                    <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-12 border border-slate-200/80 shadow-lg">
                        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 text-slate-900 border-l-4 border-deep-red pl-4">
                            Célébrations Hebdomadaires
                        </h2>
                        <div className="space-y-4">
                            {masses.map((m, i) => (
                                <div
                                    key={`${m.day}-${i}`}
                                    className="flex flex-col md:flex-row md:items-center justify-between p-5 sm:p-6 bg-ivory rounded-2xl border border-slate-200/80 gap-4"
                                >
                                    <span className="text-lg sm:text-xl font-bold text-slate-900">{m.day}</span>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-10">
                                        <div>
                                            <span className="block text-[11px] uppercase font-bold tracking-wider text-slate-500">Matin</span>
                                            <span className="text-base sm:text-lg font-black text-deep-red">{m.morning}</span>
                                        </div>
                                        <div>
                                            <span className="block text-[11px] uppercase font-bold tracking-wider text-slate-500">Soir</span>
                                            <span className="text-base sm:text-lg font-black text-mercy-blue">{m.evening}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Vie Spirituelle : Adoration, Confessions, Miséricorde, Triduums */}
                    <div className="mt-14">
                        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-7 text-slate-900 border-l-4 border-gold pl-4">
                            Temps de Prière &amp; Sacrements
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {SPIRITUAL_HIGHLIGHTS.map((item) => (
                                <div
                                    key={item.title}
                                    className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
                                >
                                    <span className="inline-block text-xs font-bold uppercase tracking-wider text-deep-red bg-gold/15 px-3 py-1 rounded-full mb-3">
                                        {item.schedule}
                                    </span>
                                    <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Encart mises à jour Facebook */}
                    <div className="mt-12 bg-mercy-blue text-white rounded-3xl p-7 sm:p-9 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                        <div>
                            <h3 className="font-display text-2xl sm:text-3xl font-bold text-gold-light mb-2">
                                Programmes spéciaux &amp; fêtes liturgiques
                            </h3>
                            <p className="text-sm sm:text-base text-slate-200 max-w-xl">
                                Les horaires exceptionnels (Noël, Nouvel An, Semaine Sainte, Fête de la Divine Miséricorde, Triduums) sont publiés en avant-première sur notre page Facebook officielle.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                            <a
                                href={PARISH_INFO.social.facebookUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white text-mercy-blue hover:bg-gold-light hover:text-slate-950 px-6 py-3 rounded-full font-bold text-sm transition-colors shadow"
                            >
                                Voir sur Facebook →
                            </a>
                            <Link
                                href="/contact?sujet=priere"
                                className="bg-white/15 hover:bg-white/25 border border-white/25 text-white px-6 py-3 rounded-full font-semibold text-sm transition-colors"
                            >
                                Demander une messe
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
