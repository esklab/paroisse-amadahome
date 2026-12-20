import Link from 'next/link';

export default function HeroSection() {
    return (
        <section className="relative min-h-[65vh] sm:min-h-[75vh] py-16 sm:py-24 pb-28 sm:pb-36 md:pb-44 flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 bg-[url('/hero-church.png')] bg-cover bg-center"></div>

            {/* Background Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-deep-red/90 via-deep-red/75 to-slate-900/75 z-10"></div>

            <div className="container mx-auto px-4 relative z-20 text-center text-white">
                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-5 sm:mb-6 leading-tight drop-shadow-2xl">
                    Bâtissons Ensemble <br />
                    <span className="text-gold">La Maison de Dieu</span>
                </h1>
                <p className="text-base sm:text-xl md:text-2xl mb-8 sm:mb-12 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-lg px-2">
                    Soutenez la construction de l&apos;église Paroisse Jésus Miséricordieux d&apos;Amadahomé.
                    Un sanctuaire pour plus de 4000 fidèles.
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 max-w-md sm:max-w-none mx-auto">
                    <Link
                        href="/construction"
                        className="w-full sm:w-auto bg-white text-deep-red px-7 sm:px-10 py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-gold hover:text-white transition-all shadow-xl text-center"
                    >
                        Découvrir le Projet
                    </Link>
                    <Link
                        href="/donate"
                        className="w-full sm:w-auto bg-gold text-white px-7 sm:px-10 py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-yellow-600 transition-all shadow-xl text-center"
                    >
                        Faire un Don Maintenant
                    </Link>
                </div>
            </div>

            {/* Decorative SVG Wave */}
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
                        fill="#ffffff"
                    />
                </svg>
            </div>
        </section>
    );
}
