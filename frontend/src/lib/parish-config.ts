export interface CelebrationVenue {
    name: string;
    shortName: string;
    subtitle: string;
    sundayTimes: string;
    feastTimes: string;
    note: string;
    isPrimary?: boolean;
}

export const PARISH_INFO = {
    name: "Paroisse Jésus Miséricordieux d’Amadahomé",
    shortName: "Jésus Miséricordieux",
    acronym: "PJMA",
    archdiocese: "Archidiocèse de Lomé",
    archbishop: "Mgr Isaac Jogues GAGLO",
    archbishopTitle: "Archevêque Métropolitain de Lomé",
    country: "Togo",
    city: "Lomé",
    district: "Quartier Amadahomé",
    addressLine: "Quartier Amadahomé, Lomé, Togo",
    addressHint: "Zone Amadahomé (Archidiocèse de Lomé)",
    capacity: "+4 000 fidèles",
    phoneDisplay: "+228 97 61 23 13",
    phoneShort: "97 61 23 13",
    phoneHref: "tel:+22897612313",
    email: "jesusmisericordieuxamadahome@gmail.com",
    emailHref: "mailto:jesusmisericordieuxamadahome@gmail.com",
    bio: "Faire connaître la Paroisse Jésus Miséricordieux d’Amadahomé et partager ses projets et visions avec le reste du monde.",
    mottos: {
        trilogy: "Prier • Célébrer • Partager",
        family: "Une communauté de foi, une famille en Christ",
        hope: "PJMA, une communauté de foi et d’espérance",
        mercy: "Jésus, j’ai confiance en Toi !",
        call: "Ensemble, vivons notre foi !",
    },
    social: {
        facebookUrl: "https://www.facebook.com/PJM.Amadahome",
        facebookHandle: "PJM.Amadahome",
        facebookFollowers: "7,8 K abonnés",
        youtubeUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/@PJM.Amadahome",
        tiktokUrl: process.env.NEXT_PUBLIC_TIKTOK_URL || "https://www.tiktok.com/search?q=Paroisse%20Jesus%20Misericordieux%20Amadahome",
    },
    secretariatHours: {
        weekdays: "Lun - Ven : 08h30 - 17h00",
        saturday: "Sam : 09h00 - 12h00",
    },
} as const;

export const CELEBRATION_VENUES: CelebrationVenue[] = [
    {
        name: "Église Paroissiale d’Amadahomé",
        shortName: "À la Paroisse",
        subtitle: "Siège paroissial — Amadahomé",
        sundayTimes: "06h00 · 08h30 · 10h30 · 18h00",
        feastTimes: "04h30 · 06h30 · 09h30 (Solennités)",
        note: "Messes quotidiennes du lundi au samedi à 06h30 et 18h30 (18h00 le samedi).",
        isPrimary: true,
    },
    {
        name: "Chez les Sœurs NDT",
        shortName: "Sœurs NDT",
        subtitle: "Chapelle des Sœurs Notre-Dame de la Trinité",
        sundayTimes: "07h00",
        feastTimes: "07h00 (Solennités & Fêtes)",
        note: "Célébration dominicale et grandes solennités au cœur du quartier.",
    },
    {
        name: "Communauté Mère du Divin Amour",
        shortName: "Mère du Divin Amour",
        subtitle: "Station secondaire — Amadahomé",
        sundayTimes: "09h00",
        feastTimes: "09h00 (Solennités & Fêtes)",
        note: "Messe dominicale, temps de louange et célébrations des fêtes liturgiques.",
    },
];

export const SPIRITUAL_HIGHLIGHTS = [
    {
        title: "Heure de la Miséricorde",
        schedule: "Chaque jour à 15h00",
        description:
            "Prière du Chapelet de la Divine Miséricorde en union avec toute l’Église : « Jésus, j’ai confiance en Toi ! »",
    },
    {
        title: "Adoration & Intercession",
        schedule: "Jeudis après la messe de 18h30",
        description:
            "Exposition du Saint-Sacrement, louange, enseignements bibliques et intercession pour les familles et les malades.",
    },
    {
        title: "Sacrement de Réconciliation",
        schedule: "Samedis à partir de 16h00",
        description:
            "Les prêtres de la paroisse accueillent les fidèles pour les confessions et l’accompagnement spirituel.",
    },
    {
        title: "Triduums & Enseignements",
        schedule: "Temps forts liturgiques à 18h30",
        description:
            "Trois jours de prière, d’enseignement et de bénédictions avant les grandes solennités et le passage de l’année.",
    },
] as const;
