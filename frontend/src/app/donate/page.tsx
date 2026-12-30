import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CopyButton from '@/components/CopyButton';
import { PARISH_INFO } from '@/lib/parish-config';

export const metadata: Metadata = {
    title: 'Faire un Don',
    description: "Soutenez la Paroisse Jésus Miséricordieux d'Amadahomé et son projet de construction par Mobile Money (T-Money, Flooz), virement bancaire ou au secrétariat.",
};

export default function DonatePage() {
    return (
        <main className="min-h-screen bg-ivory text-slate-900">
            <Header />

            <section className="py-16 sm:py-20 bg-gradient-to-br from-slate-950 via-deep-red to-mercy-blue text-white">
                <div className="container mx-auto px-4 text-center">
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-gold-light mb-3">
                        Devenir Bâtisseur · {PARISH_INFO.acronym}
                    </span>
                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                        Faire un <span className="text-gold-light italic">Don</span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
                        Votre générosité permet à notre paroisse de vivre, de soutenir la pastorale et d&apos;achever la construction de notre nouvelle église de plus de 4&nbsp;000 places.
                    </p>
                </div>
            </section>

            <section className="py-14 sm:py-20 bg-ivory">
                <div className="container mx-auto px-4 text-center">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
                        {/* Mobile Money */}
                        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-100 border-t-4 border-t-gold flex flex-col justify-between">
                            <div>
                                <div className="w-16 h-16 bg-amber-50 text-gold rounded-2xl flex items-center justify-center mx-auto mb-5">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h2 className="font-display text-2xl font-bold mb-2 text-slate-900">Mobile Money</h2>
                                <p className="text-xs text-slate-500 mb-5">Transfert rapide depuis le Togo (Yas / T-Money &amp; Moov Flooz)</p>

                                <div className="space-y-3 text-left">
                                    <div className="bg-ivory p-3.5 rounded-xl border border-slate-200/80 flex items-center justify-between gap-2">
                                        <div>
                                            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">Secrétariat / Contact</span>
                                            <span className="font-extrabold text-slate-900 text-sm sm:text-base">{PARISH_INFO.phoneDisplay}</span>
                                        </div>
                                        <CopyButton value={PARISH_INFO.phoneDisplay} />
                                    </div>
                                    <div className="bg-ivory p-3.5 rounded-xl border border-slate-200/80 flex items-center justify-between gap-2">
                                        <div>
                                            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">Bénéficiaire</span>
                                            <span className="font-bold text-slate-800 text-xs sm:text-sm">Paroisse Jésus Miséricordieux</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p className="mt-5 text-xs text-slate-500">
                                Contactez le secrétariat au <a href={PARISH_INFO.phoneHref} className="text-deep-red font-bold underline">{PARISH_INFO.phoneShort}</a> pour confirmer votre reçu de don.
                            </p>
                        </div>

                        {/* Bank Transfer */}
                        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-100 border-t-4 border-t-deep-red flex flex-col justify-between">
                            <div>
                                <div className="w-16 h-16 bg-red-50 text-deep-red rounded-2xl flex items-center justify-center mx-auto mb-5">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 10h18M5 10v8m4-8v8m6-8v8m4-8v8M3 18h18M4 10l8-5 8 5" />
                                    </svg>
                                </div>
                                <h2 className="font-display text-2xl font-bold mb-2 text-slate-900">Virement Bancaire</h2>
                                <p className="text-xs text-slate-500 mb-5">Idéal pour la diaspora et les dons importants</p>

                                <div className="text-sm space-y-3 text-left bg-ivory p-4 rounded-xl border border-slate-200/80 text-slate-700 break-words">
                                    <p>
                                        <span className="text-slate-500 font-bold uppercase text-[10px] block">Banque</span>
                                        <strong className="text-slate-900">ECOBANK TOGO</strong>
                                    </p>
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <span className="text-slate-500 font-bold uppercase text-[10px] block">IBAN (RIB sur demande)</span>
                                            <span className="break-all font-mono text-xs text-slate-900">TG12 3456 7890 1234 5678 9012 34</span>
                                        </div>
                                        <CopyButton value="TG12 3456 7890 1234 5678 9012 34" />
                                    </div>
                                    <p>
                                        <span className="text-slate-500 font-bold uppercase text-[10px] block">Code Swift</span>
                                        <strong className="text-slate-900 font-mono">ECOBTGLM</strong>
                                    </p>
                                </div>
                            </div>
                            <p className="mt-5 text-xs text-slate-500">
                                Mention conseillée : &laquo; Construction Nouvelle Église PJMA &raquo;.
                            </p>
                        </div>

                        {/* On Site */}
                        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-100 border-t-4 border-t-mercy-blue flex flex-col justify-between">
                            <div>
                                <div className="w-16 h-16 bg-blue-50 text-mercy-blue rounded-2xl flex items-center justify-center mx-auto mb-5">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <h2 className="font-display text-2xl font-bold mb-2 text-slate-900">Au Secrétariat</h2>
                                <p className="text-slate-600 text-sm mb-5 leading-relaxed">
                                    Vous pouvez déposer vos dons (espèces ou matériaux) directement au secrétariat paroissial à Amadahomé contre un reçu officiel.
                                </p>
                                <div className="bg-ivory p-4 rounded-xl border border-slate-200/80 space-y-1.5 text-sm font-bold text-slate-800">
                                    <p>{PARISH_INFO.secretariatHours.weekdays}</p>
                                    <p>{PARISH_INFO.secretariatHours.saturday}</p>
                                </div>
                            </div>
                            <div className="mt-5">
                                <Link
                                    href="/financial-reports"
                                    className="text-xs font-bold text-mercy-blue hover:text-deep-red underline underline-offset-4"
                                >
                                    Consulter nos rapports financiers →
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 sm:mt-16 max-w-4xl mx-auto bg-gradient-to-br from-deep-red to-slate-950 p-8 sm:p-12 rounded-3xl text-white shadow-2xl">
                        <h3 className="font-display text-2xl sm:text-3xl font-bold mb-4 italic leading-relaxed text-gold-light">
                            &laquo; Que chacun donne comme il a résolu en son cœur, sans tristesse ni contrainte ; car Dieu aime celui qui donne avec joie. &raquo;
                        </h3>
                        <p className="opacity-85 text-sm sm:text-base tracking-wide">2 Corinthiens 9, 7 — Que le Seigneur vous le rende au centuple !</p>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
