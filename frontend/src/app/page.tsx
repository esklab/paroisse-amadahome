import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import DonationProgress from '@/components/DonationProgress';
import NewsCard from '@/components/NewsCard';
import EventCard from '@/components/EventCard';
import {
  FALLBACK_CONSTRUCTION_STATS,
  FALLBACK_NEWS,
  formatEventDate,
  formatFrenchDate,
  getConstructionData,
  getHomeData,
  stripHtml,
} from '@/lib/wordpress';

const isDev = process.env.NODE_ENV === 'development';

function getYoutubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) return trimmed;
      const videoId = parsed.searchParams.get('v');
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
    }
    if (parsed.hostname === 'youtu.be') {
      const videoId = parsed.pathname.replace('/', '');
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
    }
  } catch {
    return null;
  }
  return null;
}

export default async function Home() {
  const [wpData, constructionData] = await Promise.all([
    getHomeData(),
    getConstructionData(),
  ]);

  const stats = {
    total: Number(constructionData?.constructionStats?.totalBudget) || FALLBACK_CONSTRUCTION_STATS.totalBudget,
    collected: Number(constructionData?.constructionStats?.amountCollected) || FALLBACK_CONSTRUCTION_STATS.amountCollected,
  };

  const wpNewsNodes = wpData?.newsItems?.nodes ?? [];
  const latestNews = wpNewsNodes.length > 0
    ? wpNewsNodes.map((node) => ({
      title: node.title,
      excerpt: stripHtml(node.excerpt),
      date: formatFrenchDate(node.date),
      slug: node.slug,
      image: node.featuredImage?.node?.sourceUrl || undefined,
    }))
    : FALLBACK_NEWS.slice(0, 2);

  const wpEventNodes = wpData?.events?.nodes ?? [];
  const upcomingEvents = wpEventNodes.length > 0
    ? wpEventNodes.map((e) => ({
      title: e.title,
      date: e.eventDetails?.eventDate || formatEventDate(e.date),
      time: e.eventDetails?.eventTime || 'Horaire à confirmer',
    }))
    : [
      { title: "Messe Solennelle de Saint Joseph", date: "19 MARS", time: "06:30 & 18:30" },
      { title: "Réunion du Comité de Construction", date: "22 MARS", time: "16:00" },
    ];

  const youtubeEmbedUrl = getYoutubeEmbedUrl(process.env.NEXT_PUBLIC_YOUTUBE_LIVE_URL);

  return (
    <main className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />

      {isDev && (
        <div className={`p-2 text-center text-xs font-bold uppercase tracking-widest ${wpData ? 'bg-green-100 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
          {wpData
            ? '● Mode Dev — Liaison WordPress Active'
            : '● Mode Dev — WordPress non détecté (données de démonstration affichées)'}
        </div>
      )}

      <HeroSection />

      {/* Stats Highlight Section */}
      <section className="py-10 sm:py-14 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto -mt-12 sm:-mt-16 md:-mt-24 relative z-30">
            <DonationProgress total={stats.total} collected={stats.collected} />
          </div>
        </div>
      </section>

      {/* News & Events Section */}
      <section className="py-14 sm:py-16 md:py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap justify-between items-end gap-3 mb-6 sm:mb-8">
                <div className="border-l-8 border-deep-red pl-4">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-800 uppercase tracking-tight">
                    Actualités
                  </h2>
                </div>
                <Link href="/news" className="text-sm sm:text-base text-deep-red font-bold hover:underline">
                  Voir tout →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {latestNews.map((news) => (
                  <NewsCard key={news.slug} {...news} />
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="mb-6 sm:mb-8 border-l-8 border-gold pl-4">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-800 uppercase tracking-tight">
                  Agenda
                </h2>
              </div>
              <div className="space-y-4 sm:space-y-6">
                {upcomingEvents.map((event, i) => (
                  <EventCard key={`${event.title}-${i}`} {...event} />
                ))}
              </div>

              <div className="mt-8 sm:mt-12 bg-soft-blue/20 p-6 sm:p-8 rounded-2xl border border-soft-blue/30">
                <h4 className="text-lg sm:text-xl font-bold text-slate-800 mb-3">Besoin de prières ?</h4>
                <p className="text-sm text-gray-600 mb-5">
                  Envoyez-nous vos intentions de prière, nous les porterons dans nos messes.
                </p>
                <Link
                  href="/contact?sujet=priere"
                  className="block text-center bg-white text-deep-red py-3 rounded-xl font-bold border border-deep-red/20 shadow-sm hover:shadow-md transition-shadow"
                >
                  Soumettre une intention
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Mass Embed Section */}
      <section className="py-14 sm:py-16 md:py-20 bg-deep-red text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-8 sm:gap-12">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl sm:text-4xl font-black mb-4 sm:mb-6 uppercase">Messe en Direct</h2>
            <p className="text-base sm:text-lg opacity-90 mb-6 sm:mb-8 leading-relaxed">
              Vous ne pouvez pas vous déplacer ? Rejoignez notre communauté en ligne
              chaque dimanche à 09h00 pour la messe solennelle retransmise en direct de notre paroisse.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/masses"
                className="bg-gold text-white px-6 py-3 rounded-full font-bold hover:bg-yellow-600 transition-colors shadow-lg"
              >
                Voir tous les horaires
              </Link>
              <span className="text-sm font-medium opacity-90">
                Dimanche à 09h00 (GMT)
              </span>
            </div>
          </div>
          <div className="md:w-1/2 w-full aspect-video bg-slate-950 rounded-2xl shadow-2xl overflow-hidden border-4 border-gold/30 flex items-center justify-center">
            {youtubeEmbedUrl ? (
              <iframe
                src={youtubeEmbedUrl}
                title="Messe en direct - Paroisse Jésus Miséricordieux d'Amadahomé"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-gold text-2xl">
                  ▶
                </div>
                <p className="text-gold font-bold text-lg mb-2">Retransmission Dominicale</p>
                <p className="text-sm text-gray-300 max-w-sm mx-auto">
                  Rendez-vous chaque dimanche à 09h00 pour suivre la messe solennelle en direct depuis Amadahomé.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
