import Link from 'next/link';
import { PARISH_INFO } from '@/lib/parish-config';

export default function HeroSection() {
    return (
        <section className="relative min-h-[74vh] sm:min-h-[80vh] py-16 sm:py-24 pb-32 sm:pb-40 md:pb-48 flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 bg-[url('/hero-church.png')] bg-cover bg-center scale-105"></div>

            {/* Divine Mercy Inspired Atmospheric Overlay (Deep Crimson + Midnight Royal Blue) */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-deep-red/80 to-mercy-blue/85 z-10"></div>

            {/* Subtle Twin Rays of Divine Mercy (Crimson & Luminous Sky-White) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
            >
                <div className="absolute -top-24 left-1/2 -translate-x-[70%] w-64 sm:w-96 h-[140%] rotate-12 bg-gradient-to-b from-red-500/20 via-red-600/10 to-transparent blur-3xl"></div>
                <div className="absolute -top-24 left-1/2 -translate-x-[25%] w-64 sm:w-96 h-[140%] -rotate-12 bg-gradient-to-b from-sky-200/20 via-blue-300/10 to-transparent blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 relative z-20 text-center text-white">
                {/* Official Parish Pill Badge */}
                <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-gold-light/40 rounded-full px-4 sm:px-5 py-1.5 mb-6 sm:mb-8 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-gold-light animate-pulse" aria-hidden="true"></span>
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-gold-light">
                        {PARISH_INFO.archdiocese} · {PARISH_INFO.acronym}
                    </span>
                </div>

                <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-bold mb-5 sm:mb-6 leading-[1.06] tracking-tight drop-shadow-2xl">
                    Bâtissons Ensemble <br />
                    <span className="text-gold-light italic">La Maison de Dieu</span>
                </h1>

                <p className="font-display italic text-lg sm:text-2xl text-sky-100/95 mb-4">
                    &laquo; {PARISH_INFO.mottos.family} &raquo;
                </p>

                <p className="text-sm sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto font-light text-white/90 leading-relaxed drop-shadow px-2">
                    Bienvenue sur le portail de la <strong className="font-semibold text-white">{PARISH_INFO.name}</strong>.
                    Rejoignez notre communauté dans la prière, la célébration et la construction de notre nouveau sanctuaire pour plus de 4&nbsp;000 fidèles.
                </p>

                {/* Primary CTAs */}
                <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 max-w-3xl mx-auto mb-10 sm:mb-12">
                    <Link
                        href="/donate"
                        className="w-full sm:w-auto whitespace-nowrap bg-gradient-to-r from-gold to-amber-500 text-slate-950 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-extrabold text-sm sm:text-base hover:from-gold-light hover:to-gold transition-all shadow-xl hover:shadow-2xl text-center"
                    >
                        Soutenir la Construction
                    </Link>
                    <Link
                        href="/masses"
                        className="w-full sm:w-auto whitespace-nowrap bg-white text-deep-red px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base hover:bg-ivory transition-all shadow-xl text-center"
                    >
                        Horaires des Messes
                    </Link>
                    <Link
                        href="/construction"
                        className="w-full sm:w-auto whitespace-nowrap bg-white/10 backdrop-blur-md text-white border border-white/30 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-white/20 transition-all text-center"
                    >
                        Suivre le Chantier
                    </Link>
                </div>

                {/* Quick Parish Facts Strip */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
                    <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3.5">
                        <p className="text-xl sm:text-2xl font-black text-gold-light">3 Lieux</p>
                        <p className="text-[11px] sm:text-xs text-white/80 font-medium uppercase tracking-wider mt-0.5">
                            De célébration
                        </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3.5">
                        <p className="text-xl sm:text-2xl font-black text-gold-light">+4 000</p>
                        <p className="text-[11px] sm:text-xs text-white/80 font-medium uppercase tracking-wider mt-0.5">
                            Places projetées
                        </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3.5">
                        <p className="text-xl sm:text-2xl font-black text-gold-light">7,8 K</p>
                        <p className="text-[11px] sm:text-xs text-white/80 font-medium uppercase tracking-wider mt-0.5">
                            Abonnés Facebook
                        </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3.5">
                        <p className="text-xl sm:text-2xl font-black text-gold-light">15h00</p>
                        <p className="text-[11px] sm:text-xs text-white/80 font-medium uppercase tracking-wider mt-0.5">
                            Heure de la Miséricorde
                        </p>
                    </div>
                </div>
            </div>

            {/* Decorative SVG Wave matching ivory background */}
            <div className="absolute bottom-0 left-0 right-0 z-20 leading-none pointer-events-none">
                <svg
                    viewBox="0 0 1440 96"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-12 sm:h-16 md:h-24 block"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0 48C240 96 480 96 720 64C960 32 1200 0 1440 32V96H0V48Z"
                        fill="#FCFBF8"
                    />
                </svg>
            </div>
        </section>
    );
}
