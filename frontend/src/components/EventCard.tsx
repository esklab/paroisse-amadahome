interface EventCardProps {
    title: string;
    date: string;
    time: string;
}

export default function EventCard({ title, date, time }: EventCardProps) {
    const parts = date.trim().split(/\s+/);
    const day = parts[0] || date;
    const month = parts.slice(1).join(' ');

    return (
        <div className="flex items-start gap-4 sm:gap-5 p-4 sm:p-6 bg-white sm:bg-slate-50 border border-slate-100 border-l-4 border-l-gold rounded-r-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-slate-50 sm:bg-white p-2.5 sm:p-3 rounded-lg shadow-sm text-center min-w-[68px] sm:min-w-[80px] shrink-0">
                <span className="block text-xl sm:text-2xl font-black text-deep-red leading-none">{day}</span>
                {month && (
                    <span className="block text-[10px] uppercase font-bold text-gray-500 tracking-tighter mt-1">
                        {month}
                    </span>
                )}
            </div>
            <div className="min-w-0 flex-1">
                <h4 className="text-base sm:text-lg font-bold text-slate-800 leading-snug break-words">{title}</h4>
                <p className="text-xs sm:text-sm text-gray-500 mt-1 flex items-center">
                    <span className="mr-1.5" aria-hidden="true">🕒</span> {time}
                </p>
            </div>
        </div>
    );
}
