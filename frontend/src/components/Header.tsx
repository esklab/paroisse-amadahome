'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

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
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4 flex justify-between items-center gap-2 sm:gap-4">
                <Link
                    href="/"
                    className="flex items-center space-x-2 min-w-0 shrink-0"
                    onClick={() => setMobileMenuOpen(false)}
                >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 bg-deep-red rounded-full flex items-center justify-center text-gold font-bold text-sm sm:text-base shrink-0">
                        JM
                    </div>
                    <span className="text-sm sm:text-lg xl:text-xl font-bold text-deep-red uppercase tracking-tight truncate max-w-[155px] sm:max-w-none">
                        Jésus Miséricordieux
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav
                    aria-label="Navigation principale"
                    className="hidden xl:flex items-center space-x-5 2xl:space-x-7 text-sm font-medium text-gray-700"
                >
                    {NAV_LINKS.map((link) => {
                        const active = isActive(link.href);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`transition-colors hover:text-gold whitespace-nowrap ${
                                    active
                                        ? 'text-deep-red font-bold underline decoration-2 underline-offset-4'
                                        : ''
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
                        className="bg-gold hover:bg-yellow-600 text-white px-3.5 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shadow-md whitespace-nowrap"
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
                        className="xl:hidden w-10 h-10 flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-gold cursor-pointer"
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
                    className="xl:hidden bg-white border-t border-slate-100 shadow-lg max-h-[calc(100vh-4.25rem)] overflow-y-auto"
                >
                    <div className="container mx-auto px-4 py-3 flex flex-col space-y-1">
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
                    </div>
                </nav>
            )}
        </header>
    );
}
