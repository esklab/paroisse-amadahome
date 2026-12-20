import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Faire un Don',
    description: "Soutenez la Paroisse Jésus Miséricordieux d'Amadahomé et son projet de construction par Mobile Money (T-Money, Flooz), virement bancaire ou au secrétariat.",
};

export default function DonatePage() {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-900">
            <Header />
            <section className="py-14 sm:py-20 bg-slate-50">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-3xl sm:text-4xl font-black text-slate-800 mb-4 sm:mb-6 uppercase">
                        Faire un <span className="text-gold">Don</span>
                    </h1>
                    <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mb-10 sm:mb-16">
                        Votre générosité permet à notre paroisse de vivre et de réaliser ses projets de construction.
                        Que Dieu vous rende au centuple vos bienfaits.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
                        {/* Mobile Money */}
                        <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl border-t-8 border-yellow-400">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-5 sm:mb-6 text-3xl">📱</div>
                            <h3 className="text-xl font-black mb-4 text-slate-800">Mobile Money</h3>
                            <div className="space-y-3 text-slate-700 font-bold text-sm sm:text-base">
                                <p className="bg-slate-50 py-2.5 px-3 rounded-lg break-words">T-Money : 90 00 00 00</p>
                                <p className="bg-slate-50 py-2.5 px-3 rounded-lg break-words">Flooz : 99 00 00 00</p>
                            </div>
                            <p className="mt-5 text-xs text-gray-500">Nom : Paroisse Jésus Miséricordieux</p>
                        </div>

                        {/* Bank Transfer */}
                        <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl border-t-8 border-deep-red">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-5 sm:mb-6 text-3xl">🏦</div>
                            <h3 className="text-xl font-black mb-4 text-slate-800">Virement Bancaire</h3>
                            <div className="text-sm space-y-3 text-left bg-slate-50 p-4 rounded-xl text-slate-700 break-words">
                                <p><span className="text-gray-500 font-bold uppercase text-[10px] block">Banque</span> ECOBANK TOGO</p>
                                <p><span className="text-gray-500 font-bold uppercase text-[10px] block">IBAN</span> <span className="break-all">TG12 3456 7890 1234 5678 9012 34</span></p>
                                <p><span className="text-gray-500 font-bold uppercase text-[10px] block">Code Swift</span> ECOBTGLM</p>
                            </div>
                        </div>

                        {/* On Site */}
                        <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl border-t-8 border-soft-blue">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-5 sm:mb-6 text-3xl">📍</div>
                            <h3 className="text-xl font-black mb-4 text-slate-800">Au Secrétariat</h3>
                            <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                                Vous pouvez déposer vos dons directement au secrétariat paroissial
                                contre un reçu officiel.
                            </p>
                            <p className="font-bold text-slate-800 text-sm sm:text-base">Lun - Ven : 08h30 - 17h00</p>
                            <p className="font-bold text-slate-800 text-sm sm:text-base">Sam : 09h00 - 12h00</p>
                        </div>
                    </div>

                    <div className="mt-12 sm:mt-20 max-w-4xl mx-auto bg-deep-red p-7 sm:p-12 rounded-3xl text-white shadow-2xl">
                        <h4 className="text-lg sm:text-2xl font-bold mb-4 sm:mb-6 italic leading-relaxed">
                            &laquo; Que chacun donne comme il a résolu en son cœur, sans tristesse ni contrainte ; car Dieu aime celui qui donne avec joie. &raquo;
                        </h4>
                        <p className="opacity-80 text-sm sm:text-base">2 Corinthiens 9:7</p>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
