import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
    FALLBACK_FINANCIAL_REPORTS,
    formatFcfa,
    formatFrenchDate,
    getFinancialReports,
    type NormalizedFinancialReport,
} from '@/lib/wordpress';

export const metadata: Metadata = {
    title: 'Rapports Financiers',
    description: "Transparence financière et rapports détaillés des dons collectés pour la construction de la Paroisse Jésus Miséricordieux d'Amadahomé.",
};

export default async function FinancialReportsPage() {
    const wpReports = await getFinancialReports();

    const reports: NormalizedFinancialReport[] = wpReports.length > 0
        ? wpReports.map((report) => ({
            title: report.title,
            period: report.financialReportDetails?.reportPeriod || formatFrenchDate(report.date),
            summary: report.financialReportDetails?.reportSummary || "Rapport financier de la paroisse.",
            pdfUrl: report.financialReportDetails?.reportPdfUrl || undefined,
            collected: report.financialReportDetails?.reportCollected
                ? Number(report.financialReportDetails.reportCollected)
                : undefined,
            spent: report.financialReportDetails?.reportSpent
                ? Number(report.financialReportDetails.reportSpent)
                : undefined,
        }))
        : FALLBACK_FINANCIAL_REPORTS;

    return (
        <main className="min-h-screen bg-white text-slate-900">
            <Header />

            <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-slate-950 via-mercy-blue to-deep-red/90 text-white">
                <div className="container mx-auto px-4 text-center">
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-gold-light mb-3">
                        Gestion &amp; Confiance · PJMA
                    </span>
                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight">
                        Transparence <span className="text-gold-light italic">Financière</span>
                    </h1>
                    <p className="text-base sm:text-xl max-w-2xl mx-auto text-slate-200">
                        Retrouvez les bilans réguliers des dons reçus et des investissements engagés pour la construction de notre église.
                    </p>
                </div>
            </section>

            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="mb-10">
                        <Link
                            href="/construction"
                            className="inline-flex items-center text-sm font-bold text-deep-red hover:text-gold transition-colors"
                        >
                            ← Retour au projet de construction
                        </Link>
                    </div>

                    <div className="space-y-8">
                        {reports.map((report, index) => (
                            <div
                                key={`${report.title}-${index}`}
                                className="bg-slate-50 rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                    <div className="flex-1">
                                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold bg-white px-3 py-1 rounded-full border border-gold/30 mb-3">
                                            {report.period}
                                        </span>
                                        <h2 className="text-2xl font-bold text-slate-800 mb-3">
                                            {report.title}
                                        </h2>
                                        <p className="text-gray-600 leading-relaxed mb-6">
                                            {report.summary}
                                        </p>

                                        {(report.collected !== undefined || report.spent !== undefined) && (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {report.collected !== undefined && (
                                                    <div className="bg-white p-4 rounded-xl border border-slate-200">
                                                        <span className="block text-xs uppercase font-bold text-gray-500">
                                                            Dons collectés
                                                        </span>
                                                        <span className="text-xl font-black text-gold">
                                                            {formatFcfa(report.collected)} FCFA
                                                        </span>
                                                    </div>
                                                )}
                                                {report.spent !== undefined && (
                                                    <div className="bg-white p-4 rounded-xl border border-slate-200">
                                                        <span className="block text-xs uppercase font-bold text-gray-500">
                                                            Dépenses chantier
                                                        </span>
                                                        <span className="text-xl font-black text-slate-800">
                                                            {formatFcfa(report.spent)} FCFA
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    <div className="shrink-0">
                                        {report.pdfUrl ? (
                                            <a
                                                href={report.pdfUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center bg-deep-red text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow"
                                            >
                                                Télécharger le PDF
                                            </a>
                                        ) : (
                                            <span className="inline-flex items-center justify-center bg-white text-slate-500 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-200">
                                                Consultable au secrétariat
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 bg-deep-red text-white rounded-3xl p-10 text-center shadow-xl">
                        <h3 className="text-2xl font-black uppercase mb-3">
                            Une question sur la gestion du chantier ?
                        </h3>
                        <p className="opacity-90 max-w-2xl mx-auto mb-6">
                            Le comité de construction et le conseil économique paroissial restent à votre écoute au secrétariat.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link
                                href="/contact"
                                className="bg-white text-deep-red px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors"
                            >
                                Contacter le secrétariat
                            </Link>
                            <Link
                                href="/donate"
                                className="bg-gold text-white px-8 py-3 rounded-full font-bold hover:bg-yellow-600 transition-colors"
                            >
                                Soutenir le chantier
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
