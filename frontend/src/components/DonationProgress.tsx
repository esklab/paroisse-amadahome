import Link from 'next/link';
import { formatFcfa } from '@/lib/wordpress';

interface DonationProgressProps {
    total: number;
    collected: number;
    showCta?: boolean;
}

export default function DonationProgress({ total, collected, showCta = false }: DonationProgressProps) {
    const safeTotal = Math.max(0, total);
    const safeCollected = Math.max(0, collected);
    const percentage = safeTotal > 0 ? Math.min(Math.round((safeCollected / safeTotal) * 100), 100) : 0;
    const remaining = Math.max(safeTotal - safeCollected, 0);

    return (
        <div className="bg-white p-6 sm:p-8 md:p-9 rounded-3xl shadow-xl shadow-slate-900/5 border border-slate-100 border-t-4 border-t-gold relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-6">
                <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-mercy-blue mb-1">
                        Projet Nouvelle Église · Amadahomé
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-deep-red tracking-tight">
                        Avancement de la Collecte
                    </h3>
                </div>
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-gold/15 text-deep-red font-black text-sm sm:text-base">
                    {percentage}% atteint
                </span>
            </div>

            <div className="space-y-5 sm:space-y-6">
                <div
                    role="progressbar"
                    aria-valuenow={percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Progression de la collecte de dons"
                    className="w-full h-4 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/70"
                >
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-deep-red via-gold to-gold-light transition-all duration-1000 ease-out"
                        style={{ width: `${Math.max(percentage, 2)}%` }}
                    ></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-5 sm:pt-6 border-t border-slate-100">
                    <div className="text-center p-3 rounded-2xl bg-ivory">
                        <p className="text-[11px] text-slate-500 uppercase font-bold tracking-wider mb-1">Objectif Total</p>
                        <p className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 break-words">
                            {formatFcfa(safeTotal)} <span className="text-xs font-bold text-slate-500">FCFA</span>
                        </p>
                    </div>
                    <div className="text-center p-3 rounded-2xl bg-amber-50/70 border border-gold/20">
                        <p className="text-[11px] text-amber-800 uppercase font-bold tracking-wider mb-1">Déjà Collecté</p>
                        <p className="text-lg sm:text-xl lg:text-2xl font-black text-gold break-words">
                            {formatFcfa(safeCollected)} <span className="text-xs font-bold text-amber-700">FCFA</span>
                        </p>
                    </div>
                    <div className="text-center p-3 rounded-2xl bg-red-50/60 border border-deep-red/10">
                        <p className="text-[11px] text-deep-red/80 uppercase font-bold tracking-wider mb-1">Reste à Mobiliser</p>
                        <p className="text-lg sm:text-xl lg:text-2xl font-black text-deep-red break-words">
                            {formatFcfa(remaining)} <span className="text-xs font-bold text-deep-red/70">FCFA</span>
                        </p>
                    </div>
                </div>

                {showCta && (
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                        <p className="text-xs sm:text-sm text-slate-600">
                            Chaque pierre compte : Mobile Money, virement bancaire ou don au secrétariat.
                        </p>
                        <div className="flex items-center gap-3">
                            <Link
                                href="/construction"
                                className="text-xs sm:text-sm font-bold text-mercy-blue hover:text-deep-red transition-colors"
                            >
                                Détails du chantier →
                            </Link>
                            <Link
                                href="/donate"
                                className="bg-deep-red hover:bg-slate-900 text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors shadow"
                            >
                                Participer
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
