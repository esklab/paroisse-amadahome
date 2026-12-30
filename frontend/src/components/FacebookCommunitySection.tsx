import ParishEmblem from '@/components/ParishEmblem';
import { PARISH_INFO } from '@/lib/parish-config';

const FACEBOOK_PILLARS = [
    {
        title: "Programmes & Solennités",
        description:
            "Affiches officielles des horaires de messes (À la Paroisse, Chez les Sœurs NDT et Communauté Mère du Divin Amour) et grandes fêtes liturgiques.",
    },
    {
        title: "Triduums & Intercessions",
        description:
            "Temps forts de prière à 18h30, journées d’enseignement biblique, louange, adoration devant le Saint-Sacrement et bénédictions.",
    },
    {
        title: "Vie de la Communauté & Diocèse",
        description:
            "Reportages photo des célébrations dominicales, actualités du chantier, et communion avec l’Archidiocèse de Lomé et la CET.",
    },
];

export default function FacebookCommunitySection() {
    return (
        <section className="py-16 sm:py-20 bg-ivory border-y border-slate-200/70">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto bg-gradient-to-br from-mercy-blue via-slate-900 to-slate-950 rounded-3xl p-7 sm:p-10 md:p-14 text-white shadow-2xl relative overflow-hidden">
                    {/* Decorative soft Divine Mercy light */}
                    <div aria-hidden="true" className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold/15 blur-3xl"></div>
                    <div aria-hidden="true" className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-deep-red/25 blur-3xl"></div>

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        <div className="lg:col-span-7">
                            <div className="flex items-center gap-3.5 mb-5">
                                <ParishEmblem size="md" />
                                <div>
                                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold-light">
                                        Communauté Officielle · {PARISH_INFO.social.facebookFollowers}
                                    </span>
                                    <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                                        Suivez la Paroisse sur Facebook
                                    </h2>
                                </div>
                            </div>

                            <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-6 max-w-2xl">
                                &laquo;&nbsp;{PARISH_INFO.bio}&nbsp;&raquo; Retrouvez chaque semaine nos programmes de messes,
                                enseignements, triduums de prière et reportages en images sur notre page officielle{' '}
                                <strong className="text-white font-semibold">Paroisse JESUS Misericordieux Amadahome</strong>.
                            </p>

                            <div className="flex flex-wrap items-center gap-3">
                                <a
                                    href={PARISH_INFO.social.facebookUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2.5 bg-[#1877F2] hover:bg-blue-600 text-white px-6 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all shadow-lg hover:shadow-xl"
                                >
                                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                                    </svg>
                                    <span>Rejoindre @PJM.Amadahome</span>
                                </a>

                                <a
                                    href={PARISH_INFO.social.youtubeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3.5 rounded-full font-semibold text-sm transition-colors"
                                >
                                    <svg className="w-4 h-4 fill-current text-red-400" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                    </svg>
                                    <span>YouTube</span>
                                </a>

                                <a
                                    href={PARISH_INFO.social.tiktokUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3.5 rounded-full font-semibold text-sm transition-colors"
                                >
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                                    </svg>
                                    <span>TikTok</span>
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-5 space-y-3.5">
                            {FACEBOOK_PILLARS.map((pillar) => (
                                <div
                                    key={pillar.title}
                                    className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 sm:p-5"
                                >
                                    <h3 className="font-bold text-gold-light text-sm sm:text-base mb-1">
                                        {pillar.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                                        {pillar.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
