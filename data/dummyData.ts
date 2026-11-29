export type DeviceRequirements = {
    os: string;
    processor: string;
    memory: string;
    graphics: string;
    directX: string;
    storage: string;
    input: string;
};

export type GamePlatform = "pc" | "mobile";

export type PlatformRequirements = {
    label: string;
    minimum?: Partial<DeviceRequirements>;
    recommended?: Partial<DeviceRequirements>;
    estimated?: boolean;
    note?: string;
    sourceUrl?: string;
};

export type Game = {
    id: number;
    slug: string;
    img: string;
    title: string;
    fullTitle: string;
    genre: string;
    comingSoon: boolean;
    summary: string;
    description: string;
    platforms: string[];
    status: string;
    storeUrl?: string;
    requirements?: Partial<Record<GamePlatform, PlatformRequirements>>;
    privacyPolicy?: {
        effectiveAt: string;
        effectiveLabel: string;
        updatedAt: string;
        updatedLabel: string;
    };
};

export const OurGamesData: Game[] = [
    {
        id: 1,
        slug: "side-hustle",
        img: "/images/cover1.png",
        title: "Side Hustle",
        fullTitle: "Side Hustle: Grill and Grind",
        genre: "Simulation",
        comingSoon: false,
        summary: "Build your own Filipino barbecue business, one order at a time.",
        description: "Run a street-side barbecue stall in a Filipino-inspired simulation. Shop for ingredients, cook over charcoal, serve customers, and manage your budget as you grow your business. Side Hustle is playable in Early Access, with more content and improvements in development.",
        platforms: ["Windows PC", "Android"],
        status: "Early Access",
        storeUrl: "https://mayaristudio.itch.io/side-hustle",
        requirements: {
          pc: {
            label: "Windows PC",
            estimated: true,
            minimum: {
                os: "Windows 10 (64-bit)",
                processor: "Intel Core i3-8100 or AMD Ryzen 3 1200",
                memory: "8 GB RAM",
                graphics: "NVIDIA GTX 750 Ti or AMD Radeon RX 560",
                directX: "Version 11",
                storage: "1.2 GB available space",
                input: "Keyboard and mouse",
            },
            recommended: {
                os: "Windows 10 / 11 (64-bit)",
                processor: "Intel Core i5-10400 or AMD Ryzen 5 3600",
                memory: "16 GB RAM",
                graphics: "NVIDIA GTX 1650 or AMD Radeon RX 580",
                directX: "Version 11",
                storage: "1.2 GB available space; SSD recommended",
                input: "Keyboard and mouse",
            },
            note: "These are preliminary estimates, not fully benchmarked specifications. Performance varies with hardware, settings, and game version. Requirements may change during Early Access.",
            sourceUrl: "https://mayaristudio.itch.io/side-hustle",
          },
          mobile: {
            label: "Android",
            estimated: true,
            minimum: {
                os: "Android 10 or later (64-bit)",
                processor: "Snapdragon 778G or MediaTek Dimensity 1080",
                memory: "6 GB RAM",
                graphics: "Adreno 642L or Mali-G68 class GPU",
                storage: "2 GB available space",
                input: "Touchscreen",
            },
            recommended: {
                os: "Android 12 or later (64-bit)",
                processor: "Snapdragon 8 Gen 2 or MediaTek Dimensity 9200",
                memory: "8 GB RAM or more",
                graphics: "Adreno 740 or Immortalis-G715 class GPU",
                storage: "3 GB available space",
                input: "Touchscreen",
            },
            note: "Provisional Android hardware targets; device testing is pending. These estimates do not guarantee performance or compatibility. Actual requirements depend on the Android build, graphics settings, GPU drivers, and device cooling, and will be updated after testing. Android only; iOS is not currently supported.",
          },
        },
        privacyPolicy: {
            effectiveAt: "2026-11-22",
            effectiveLabel: "November 22, 2026",
            updatedAt: "2026-11-29",
            updatedLabel: "November 29, 2026",
        },
    },
    {
        id: 2,
        slug: "aniwa",
        img: "/images/aniwa.png",
        title: "Aniwa",
        fullTitle: "Aniwa",
        genre: "To be announced",
        comingSoon: true,
        summary: "An upcoming game from Mayari Studios. More details coming soon.",
        description: "Aniwa is an upcoming Mayari Studios game. Gameplay details, platforms, and a release date will be shared in future announcements. Follow the studio for updates as we reveal more.",
        platforms: [],
        status: "Coming soon",
    },
    {
        id: 3,
        slug: "bakunawa",
        img: "/images/bakunawa.png",
        title: "Bakunawa",
        fullTitle: "Bakunawa",
        genre: "To be announced",
        comingSoon: true,
        summary: "An upcoming game from Mayari Studios. More details coming soon.",
        description: "Bakunawa is an upcoming Mayari Studios game. Gameplay details, platforms, and a release date will be shared in future announcements. Follow the studio for updates as we reveal more.",
        platforms: [],
        status: "Coming soon",
    }
]

export const TrailersData = [
    {
        id: 1,
        img: "/images/cover1.png",
        title: "Game title / Official Trailer",
    },
    {
        id: 2,
        img: "/images/cover1.png",
        title: "Game title / Official Trailer",
    },
]
