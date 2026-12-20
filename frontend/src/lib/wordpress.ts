const API_URL = process.env.WORDPRESS_API_URL || 'http://localhost:8000/graphql';
const FETCH_TIMEOUT_MS = Number(process.env.WORDPRESS_FETCH_TIMEOUT_MS || 12000);
const REVALIDATE_SECONDS = Number(process.env.WORDPRESS_REVALIDATE_SECONDS || 300);

export type ConstructionStageStatus = 'pending' | 'in_progress' | 'completed';

export interface WPFeaturedImage {
    node?: {
        sourceUrl?: string | null;
        altText?: string | null;
    } | null;
}

export interface WPNewsNode {
    title: string;
    excerpt?: string | null;
    content?: string | null;
    slug: string;
    date: string;
    featuredImage?: WPFeaturedImage | null;
}

export interface WPEventNode {
    title: string;
    date: string;
    content?: string | null;
    eventDetails?: {
        eventDate?: string | null;
        eventTime?: string | null;
        eventLocation?: string | null;
    } | null;
}

export interface WPConstructionUpdateNode {
    constructionStats?: {
        totalBudget?: number | string | null;
        amountCollected?: number | string | null;
        remainingAmount?: number | string | null;
        progressPercentage?: number | string | null;
    } | null;
    constructionDetails?: {
        foundationStatus?: string | string[] | null;
        wallsStatus?: string | string[] | null;
        roofStatus?: string | string[] | null;
        interiorStatus?: string | string[] | null;
    } | null;
}

export interface WPMassNode {
    title: string;
    massDetails?: {
        massDay?: string | null;
        massMorning?: string | null;
        massEvening?: string | null;
    } | null;
}

export interface WPStaffNode {
    title: string;
    menuOrder?: number | null;
    staffDetails?: {
        staffRole?: string | null;
    } | null;
    featuredImage?: WPFeaturedImage | null;
}

export interface WPCommunityNode {
    title: string;
    menuOrder?: number | null;
    communityDetails?: {
        communityLeader?: string | null;
        communityPhone?: string | null;
        communitySchedule?: string | null;
        communityDescription?: string | null;
    } | null;
    featuredImage?: WPFeaturedImage | null;
}

export interface WPGalleryNode {
    title: string;
    galleryDetails?: {
        galleryCategory?: string | string[] | null;
    } | null;
    featuredImage?: WPFeaturedImage | null;
}

export interface WPFinancialReportNode {
    title: string;
    date: string;
    financialReportDetails?: {
        reportPeriod?: string | null;
        reportSummary?: string | null;
        reportPdfUrl?: string | null;
        reportCollected?: number | string | null;
        reportSpent?: number | string | null;
    } | null;
}

export interface HomeDataResponse {
    newsItems?: {
        nodes: WPNewsNode[];
    } | null;
    events?: {
        nodes: WPEventNode[];
    } | null;
}

export interface NormalizedNewsItem {
    title: string;
    excerpt: string;
    content?: string;
    date: string;
    slug: string;
    image?: string;
}

export interface NormalizedFinancialReport {
    title: string;
    period: string;
    summary: string;
    pdfUrl?: string;
    collected?: number;
    spent?: number;
}

export interface NormalizedStaffMember {
    name: string;
    role: string;
    image?: string;
}

export interface NormalizedCommunity {
    name: string;
    leader: string;
    phone: string;
    schedule?: string;
    description?: string;
    image?: string;
}

export const FALLBACK_STAFF: NormalizedStaffMember[] = [
    { name: "RP Paul AMAGLO", role: "Curé de la Paroisse" },
    { name: "RP Jean Bosco KETEHOULI", role: "1er Vicaire" },
    { name: "RP Stéphane ZIGGAR", role: "2e Vicaire" },
];

