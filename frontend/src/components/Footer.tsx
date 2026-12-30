import Link from 'next/link';
import ParishEmblem from '@/components/ParishEmblem';
import { PARISH_INFO } from '@/lib/parish-config';

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-white pt-14 sm:pt-18 pb-8 border-t-4 border-gold">
            <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
                <div className="sm:col-span-2">
                    <div className="flex items-center gap-3.5 mb-5">
                        <ParishEmblem size="md" />
                        <div>
                            <h3 className="font-display text-2xl sm:text-3xl font-bold text-gold-light leading-tight">
                                {PARISH_INFO.name}
                            </h3>
                            <p className="text-xs uppercase tracking-[0.18em] text-slate-400 font-semibold mt-0.5">
                                {PARISH_INFO.archdiocese} · {PARISH_INFO.acronym}
                            </p>
                        </div>
                    </div>

                    <p className="font-display italic text-lg text-sky-200/90 mb-3">
                        &laquo; {PARISH_INFO.mottos.trilogy} — {PARISH_INFO.mottos.hope} &raquo;
                    </p>

                    <p className="text-sm sm:text-base text-slate-400 mb-6 leading-relaxed max-w-md">
                        {PARISH_INFO.bio} Rejoignez-nous dans la prière et dans la construction de notre nouvelle église pour accueillir plus de 4&nbsp;000 fidèles.
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                        <a
                            href={PARISH_INFO.social.facebookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Page Facebook officielle de la paroisse"
                            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-[#1877F2] text-white px-4 py-2 rounded-full text-xs font-bold transition-colors"
                        >
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                            </svg>
                            <span>Facebook</span>
                        </a>
                        <a
                            href={PARISH_INFO.social.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="YouTube de la paroisse"
                            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-red-600 text-white px-4 py-2 rounded-full text-xs font-bold transition-colors"
                        >
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            </svg>
                            <span>YouTube</span>
                        </a>
                        <a
                            href={PARISH_INFO.social.tiktokUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="TikTok de la paroisse"
                            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-full text-xs font-bold transition-colors"
                        >
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                            </svg>
                            <span>TikTok</span>
                        </a>
                    </div>
                </div>

                <div>
                    <h4 className="text-base font-bold uppercase tracking-wider mb-4 sm:mb-6 text-white border-b border-gold/30 pb-2">
                        Navigation
                    </h4>
                    <ul className="space-y-2.5 text-sm sm:text-base text-slate-400">
                        <li><Link href="/" className="hover:text-gold-light transition-colors">Accueil</Link></li>
                        <li><Link href="/parish" className="hover:text-gold-light transition-colors">La Paroisse</Link></li>
                        <li><Link href="/communities" className="hover:text-gold-light transition-colors">Communautés</Link></li>
                        <li><Link href="/construction" className="hover:text-gold-light transition-colors font-bold text-gold-light">Projet Construction</Link></li>
                        <li><Link href="/masses" className="hover:text-gold-light transition-colors">Horaires des Messes</Link></li>
                        <li><Link href="/news" className="hover:text-gold-light transition-colors">Actualités</Link></li>
                        <li><Link href="/gallery" className="hover:text-gold-light transition-colors">Galerie Photos</Link></li>
                        <li><Link href="/financial-reports" className="hover:text-gold-light transition-colors">Rapports Financiers</Link></li>
                        <li><Link href="/contact" className="hover:text-gold-light transition-colors">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-base font-bold uppercase tracking-wider mb-4 sm:mb-6 text-white border-b border-gold/30 pb-2">
                        Contact &amp; Secrétariat
                    </h4>
                    <address className="not-italic text-sm sm:text-base text-slate-400 space-y-3.5 break-words">
                        <p className="flex items-start gap-2.5">
                            <svg className="w-4 h-4 text-gold-light shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>{PARISH_INFO.addressLine}</span>
                        </p>
                        <p className="flex items-center gap-2.5">
                            <svg className="w-4 h-4 text-gold-light shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            <a href={PARISH_INFO.phoneHref} className="hover:text-gold-light transition-colors">
                                {PARISH_INFO.phoneDisplay}
                            </a>
                        </p>
                        <p className="flex items-start gap-2.5">
                            <svg className="w-4 h-4 text-gold-light shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <a href={PARISH_INFO.emailHref} className="hover:text-gold-light transition-colors break-all text-xs sm:text-sm">
                                {PARISH_INFO.email}
                            </a>
                        </p>
                    </address>
                    <div className="mt-6">
                        <Link
                            href="/donate"
                            className="inline-block bg-gradient-to-r from-gold to-amber-500 hover:from-gold-light hover:to-gold text-slate-950 px-6 py-2.5 rounded-full text-sm font-extrabold transition-all shadow-md"
                        >
                            Soutenir la paroisse
                        </Link>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-12 sm:mt-14 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-xs sm:text-sm">
                <p>© {new Date().getFullYear()} {PARISH_INFO.name} ({PARISH_INFO.acronym}). Tous droits réservés.</p>
                <p className="font-display italic text-gold-light/80 text-sm">
                    {PARISH_INFO.mottos.mercy}
                </p>
            </div>
        </footer>
    );
}
