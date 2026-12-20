import { formatFcfa } from '@/lib/wordpress';

interface DonationProgressProps {
    total: number;
    collected: number;
}

export default function DonationProgress({ total, collected }: DonationProgressProps) {
    const safeTotal = Math.max(0, total);
    const safeCollected = Math.max(0, collected);
    const percentage = safeTotal > 0 ? Math.min(Math.round((safeCollected / safeTotal) * 100), 100) : 0;
    const remaining = Math.max(safeTotal - safeCollected, 0);

    return (
        <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-xl border border-gray-100">
            <h3 className="text-xl sm:text-2xl font-bold text-deep-red mb-5 sm:mb-6 uppercase tracking-wider">
                État des Dons
            </h3>

            <div className="space-y-5 sm:space-y-6">
                <div className="flex justify-between text-xs sm:text-sm font-bold uppercase text-gray-500">
                    <span>Progression</span>
                    <span>{percentage}%</span>
                </div>

                <div
                    role="progressbar"
                    aria-valuenow={percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Progression de la collecte de dons"
                    className="w-full h-3.5 sm:h-4 bg-gray-100 rounded-full overflow-hidden"
                >
                    <div
                        className="h-full bg-gold transition-all duration-1000 ease-out"
                        style={{ width: `${percentage}%` }}
                    ></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-5 sm:pt-6 border-t border-gray-100">
                    <div className="text-center">
                        <p className="text-xs text-gray-500 uppercase font-bold mb-1">Objectif Total</p>
                        <p className="text-lg sm:text-xl lg:text-2xl font-black text-slate-800 break-words">
                            {formatFcfa(safeTotal)} FCFA
                        </p>
                    </div>
                    <div className="text-center border-t sm:border-t-0 sm:border-l border-gray-100 pt-3 sm:pt-0">
                        <p className="text-xs text-gray-500 uppercase font-bold mb-1">Collecté</p>
                        <p className="text-lg sm:text-xl lg:text-2xl font-black text-gold break-words">
                            {formatFcfa(safeCollected)} FCFA
                        </p>
                    </div>
                    <div className="text-center border-t sm:border-t-0 sm:border-l border-gray-100 pt-3 sm:pt-0">
                        <p className="text-xs text-gray-500 uppercase font-bold mb-1">Restant</p>
                        <p className="text-lg sm:text-xl lg:text-2xl font-black text-deep-red break-words">
                            {formatFcfa(remaining)} FCFA
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
