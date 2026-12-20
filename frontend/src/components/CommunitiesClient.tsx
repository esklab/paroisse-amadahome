'use client';

import { useMemo, useState } from 'react';
import type { NormalizedCommunity } from '@/lib/wordpress';

interface CommunitiesClientProps {
    communities: NormalizedCommunity[];
}

function toTelHref(phone: string): string {
    return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export default function CommunitiesClient({ communities }: CommunitiesClientProps) {
    const [search, setSearch] = useState('');

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return communities;
        return communities.filter(
            (c) =>
                c.name.toLowerCase().includes(q) ||
                c.leader.toLowerCase().includes(q) ||
                c.phone.toLowerCase().includes(q)
        );
    }, [communities, search]);

    return (
        <div>
            {/* Simple Search Bar */}
            <div className="max-w-xl mx-auto mb-10 sm:mb-12">
                <label htmlFor="community-search" className="sr-only">
                    Rechercher une communauté
                </label>
                <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true">
                        🔍
                    </span>
                    <input
                        id="community-search"
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Rechercher une communauté ou un responsable..."
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all text-sm sm:text-base"
                    />
                </div>
            </div>

            {filtered.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {filtered.map((community, idx) => {
                        const cleanPhone = community.phone.trim();
                        const hasPhone = cleanPhone.length > 0;
                        return (
                            <article
                                key={`${community.name}-${idx}`}
                                className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all p-6 sm:p-7 flex flex-col justify-between border-t-4 border-t-deep-red"
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-3 mb-3">
                                        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                                            {community.name}
                                        </h2>
                                    </div>

                                    {community.schedule && (
                                        <span className="inline-block text-xs font-bold uppercase tracking-wide text-deep-red bg-gold/15 px-3 py-1 rounded-full mb-4">
                                            🗓️ {community.schedule}
                                        </span>
                                    )}

                                    {community.description && (
                                        <p className="text-sm text-gray-600 leading-relaxed mb-5">
                                            {community.description}
                                        </p>
                                    )}
                                </div>

                                <div className="pt-4 border-t border-slate-100 space-y-3">
                                    <div className="flex items-start gap-3">
                                        <span className="text-base shrink-0 mt-0.5" aria-hidden="true">👤</span>
                                        <div className="min-w-0">
                                            <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
                                                Responsable
                                            </span>
                                            <p className="font-bold text-slate-800 text-sm sm:text-base break-words">
                                                {community.leader || 'Secrétariat paroissial'}
                                            </p>
                                        </div>
                                    </div>

                                    {hasPhone && (
                                        <div className="flex items-center justify-between gap-3 bg-slate-50 rounded-xl p-3 border border-slate-100">
                                            <div className="min-w-0">
                                                <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
                                                    Contact
                                                </span>
                                                <a
                                                    href={toTelHref(cleanPhone)}
                                                    className="font-bold text-deep-red hover:text-gold transition-colors text-sm sm:text-base break-all"
                                                >
                                                    {cleanPhone}
                                                </a>
                                            </div>
                                            <a
                                                href={toTelHref(cleanPhone)}
                                                className="shrink-0 bg-deep-red hover:bg-slate-800 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-full transition-colors shadow-sm"
                                            >
                                                📞 Appeler
                                            </a>
                                        </div>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            ) : (
                <div className="p-10 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-gray-500">
                    Aucune communauté ne correspond à &laquo; {search} &raquo;.
                </div>
            )}
        </div>
    );
}
