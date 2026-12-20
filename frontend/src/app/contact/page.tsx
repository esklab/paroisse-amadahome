import type { Metadata } from 'next';
import { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
    title: 'Contact',
    description: "Contactez le secrétariat de la Paroisse Jésus Miséricordieux d'Amadahomé ou soumettez une intention de prière.",
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-white text-slate-900">
            <Header />
            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                        <div>
                            <h1 className="text-3xl sm:text-4xl font-black text-slate-800 mb-6 sm:mb-8 uppercase">
                                Nous <span className="text-deep-red">Contacter</span>
                            </h1>
                            <p className="text-gray-600 text-base sm:text-lg mb-8 sm:mb-12">
                                Une question sur le projet ? Une intention de prière ?
                                N&apos;hésitez pas à nous écrire ou à venir nous rencontrer.
                            </p>

                            <div className="space-y-6 sm:space-y-8">
                                <div className="flex items-start gap-4 sm:gap-6">
                                    <div className="w-11 h-11 sm:w-12 sm:h-12 bg-gold/10 text-gold rounded-full flex items-center justify-center shrink-0">📍</div>
                                    <div className="min-w-0">
                                        <h4 className="font-bold text-slate-800">Localisation</h4>
                                        <p className="text-gray-500 text-sm sm:text-base">
                                            Quartier Amadahomé, Lomé, Togo<br />
                                            (Derrière le marché d&apos;Amadahomé)
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 sm:gap-6">
                                    <div className="w-11 h-11 sm:w-12 sm:h-12 bg-deep-red/10 text-deep-red rounded-full flex items-center justify-center shrink-0">📞</div>
                                    <div className="min-w-0">
                                        <h4 className="font-bold text-slate-800">Téléphone</h4>
                                        <p className="text-gray-500 text-sm sm:text-base break-words">+228 90 00 00 00 / +228 22 00 00 00</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 sm:gap-6">
                                    <div className="w-11 h-11 sm:w-12 sm:h-12 bg-soft-blue/20 text-slate-700 rounded-full flex items-center justify-center shrink-0">✉️</div>
                                    <div className="min-w-0">
                                        <h4 className="font-bold text-slate-800">Email</h4>
                                        <p className="text-gray-500 text-sm sm:text-base break-all">contact@paroisse-amadahome.tg</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-6 sm:p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
                            <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-slate-800">Envoyer un message</h3>
                            <Suspense fallback={<div className="text-sm text-gray-500">Chargement du formulaire...</div>}>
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
