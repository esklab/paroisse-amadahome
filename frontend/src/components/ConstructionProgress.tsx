interface Stage {
    name: string;
    status: 'pending' | 'in_progress' | 'completed';
}

interface ConstructionProgressProps {
    stages: Stage[];
}

export default function ConstructionProgress({ stages }: ConstructionProgressProps) {
    return (
        <div className="py-6 sm:py-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-center mb-10 sm:mb-12 text-slate-800">
                Étapes de Construction
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                {stages.map((stage, index) => (
                    <div key={index} className="relative flex flex-col items-center text-center">
                        <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mb-4 border-4 transition-all ${stage.status === 'completed' ? 'bg-gold border-gold text-white shadow-lg shadow-gold/20' :
                                stage.status === 'in_progress' ? 'bg-white border-gold text-gold animate-pulse' :
                                    'bg-gray-100 border-gray-200 text-gray-400'
                            }`}>
                            {stage.status === 'completed' ? '✓' : index + 1}
                        </div>
                        <h4 className="font-bold text-slate-700 text-base sm:text-lg">{stage.name}</h4>
                        <p className="text-xs uppercase font-bold mt-1.5 tracking-widest text-gray-400">
                            {stage.status === 'completed' ? 'Terminé' :
                                stage.status === 'in_progress' ? 'En cours' : 'En attente'}
                        </p>

                        {/* Connector line on desktop */}
                        {index < stages.length - 1 && (
                            <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-1 bg-gray-200 -z-10">
                                <div className={`h-full bg-gold transition-all duration-500 ${stage.status === 'completed' ? 'w-full' : 'w-0'}`}></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