export const FALLBACK_COMMUNITIES: NormalizedCommunity[] = [
    {
        name: "Renouveau Charismatique",
        leader: "À renseigner dans WordPress",
        phone: "+228 90 00 00 00",
        schedule: "Prière hebdomadaire",
        description: "Communauté de prière, de louange et d’évangélisation dans l’Esprit Saint.",
    },
    {
        name: "Gethsémani",
        leader: "À renseigner dans WordPress",
        phone: "+228 90 00 00 00",
        schedule: "Rencontre hebdomadaire",
        description: "Communauté d’adoration, d’intercession et de vie fraternelle.",
    },
    {
        name: "Légion de Marie",
        leader: "À renseigner dans WordPress",
        phone: "+228 90 00 00 00",
        schedule: "Réunion hebdomadaire",
        description: "Mouvement marial dédié à la prière du chapelet et à l’apostolat auprès des familles et des malades.",
    },
    {
        name: "Sainte Cécile",
        leader: "À renseigner dans WordPress",
        phone: "+228 90 00 00 00",
        schedule: "Répétitions hebdomadaires",
        description: "Chorale paroissiale animant les célébrations liturgiques et grandes fêtes.",
    },
];

// Consistent fallback data used when WordPress is unreachable or not yet populated
export const FALLBACK_CONSTRUCTION_STATS = {
    totalBudget: 500_000_000,
    amountCollected: 150_000_000,
};

export const FALLBACK_NEWS: NormalizedNewsItem[] = [
    {
        title: "Avancée des travaux : La dalle du niveau inférieur est coulée",
        excerpt: "Une étape majeure a été franchie cette semaine dans la construction de notre nouvelle église grâce à la mobilisation de toute la communauté.",
        content: "<p>Une étape majeure a été franchie cette semaine dans la construction de notre nouvelle église à Amadahomé. Grâce à la générosité des fidèles et au dévouement des équipes sur le chantier, le coulage de la dalle du niveau inférieur s'est achevé dans de très bonnes conditions.</p><p>Les prochains travaux concerneront l'élévation des murs porteurs et la préparation de la charpente. Nous remercions chaleureusement tous les donateurs et invitons chacun à poursuivre cet élan de solidarité.</p>",
        date: "12 MARS 2026",
        slug: "avancee-travaux-dalle",
        image: "/hero-church.png",
    },
    {
        title: "Appel spécial aux donateurs pour la toiture",
        excerpt: "Nous entrons dans une phase cruciale du projet. Votre générosité est plus que jamais sollicitée pour couvrir la maison de Dieu.",
        content: "<p>Nous entrons dans une phase décisive de la construction : l'acquisition et la pose de la charpente et de la toiture. Cette étape protégera durablement la structure déjà édifiée.</p><p>Vous pouvez contribuer par T-Money, Flooz, virement bancaire ou directement au secrétariat paroissial. Chaque contribution, même modeste, compte énormément.</p>",
        date: "05 MARS 2026",
        slug: "appel-donateurs-toiture",
        image: "/hero-church.png",
    },
    {
        title: "Préparation de la fête patronale de la Miséricorde",
        excerpt: "Rejoignez les commissions liturgiques, d'accueil et d'organisation pour préparer ensemble notre fête patronale.",
        content: "<p>Les préparatifs de la fête de la Divine Miséricorde battent leur plein dans notre paroisse. Les différentes commissions (liturgie, chorales, accueil, logistique) se réunissent chaque samedi après la messe matinale.</p><p>Tous les fidèles, jeunes et adultes, sont invités à s'inscrire au secrétariat pour participer à l'organisation.</p>",
        date: "01 MARS 2026",
        slug: "preparation-fete-patronale",
    },
    {
        title: "Retraite spirituelle des jeunes de la paroisse",
        excerpt: "Un temps fort de prière, d'enseignement et de fraternité ouvert à tous les jeunes et mouvements paroissiaux.",
        content: "<p>La pastorale des jeunes organise une journée de retraite spirituelle placée sous le signe de la confiance et de l'espérance. Au programme : louange, enseignements, temps de confession, adoration du Saint-Sacrement et messe de clôture.</p>",
        date: "22 FEV 2026",
        slug: "retraite-spirituelle-jeunes",
    },
];

