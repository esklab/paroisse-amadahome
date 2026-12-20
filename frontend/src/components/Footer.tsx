import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white pt-12 sm:pt-16 pb-8">
            <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                <div className="sm:col-span-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-gold mb-4 sm:mb-6 uppercase">
                        Paroisse Jésus Miséricordieux d&apos;Amadahomé
                    </h3>
                    <p className="text-sm sm:text-base text-gray-400 mb-6 leading-relaxed max-w-md">
                        Une communauté vibrante au service de Dieu et du prochain.
                        Rejoignez-nous dans la construction de notre nouvelle église
                        pour accueillir plus de 4000 fidèles.
                    </p>
                    <div className="flex space-x-4">
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook de la paroisse"
                            className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gold hover:text-slate-900 transition-colors text-sm font-bold"
                        >
                            f
                        </a>
                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="YouTube de la paroisse"
                            className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gold hover:text-slate-900 transition-colors text-sm font-bold"
                        >
                            ▶
                        </a>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram de la paroisse"
                            className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gold hover:text-slate-900 transition-colors text-sm font-bold"
                        >
                            ig
                        </a>
                    </div>
                </div>

                <div>
                    <h4 className="text-lg font-bold mb-4 sm:mb-6 text-white border-b border-gold/30 pb-2">Navigation</h4>
                    <ul className="space-y-2.5 text-sm sm:text-base text-gray-400">
                        <li><Link href="/" className="hover:text-gold transition-colors">Accueil</Link></li>
                        <li><Link href="/parish" className="hover:text-gold transition-colors">La Paroisse</Link></li>
                        <li><Link href="/communities" className="hover:text-gold transition-colors">Communautés</Link></li>
                        <li><Link href="/construction" className="hover:text-gold transition-colors font-bold text-gold">Projet Construction</Link></li>
                        <li><Link href="/masses" className="hover:text-gold transition-colors">Horaires des Messes</Link></li>
                        <li><Link href="/news" className="hover:text-gold transition-colors">Actualités</Link></li>
                        <li><Link href="/gallery" className="hover:text-gold transition-colors">Galerie Photos</Link></li>
                        <li><Link href="/financial-reports" className="hover:text-gold transition-colors">Rapports Financiers</Link></li>
                        <li><Link href="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-bold mb-4 sm:mb-6 text-white border-b border-gold/30 pb-2">Contact</h4>
                    <address className="not-italic text-sm sm:text-base text-gray-400 space-y-3 break-words">
                        <p>📍 Quartier Amadahomé, Lomé, Togo</p>
                        <p>
                            <a href="tel:+22890000000" className="hover:text-gold transition-colors">
                                📞 +228 90 00 00 00
                            </a>
                        </p>
                        <p>
                            <a href="mailto:contact@paroisse-amadahome.tg" className="hover:text-gold transition-colors break-all">
                                ✉️ contact@paroisse-amadahome.tg
                            </a>
                        </p>
                    </address>
                    <div className="mt-6">
                        <Link
                            href="/donate"
                            className="inline-block bg-gold hover:bg-yellow-600 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-colors"
                        >
                            Soutenir la paroisse
                        </Link>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-12 sm:mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs sm:text-sm">
                <p>© {new Date().getFullYear()} Paroisse Jésus Miséricordieux d&apos;Amadahomé. Tous droits réservés.</p>
            </div>
        </footer>
    );
}
