import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import DonationProgress from '@/components/DonationProgress';
import NewsCard from '@/components/NewsCard';
import EventCard from '@/components/EventCard';
import FacebookCommunitySection from '@/components/FacebookCommunitySection';
import { CELEBRATION_VENUES, PARISH_INFO } from '@/lib/parish-config';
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
      location: e.eventDetails?.eventLocation || undefined,
    }))
    : [
      {
        title: "Triduum de Prière & Bénédictions",
        date: "28-30 DEC",
        time: "Chaque soir à 18h30",
        location: "À la Paroisse · Amadahomé",
      },
      {
        title: "Solennité de Sainte Marie, Mère de Dieu",
        date: "01 JAN",
        time: "04h30 · 06h30 · 09h30",
        location: "Paroisse, Sœurs NDT & Mère du Divin Amour",
      },
      {
        title: "Solennité de l’Épiphanie du Seigneur",
        date: "03 JAN",
        time: "06h00 · 08h30 · 10h30 · 18h00",
        location: "Paroisse, Sœurs NDT & Mère du Divin Amour",
      },
    ];

  const youtubeEmbedUrl = getYoutubeEmbedUrl(process.env.NEXT_PUBLIC_YOUTUBE_LIVE_URL);

  return (
    <main className="min-h-screen flex flex-col bg-ivory text-slate-900">
      <Header />

      {isDev && (
        <div className={`p-2 text-center text-xs font-bold uppercase tracking-widest ${wpData ? 'bg-green-100 text-green-700' : 'bg-amber-50 text-amber-800'}`}>
          {wpData
            ? '● Mode Dev — Liaison WordPress Active'
            : '● Mode Dev — WordPress non détecté (données paroissiales PJMA affichées)'}
        </div>
      )}

      <HeroSection />

      {/* Construction Fundraising Card */}
      <section className="py-8 sm:py-12 bg-ivory">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto -mt-16 sm:-mt-20 md:-mt-28 relative z-30">
            <DonationProgress total={stats.total} collected={stats.collected} showCta />
          </div>
        </div>
      </section>

      {/* Spiritual Identity & 3 Celebration Venues (Inspired by PJMA Facebook) */}
      <section className="py-12 sm:py-16 md:py-20 bg-ivory">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Nos 3 lieux de célébration */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-md border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-[0.2em] text-mercy-blue mb-1">
                      {PARISH_INFO.mottos.trilogy}
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                      Nos 3 Lieux de Célébration
                    </h2>
                  </div>
                  <Link
                    href="/masses"
                    className="text-sm font-bold text-deep-red hover:text-gold transition-colors"
                  >
                    Tous les horaires →
                  </Link>
                </div>

                <div className="space-y-4">
                  {CELEBRATION_VENUES.map((venue) => (
                    <div
                      key={venue.name}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                        venue.isPrimary
                          ? 'bg-gradient-to-r from-red-50/70 to-amber-50/50 border-gold/40'
                          : 'bg-ivory border-slate-200/70 hover:border-mercy-blue/30'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
                        <div>
                          <h3 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
                            <span>{venue.shortName}</span>
                            {venue.isPrimary && (
                              <span className="text-[10px] uppercase tracking-wider font-extrabold bg-deep-red text-white px-2.5 py-0.5 rounded-full">
                                Siège
                              </span>
                            )}
                          </h3>
                          <p className="text-xs text-slate-500">{venue.subtitle}</p>
                        </div>
                        <span className="inline-block text-xs sm:text-sm font-black text-deep-red bg-white px-3 py-1.5 rounded-xl border border-deep-red/15 shadow-xs self-start sm:self-center">
                          Dim. : {venue.sundayTimes}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600">{venue.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-600">
                <span>
                  <strong className="text-mercy-blue">Adoration :</strong> Jeudis après la messe de 18h30
                </span>
                <span>
                  <strong className="text-deep-red">Confessions :</strong> Samedis dès 16h00
                </span>
              </div>
            </div>

            {/* Right: Dévotion à la Divine Miséricorde */}
            <div className="lg:col-span-5 bg-slate-900 rounded-3xl overflow-hidden shadow-xl text-white flex flex-col justify-between relative">
              <div className="relative h-56 sm:h-64 w-full">
                <Image
                  src="/divine-mercy-rays.jpg"
                  alt="Rayons de la Divine Miséricorde — Paroisse Jésus Miséricordieux d'Amadahomé"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                <span className="absolute top-4 left-4 bg-white/15 backdrop-blur-md border border-white/25 text-gold-light text-[11px] font-bold uppercase tracking-widest px-3.5 py-1 rounded-full">
                  Dévotion Patronale
                </span>
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between -mt-6 relative z-10">
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-gold-light italic mb-3">
                    &laquo; {PARISH_INFO.mottos.mercy} &raquo;
                  </h3>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-5">
                    Inspirée par les deux rayons jaillissant du Cœur de Jésus — le rayon pâle (l&apos;Eau qui justifie) et le rayon rouge (le Sang qui donne vie) — notre paroisse vous invite chaque jour à l&apos;Heure de la Miséricorde à <strong className="text-white">15h00</strong>.
                  </p>
                </div>

                <div className="space-y-3">
                  <Link
                    href="/contact?sujet=priere"
                    className="block text-center bg-gradient-to-r from-gold to-amber-500 hover:from-gold-light hover:to-gold text-slate-950 py-3.5 rounded-full font-extrabold text-sm sm:text-base transition-all shadow-lg"
                  >
                    Confier une intention de prière
                  </Link>
                  <Link
                    href="/parish"
                    className="block text-center text-xs sm:text-sm font-semibold text-sky-200 hover:text-white transition-colors"
                  >
                    Découvrir l&apos;équipe presbytérale et notre mission →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News & Events Section */}
      <section className="py-14 sm:py-18 md:py-22 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap justify-between items-end gap-3 mb-7 sm:mb-9">
                <div className="border-l-4 border-deep-red pl-4">
                  <span className="block text-xs font-bold uppercase tracking-[0.2em] text-gold mb-1">
                    Vie de la Paroisse
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                    Actualités &amp; Temps Forts
                  </h2>
                </div>
                <Link href="/news" className="text-sm sm:text-base text-deep-red font-bold hover:text-gold transition-colors">
                  Toutes les actualités →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {latestNews.map((news) => (
                  <NewsCard key={news.slug} {...news} />
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="mb-7 sm:mb-9 border-l-4 border-gold pl-4">
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-mercy-blue mb-1">
                  Rendez-vous
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                  Agenda Pastoral
                </h2>
              </div>
              <div className="space-y-4">
                {upcomingEvents.map((event, i) => (
                  <EventCard key={`${event.title}-${i}`} {...event} />
                ))}
              </div>

              <div className="mt-7 bg-gradient-to-br from-blue-50 to-ivory p-6 rounded-2xl border border-mercy-blue/15">
                <h4 className="font-display text-2xl font-bold text-mercy-blue mb-2">
                  Rejoindre une communauté
                </h4>
                <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                  Chorales, groupes de prière, mouvements mariaux et pastorale des jeunes : trouvez votre place au sein de la PJMA.
                </p>
                <Link
                  href="/communities"
                  className="block text-center bg-mercy-blue hover:bg-slate-900 text-white py-3 rounded-xl font-bold text-sm transition-colors shadow-sm"
                >
                  Explorer les communautés
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facebook Community Section (Direct link to https://www.facebook.com/PJM.Amadahome) */}
      <FacebookCommunitySection />

      {/* Live Mass Embed Section */}
      <section className="py-14 sm:py-18 md:py-22 bg-gradient-to-br from-deep-red via-crimson to-slate-950 text-white overflow-hidden relative">
        <div aria-hidden="true" className="absolute top-0 right-0 w-72 h-72 bg-gold/15 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-8 sm:gap-12 relative z-10">
          <div className="w-full md:w-1/2">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-gold-light mb-3">
              Célébrer en Communion · {PARISH_INFO.city}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4 sm:mb-5 leading-tight">
              Messes &amp; Prières en Direct
            </h2>
            <p className="text-base sm:text-lg text-white/90 mb-6 sm:mb-8 leading-relaxed">
              Vous êtes malade, en voyage ou dans la diaspora ? Unissez-vous à notre assemblée d&apos;Amadahomé
              pour les grandes messes dominicales, les triduums et les soirées d&apos;adoration et d&apos;intercession.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/masses"
                className="bg-gold hover:bg-gold-light text-slate-950 px-6 py-3 rounded-full font-extrabold text-sm sm:text-base transition-colors shadow-lg"
              >
                Voir tous les horaires
              </Link>
              <a
                href={PARISH_INFO.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white px-6 py-3 rounded-full font-semibold text-sm sm:text-base transition-colors"
              >
                Directs sur Facebook →
              </a>
            </div>
          </div>
          <div className="md:w-1/2 w-full aspect-video bg-slate-950 rounded-2xl shadow-2xl overflow-hidden border-2 border-gold/40 flex items-center justify-center relative">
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
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/20 border border-gold/50 flex items-center justify-center text-gold-light">
                  <svg className="w-7 h-7 fill-current ml-0.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="font-display text-2xl text-gold-light font-bold mb-2">
                  Retransmissions Paroissiales
                </p>
                <p className="text-sm text-slate-300 max-w-sm mx-auto mb-5">
                  Retrouvez nos messes solennelles, triduums et temps d&apos;intercession en direct sur nos chaînes Facebook et YouTube.
                </p>
                <a
                  href={PARISH_INFO.social.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-colors"
                >
                  Ouvrir la page Facebook PJMA
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