export const FALLBACK_FINANCIAL_REPORTS: NormalizedFinancialReport[] = [
    {
        title: "Rapport Financier - Trimestre 1 2026",
        period: "Janvier - Mars 2026",
        summary: "Détail des dons collectés (quêtes spéciales, transferts mobiles, virements) et des dépenses liées aux fondations et à la dalle.",
        collected: 45_000_000,
        spent: 41_200_000,
    },
    {
        title: "Bilan Annuel du Chantier 2025",
        period: "Année 2025",
        summary: "Synthèse complète des recettes et investissements en matériaux et main-d'œuvre pour l'exercice 2025.",
        collected: 105_000_000,
        spent: 98_500_000,
    },
];

export function stripHtml(html?: string | null): string {
    if (!html) return '';
    return html
        .replace(/<[^>]*>?/gm, '')
        .replace(/&#8230;|&hellip;/g, '...')
        .replace(/&#8217;|&rsquo;/g, "'")
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .trim();
}

const FRENCH_MONTHS = ['JAN', 'FEV', 'MAR', 'AVR', 'MAI', 'JUI', 'JUL', 'AOU', 'SEP', 'OCT', 'NOV', 'DEC'];

export function formatFrenchDate(dateStr: string): string {
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return dateStr;
    const day = String(date.getDate()).padStart(2, '0');
    return `${day} ${FRENCH_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatEventDate(dateStr: string): string {
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return dateStr;
    const day = String(date.getDate()).padStart(2, '0');
    return `${day} ${FRENCH_MONTHS[date.getMonth()]}`;
}

export function extractSelectValue(value?: string | string[] | null): string {
    if (Array.isArray(value)) return value[0] || '';
    return value || '';
}

export function normalizeStageStatus(
    value: string | string[] | null | undefined,
    fallback: ConstructionStageStatus
): ConstructionStageStatus {
    const raw = extractSelectValue(value);
    if (raw === 'pending' || raw === 'in_progress' || raw === 'completed') {
        return raw;
    }
    return fallback;
}

export function formatFcfa(amount: number): string {
    return new Intl.NumberFormat('fr-FR').format(Math.round(amount));
}

export async function fetchAPI<T = Record<string, unknown>>(
    query: string,
    { variables }: { variables?: Record<string, unknown> } = {}
): Promise<T | null> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                query,
                variables,
            }),
            signal: controller.signal,
            next: { revalidate: REVALIDATE_SECONDS },
        });

        if (!res.ok) {
            console.error(`[WordPress HTTP Error] ${res.status} ${res.statusText}`);
            return null;
        }

        const json = (await res.json()) as { data?: T; errors?: unknown[] };
        if (json.errors) {
            console.error('[WordPress API Error]', JSON.stringify(json.errors, null, 2));
            return null;
        }
        return json.data ?? null;
    } catch (error) {
        console.error('[WordPress Connection Error]', error);
        return null;
    } finally {
        clearTimeout(timeoutId);
    }
}

export async function getHomeData(): Promise<HomeDataResponse | null> {
    return await fetchAPI<HomeDataResponse>(`
        query HomeData {
            newsItems(first: 2) {
                nodes {
                    title
                    excerpt
                    slug
                    date
                    featuredImage {
                        node {
                            sourceUrl
                        }
                    }
                }
            }
            events(first: 3) {
                nodes {
                    title
                    date
                    content
                    eventDetails {
                        eventDate
                        eventTime
                        eventLocation
                    }
                }
            }
        }
    `);
}

export async function getAllNews(first = 20): Promise<WPNewsNode[]> {
    const data = await fetchAPI<{ newsItems?: { nodes: WPNewsNode[] } }>(`
        query AllNews($first: Int!) {
            newsItems(first: $first) {
                nodes {
                    title
                    excerpt
                    slug
                    date
                    featuredImage {
                        node {
                            sourceUrl
                        }
                    }
                }
            }
        }
    `, { variables: { first } });
    return data?.newsItems?.nodes || [];
}

export async function getNewsBySlug(slug: string): Promise<WPNewsNode | null> {
    const data = await fetchAPI<{ newsItem?: WPNewsNode | null }>(`
        query NewsBySlug($slug: ID!) {
            newsItem(id: $slug, idType: SLUG) {
                title
                excerpt
                content
                slug
                date
                featuredImage {
                    node {
                        sourceUrl
                        altText
                    }
                }
            }
        }
    `, { variables: { slug } });
    return data?.newsItem || null;
}

export async function getConstructionData(): Promise<WPConstructionUpdateNode | null> {
    const data = await fetchAPI<{ constructionUpdates?: { nodes: WPConstructionUpdateNode[] } }>(`
        query ConstructionData {
            constructionUpdates(first: 1) {
                nodes {
                    constructionStats {
                        totalBudget
                        amountCollected
                        remainingAmount
                        progressPercentage
                    }
                    constructionDetails {
                        foundationStatus
                        wallsStatus
                        roofStatus
                        interiorStatus
                    }
                }
            }
        }
    `);
    return data?.constructionUpdates?.nodes?.[0] || null;
}

export async function getMassesData(): Promise<WPMassNode[]> {
    const data = await fetchAPI<{ masses?: { nodes: WPMassNode[] } }>(`
        query MassesData {
            masses(first: 20) {
                nodes {
                    title
                    massDetails {
                        massDay
                        massMorning
                        massEvening
                    }
                }
            }
        }
    `);
    return data?.masses?.nodes || [];
}

export async function getStaffData(): Promise<WPStaffNode[]> {
    const data = await fetchAPI<{ staffMembers?: { nodes: WPStaffNode[] } }>(`
        query StaffData {
            staffMembers(first: 30, where: { orderby: { field: MENU_ORDER, order: ASC } }) {
                nodes {
                    title
                    menuOrder
                    staffDetails {
                        staffRole
                    }
                    featuredImage {
                        node {
                            sourceUrl
                        }
                    }
                }
            }
        }
    `);
    return data?.staffMembers?.nodes || [];
}

export async function getCommunitiesData(first = 100): Promise<WPCommunityNode[]> {
    const data = await fetchAPI<{ communities?: { nodes: WPCommunityNode[] } }>(`
        query CommunitiesData($first: Int!) {
            communities(first: $first, where: { orderby: { field: MENU_ORDER, order: ASC } }) {
                nodes {
                    title
                    menuOrder
                    communityDetails {
                        communityLeader
                        communityPhone
                        communitySchedule
                        communityDescription
                    }
                    featuredImage {
                        node {
                            sourceUrl
                            altText
                        }
                    }
                }
            }
        }
    `, { variables: { first } });
    return data?.communities?.nodes || [];
}

export async function getGalleryData(first = 50): Promise<WPGalleryNode[]> {
    const data = await fetchAPI<{ galleryItems?: { nodes: WPGalleryNode[] } }>(`
        query GalleryData($first: Int!) {
            galleryItems(first: $first) {
                nodes {
                    title
                    galleryDetails {
                        galleryCategory
                    }
                    featuredImage {
                        node {
                            sourceUrl
                            altText
                        }
                    }
                }
            }
        }
    `, { variables: { first } });
    return data?.galleryItems?.nodes || [];
}

export async function getFinancialReports(): Promise<WPFinancialReportNode[]> {
    const data = await fetchAPI<{ financialReports?: { nodes: WPFinancialReportNode[] } }>(`
        query FinancialReportsData {
            financialReports(first: 20) {
                nodes {
                    title
                    date
                    financialReportDetails {
                        reportPeriod
                        reportSummary
                        reportPdfUrl
                        reportCollected
                        reportSpent
                    }
                }
            }
        }
    `);
    return data?.financialReports?.nodes || [];
}
