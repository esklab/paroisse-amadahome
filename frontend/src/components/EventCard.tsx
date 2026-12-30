interface EventCardProps {
    title: string;
    date: string;
    time: string;
    location?: string;
}

export default function EventCard({ title, date, time, location }: EventCardProps) {
    const parts = date.trim().split(/\s+/);
    const day = parts[0] || date;
    const month = parts.slice(1).join(' ');

    return (
        <div className="flex items-start gap-4 p-4 sm:p-5 bg-white border border-slate-100 border-l-4 border-l-gold rounded-2xl shadow-sm hover:shadow-md transition-all">
            <div className="bg-ivory border border-gold/25 p-2.5 sm:p-3 rounded-xl text-center min-w-[68px] sm:min-w-[76px] shrink-0">
                <span className="block text-xl sm:text-2xl font-black text-deep-red leading-none">{day}</span>
                {month && (
                    <span className="block text-[10px] uppercase font-bold text-mercy-blue tracking-wider mt-1">
                        {month}
                    </span>
                )}
            </div>
            <div className="min-w-0 flex-1">
                <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-snug break-words">{title}</h4>
                <div className="mt-1.5 space-y-1">
                    <p className="text-xs sm:text-sm text-slate-600 flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{time}</span>
                    </p>
                    {location && (
                        <p className="text-xs text-slate-500 flex items-center gap-1.5">
                            <svg className="w-4 h-4 text-mercy-blue/70 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="truncate">{location}</span>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
