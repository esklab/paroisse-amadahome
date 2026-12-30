'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ParishEmblem from '@/components/ParishEmblem';
import { PARISH_INFO } from '@/lib/parish-config';

const NAV_LINKS = [
    { href: '/', label: 'Accueil' },
    { href: '/parish', label: 'La Paroisse' },
    { href: '/communities', label: 'Communautés' },
    { href: '/masses', label: 'Messes' },
    { href: '/construction', label: 'Construction' },
    { href: '/news', label: 'Actualités' },
    { href: '/gallery', label: 'Galerie' },
    { href: '/contact', label: 'Contact' },
];

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === '/') return pathname === '/';
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100">
            {/* Bandeau pastoral supérieur */}
            <div className="bg-mercy-blue text-white/95 text-xs hidden md:block">
                <div className="container mx-auto px-4 py-1.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <span className="font-semibold tracking-wide text-gold-light uppercase">
                            {PARISH_INFO.archdiocese}
                        </span>
                        <span className="opacity-40" aria-hidden="true">|</span>
                        <span className="italic font-display text-sm tracking-wide text-white/90">
                            {PARISH_INFO.mottos.trilogy}
                        </span>
                    </div>

                    <div className="flex items-center gap-5">
                        <a
                            href={PARISH_INFO.phoneHref}
                            className="inline-flex items-center gap-1.5 hover:text-gold-light transition-colors"
                        >
                            <svg className="w-3.5 h-3.5 text-gold-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                />
                            </svg>
                            <span>{PARISH_INFO.phoneDisplay}</span>
                        </a>
                        <a
                            href={PARISH_INFO.social.facebookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-2.5 py-0.5 rounded-full font-semibold transition-colors"
                        >
                            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                            </svg>
                            <span>Facebook · {PARISH_INFO.social.facebookFollowers}</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Navigation principale */}
            <div className="container mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex justify-between items-center gap-2 sm:gap-4">
                <Link
                    href="/"
                    className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0 group"
                    onClick={() => setMobileMenuOpen(false)}
                >
                    <ParishEmblem size="sm" className="sm:w-11 sm:h-11 group-hover:scale-105 transition-transform" />
                    <div className="min-w-0 leading-tight">
                        <span className="block text-sm sm:text-base xl:text-lg font-extrabold text-deep-red uppercase tracking-tight truncate max-w-[165px] sm:max-w-none">
                            {PARISH_INFO.shortName}
                        </span>
                        <span className="block text-[10px] sm:text-xs font-semibold text-mercy-blue/80 uppercase tracking-widest">
                            Amadahomé · {PARISH_INFO.acronym}
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav
                    aria-label="Navigation principale"
                    className="hidden xl:flex items-center gap-1 2xl:gap-2 text-sm font-medium text-slate-700"
                >
                    {NAV_LINKS.map((link) => {
                        const active = isActive(link.href);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`px-3 py-2 rounded-full transition-all whitespace-nowrap ${
                                    active
                                        ? 'bg-deep-red/10 text-deep-red font-bold'
                                        : 'hover:bg-slate-100 hover:text-deep-red'
                                }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <Link
                        href="/donate"
                        className="bg-gradient-to-r from-gold to-amber-600 hover:from-amber-600 hover:to-gold text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all shadow-md hover:shadow-lg whitespace-nowrap"
                    >
                        Faire un don
                    </Link>

                    {/* Mobile / Tablet Hamburger Button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-nav-menu"
                        className="xl:hidden w-10 h-10 flex items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-gold cursor-pointer"
                    >
                        {mobileMenuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile / Tablet Drawer Menu */}
            {mobileMenuOpen && (
                <nav
                    id="mobile-nav-menu"
                    aria-label="Navigation mobile"
                    className="xl:hidden bg-white border-t border-slate-100 shadow-xl max-h-[calc(100vh-4.25rem)] overflow-y-auto"
                >
                    <div className="container mx-auto px-4 py-4 flex flex-col space-y-1">
                        {NAV_LINKS.map((link) => {
                            const active = isActive(link.href);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                                        active
                                            ? 'bg-deep-red/10 text-deep-red'
                                            : 'text-slate-700 hover:bg-slate-50 hover:text-deep-red'
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                        <Link
                            href="/financial-reports"
                            onClick={() => setMobileMenuOpen(false)}
                            className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                                isActive('/financial-reports')
                                    ? 'bg-deep-red/10 text-deep-red'
                                    : 'text-slate-700 hover:bg-slate-50 hover:text-deep-red'
                            }`}
                        >
                            Rapports Financiers
                        </Link>

                        <div className="pt-4 mt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                            <a
                                href={PARISH_INFO.phoneHref}
                                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-sm font-bold"
                            >
                                <span>{PARISH_INFO.phoneDisplay}</span>
                            </a>
                            <a
                                href={PARISH_INFO.social.facebookUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-mercy-blue text-white text-sm font-bold"
                            >
                                <span>Facebook PJMA</span>
                            </a>
                        </div>
                    </div>
                </nav>
            )}
        </header>
    );
}
