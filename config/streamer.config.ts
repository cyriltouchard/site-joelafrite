// ========================================
// CONFIGURATION DU SITE STREAMER
// ========================================
// Ce fichier contient toutes les données personnalisables du site.
// Modifiez ces valeurs pour créer un nouveau site pour un autre streamer.

export interface StreamerConfig {
  // Informations de base
  identity: {
    name: string;
    displayName: string;
    tagline: string;
    bio: string;
    avatar: string;
  };

  // Thème et couleurs
  theme: {
    primaryColor: string;      // Couleur principale (format hex)
    secondaryColor: string;     // Couleur secondaire (format hex)
    gradientFrom: string;       // Début du gradient
    gradientTo: string;         // Fin du gradient
  };

  // Liens réseaux sociaux
  social: {
    twitch: string;
    twitter?: string;
    instagram?: string;
    tiktok?: string;
    youtube?: string;
    discord?: string;
  };

  // Statistiques à afficher
  stats: {
    followers: {
      value: string;
      label: string;
    };
    experience: {
      value: string;
      label: string;
    };
    vibes: {
      value: string;
      label: string;
    };
  };

  // Jeux / Tags
  games: Array<{
    name: string;
    color: "primary" | "secondary";
  }>;

  // Setup Gaming
  setup: {
    image: string;
    title: string;
    description: string;
    specs: Array<{
      icon: string;
      title: string;
      description: string;
    }>;
  };

  // Partenaires
  partners: Array<{
    name: string;
    logo?: string;           // Chemin vers le logo
    link: string;            // Lien vers le site du partenaire
    code: string;            // Code promo
    isIcon?: boolean;        // Utiliser une icône au lieu d'un logo
  }>;

  // SEO & Métadonnées
  seo: {
    title: string;
    description: string;
    keywords?: string[];
    author?: string;
  };

  // Crédit développeur (optionnel)
  credit?: {
    name: string;
    link: string;
  };
}

// ========================================
// CONFIGURATION JOELAFRITE - ARK X FRITES
// ========================================
export const streamerConfig: StreamerConfig = {
  identity: {
    name: "Joelafrite",
    displayName: "Joelafrite",
    tagline: "Survivre... et Manger des Frites 🍟",
    bio: "Bienvenue dans la Tribu ! Ici on tryhard sur Ark Survival Ascended, on apprivoise des T-Rex et on débat sur la meilleure sauce pour les frites. Installe-toi, le feu de camp est allumé. 🔥🦖",
    avatar: "/image/avatar.jpg",
  },

  theme: {
    primaryColor: "#00FF7F",     // Vert émeraude lumineux (Jungle électrique)
    secondaryColor: "#BFFF00",   // Lime vif (Néons tropicaux)
    gradientFrom: "#00FF7F",     // Vert émeraude
    gradientTo: "#BFFF00",       // Lime vif
  },

  social: {
    twitch: "https://www.twitch.tv/joelafritt_",
    youtube: "https://www.youtube.com/channel/UC82FmWn0l9OPCtZ4n49fi0Q",
    instagram: "https://www.instagram.com/joelafritt_/",
    discord: "https://discord.com/invite/rjHpKYSQCQ",
  },

  stats: {
    followers: {
      value: "6.1k",
      label: "Followers",
    },
    experience: {
      value: "3 Ans+",
      label: "Expérience",
    },
    vibes: {
      value: "100%",
      label: "Good Vibes",
    },
  },

  games: [
    { name: "#ArkAscended", color: "primary" },
    { name: "#Survival", color: "secondary" },
    { name: "#Tryhard", color: "primary" },
  ],

  setup: {
    image: "/image/setup-gaming.jpg",
    title: "Mon Setup Gaming",
    description: "Configuration complète pour le streaming et le gaming 🎮",
    specs: [
      {
        icon: "Monitor",
        title: "PC Principal",
        description: "Intel i9-13900KF • MSI RTX 4080 Gaming X Trio 16Go • 32Go RAM Corsair 6000Mhz",
      },
      {
        icon: "TrendingUp",
        title: "Périphériques",
        description: "SteelSeries Apex Pro • Logitech G502 X Plus • SteelSeries Artica Nova Pro Wireless",
      },
      {
        icon: "Heart",
        title: "Setup Stream",
        description: "SteelSeries Alias Pro • Elgato Facecam Pro • Samsung Odyssey G7 27\" • Elgato Streamdeck",
      },
    ],
  },

  partners: [
    {
      name: "HOLY",
      logo: "/image/HOLY_Logo_1_280x.png",
      link: "https://fr.holy.com/?ref=JoeLaFritt",
      code: "",
    },
  ],

  seo: {
    title: "Joelafrite - Streamer Ark Survival Ascended",
    description: "Bienvenue dans la Tribu ! Tryhard sur Ark, apprivoisement de dinos et débats sur les frites. Rejoins le feu de camp !",
    keywords: ["Twitch", "Streamer", "Gaming", "Ark Survival Ascended", "Ark", "Joelafrite", "Frites"],
    author: "Joelafrite",
  },

  credit: {
    name: "CyrilDev",
    link: "https://cyriltouchard.github.io/portfolio",
  },
};

// Export par défaut
export default streamerConfig;
