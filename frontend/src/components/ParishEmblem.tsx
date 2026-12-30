interface ParishEmblemProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

const SIZE_CLASSES = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-20 h-20',
};

/**
 * Emblème inspiré du médaillon officiel PJMA (Paroisse Jésus Miséricordieux d'Amadahomé) :
 * cercle bleu royal / or avec la croix centrale et les deux rayons de la Divine Miséricorde
 * (rayon rouge cramoisi et rayon lumineux blanc-bleu).
 */
export default function ParishEmblem({ size = 'md', className = '' }: ParishEmblemProps) {
    return (
        <div
            className={`${SIZE_CLASSES[size]} relative shrink-0 rounded-full shadow-md ring-2 ring-gold/60 overflow-hidden ${className}`}
            aria-hidden="true"
        >
            <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="pjma-sky" cx="50%" cy="38%" r="65%">
                        <stop offset="0%" stopColor="#1D4ED8" />
                        <stop offset="60%" stopColor="#1E3A8A" />
                        <stop offset="100%" stopColor="#0F172A" />
                    </radialGradient>
                    <linearGradient id="pjma-ray-red" x1="50%" y1="42%" x2="26%" y2="95%">
                        <stop offset="0%" stopColor="#FCA5A5" stopOpacity="0.95" />
                        <stop offset="45%" stopColor="#DC2626" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#8B0000" stopOpacity="0.85" />
                    </linearGradient>
                    <linearGradient id="pjma-ray-pale" x1="50%" y1="42%" x2="74%" y2="95%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                        <stop offset="55%" stopColor="#BAE6FD" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.7" />
                    </linearGradient>
                    <radialGradient id="pjma-halo" cx="50%" cy="42%" r="28%">
                        <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
                        <stop offset="60%" stopColor="#D4AF37" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* Fond bleu marial/céleste */}
                <circle cx="50" cy="50" r="49" fill="url(#pjma-sky)" />

                {/* Cercle intérieur doré */}
                <circle cx="50" cy="50" r="44" fill="none" stroke="#D4AF37" strokeWidth="1.75" strokeOpacity="0.85" />

                {/* Halo lumineux au cœur */}
                <circle cx="50" cy="42" r="24" fill="url(#pjma-halo)" />

                {/* Rayon rouge (le Sang) */}
                <polygon points="49,43 18,92 46,95" fill="url(#pjma-ray-red)" />

                {/* Rayon pâle/blanc (l'Eau) */}
                <polygon points="51,43 54,95 82,92" fill="url(#pjma-ray-pale)" />

                {/* Croix liturgique dorée */}
                <rect x="47.5" y="18" width="5" height="36" rx="1.5" fill="#FDE68A" />
                <rect x="37" y="29" width="26" height="5" rx="1.5" fill="#FDE68A" />

                {/* Éclat au cœur de la croix */}
                <circle cx="50" cy="42" r="4" fill="#FFFFFF" />

                {/* Sigle PJMA en bas sur bandeau discret */}
                <path d="M 22 78 Q 50 86 78 78" fill="none" stroke="#D4AF37" strokeWidth="0.9" strokeOpacity="0.6" />
                <text
                    x="50"
                    y="91"
                    textAnchor="middle"
                    fill="#FEF3C7"
                    fontSize="10"
                    fontWeight="800"
                    letterSpacing="1.6"
                    fontFamily="system-ui, sans-serif"
                >
                    PJMA
                </text>
            </svg>
        </div>
    );
}
