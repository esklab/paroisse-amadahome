import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getMassesData } from '@/lib/wordpress';

export const metadata: Metadata = {
    title: 'Horaires des Messes',
    description: "Horaires des messes quotidiennes, dominicales, confessions et adoration à la Paroisse Jésus Miséricordieux d'Amadahomé.",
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
            { day: "Dimanche", morning: "07h00, 09h00 (Messe Solennelle)", evening: "18h30" },
        ];

    return (
        <main className="min-h-screen bg-white text-slate-900">
            <Header />
            <section className="py-16 sm:py-20 md:py-24 bg-slate-900 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 sm:mb-6 uppercase tracking-tight">
                        Horaires des <span className="text-gold">Messes</span>
                    </h1>
                    <p className="text-base sm:text-xl max-w-2xl mx-auto text-gray-300">
                        Retrouvez les horaires de toutes nos célébrations à la Paroisse Jésus Miséricordieux d’Amadahomé.
                    </p>
                </div>
            </section>

            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-slate-50 rounded-3xl p-5 sm:p-8 md:p-12 border border-slate-100 shadow-xl">
                            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10 text-slate-800 border-l-8 border-deep-red pl-4 sm:pl-6">
                                Célébrations Hebdomadaires
                            </h2>
                            <div className="space-y-4 sm:space-y-6">
                                {masses.map((m, i) => (
                                    <div
                                        key={`${m.day}-${i}`}
                                        className="flex flex-col md:flex-row md:items-center justify-between p-5 sm:p-6 bg-white rounded-2xl border border-slate-200 gap-4"
                                    >
                                        <span className="text-lg sm:text-xl font-bold text-slate-800">{m.day}</span>
                                        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-4 sm:gap-8">
                                            <div>
                                                <span className="block text-xs uppercase font-bold text-gray-400">Matin</span>
                                                <span className="text-base sm:text-lg font-black text-deep-red">{m.morning}</span>
                                            </div>
                                            <div>
                                                <span className="block text-xs uppercase font-bold text-gray-400">Soir</span>
                                                <span className="text-base sm:text-lg font-black text-deep-red">{m.evening}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-12 bg-gold/10 rounded-2xl p-8 border border-gold/20">
                            <h3 className="text-xl font-bold text-slate-800 mb-4 tracking-tight">Confessions & Adoration</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Les confessions ont lieu tous les samedis à partir de 16h00. L&apos;adoration du Saint Sacrement se tient tous les jeudis après la messe du soir.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
