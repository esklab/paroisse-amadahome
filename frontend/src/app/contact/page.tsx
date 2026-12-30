import type { Metadata } from 'next';
import { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { PARISH_INFO } from '@/lib/parish-config';

export const metadata: Metadata = {
    title: 'Contact',
    description: "Contactez le secrétariat de la Paroisse Jésus Miséricordieux d'Amadahomé (+228 97 61 23 13) ou soumettez une intention de prière.",
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-ivory text-slate-900">
            <Header />

            <section className="py-14 sm:py-18 bg-gradient-to-br from-slate-950 via-mercy-blue to-deep-red/90 text-white">
                <div className="container mx-auto px-4 text-center">
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-gold-light mb-3">
                        Secrétariat &amp; Accueil · {PARISH_INFO.acronym}
                    </span>
                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                        Nous <span className="text-gold-light italic">Contacter</span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
                        Une intention de prière, une demande de messe, une question sur les sacrements ou sur le projet de construction ? Notre équipe est à votre écoute.
                    </p>
                </div>
            </section>

            <section className="py-12 sm:py-16 md:py-20 bg-ivory">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
                        <div className="space-y-6">
                            <div>
                                <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
                                    Coordonnées Officielles
                                </h2>
                                <p className="text-slate-600 text-base leading-relaxed">
                                    N&apos;hésitez pas à nous écrire, à appeler le secrétariat ou à nous suivre directement sur la page Facebook officielle de la paroisse.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-start gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                                    <div className="w-11 h-11 bg-amber-50 text-gold rounded-xl flex items-center justify-center shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="font-bold text-slate-900">Localisation</h3>
                                        <p className="text-slate-600 text-sm sm:text-base">
                                            {PARISH_INFO.addressLine}<br />
                                            <span className="text-xs text-slate-500">{PARISH_INFO.addressHint}</span>
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                                    <div className="w-11 h-11 bg-red-50 text-deep-red rounded-xl flex items-center justify-center shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="font-bold text-slate-900">Téléphone</h3>
                                        <a href={PARISH_INFO.phoneHref} className="text-deep-red font-bold hover:text-gold transition-colors text-base">
                                            {PARISH_INFO.phoneDisplay}
                                        </a>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            {PARISH_INFO.secretariatHours.weekdays} · {PARISH_INFO.secretariatHours.saturday}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                                    <div className="w-11 h-11 bg-blue-50 text-mercy-blue rounded-xl flex items-center justify-center shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="font-bold text-slate-900">E-mail</h3>
                                        <a href={PARISH_INFO.emailHref} className="text-mercy-blue font-semibold hover:text-deep-red transition-colors text-sm sm:text-base break-all">
                                            {PARISH_INFO.email}
                                        </a>
                                    </div>
                                </div>

                                <a
                                    href={PARISH_INFO.social.facebookUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-between gap-4 bg-[#1877F2]/10 hover:bg-[#1877F2]/15 p-5 rounded-2xl border border-[#1877F2]/25 transition-colors"
                                >
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div className="w-11 h-11 bg-[#1877F2] text-white rounded-xl flex items-center justify-center shrink-0">
                                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                                            </svg>
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="font-bold text-slate-900">Page Facebook Officielle</h3>
                                            <p className="text-xs sm:text-sm text-slate-600 truncate">
                                                Paroisse JESUS Misericordieux Amadahome · {PARISH_INFO.social.facebookFollowers}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-sm font-bold text-[#1877F2] shrink-0">Suivre →</span>
                                </a>
                            </div>
                        </div>

                        <div className="bg-white p-6 sm:p-8 md:p-10 rounded-3xl border border-slate-200/80 shadow-md">
                            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-slate-900">
                                Envoyer un message
                            </h2>
                            <Suspense fallback={<div className="text-sm text-slate-500">Chargement du formulaire...</div>}>
                                <ContactForm />
                            </Suspense>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
