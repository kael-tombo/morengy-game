import type { Dictionary } from "@/lib/i18n";

/** French dictionary — must match the English shape exactly. */
export const fr: Dictionary = {
  meta: {
    languageLabel: "Langue",
    contentNotice:
      "La version malgache de cette page est en préparation. Les passages non traduits apparaissent en français.",
    unreviewedNotice:
      "Cette traduction n'a pas encore été relue par un linguiste malgache et peut être ajustée.",
    heritageReview:
      "Déclaration patrimoniale provisoire — en attente de relecture linguistique.",
  },

  nav: {
    home: "Accueil",
    game: "Le Jeu",
    fighters: "Combattants",
    world: "Explorer Madagascar",
    legends: "Hall des Légendes",
    media: "Médias",
    news: "Actualités",
    roadmap: "Feuille de route",
    about: "À propos de MORAINGY",
    heritage: "Patrimoine culturel",
    diaspora: "Diaspora",
    community: "Communauté",
    submitFighter: "Proposer un combattant",
    faq: "FAQ",
    contact: "Contact",
    credits: "Crédits",
    legal: "Mentions légales & confidentialité",
    waitlist: "Accès au jeu",
    menuLabel: "Ouvrir le menu",
    closeLabel: "Fermer le menu",
    skipToContent: "Aller au contenu",
  },

  common: {
    viewAll: "Tout voir",
    readMore: "Lire la suite",
    learnMore: "En savoir plus",
    backHome: "Retour à l'accueil",
    search: "Rechercher",
    filter: "Filtrer",
    clear: "Effacer",
    all: "Tous",
    close: "Fermer",
    results: "résultats",
    noResults: "Aucun enregistrement ne correspond à votre recherche.",
    comingSoon: "Bientôt disponible",
    fictional: "Fictif",
    proposed: "Proposé",
    concept: "Concept",
    freeAccess: "Accès gratuit",
    inDevelopment: "En développement",
    notFoundTitle: "Page introuvable",
    notFoundBody:
      "La page que vous recherchez n'existe pas ou a été déplacée.",
    corrections:
      "Les corrections sont bienvenues via le parcours communautaire de proposition et de relecture.",
    sourcesLabel: "Sources",
    evidenceLabel: "Preuves d'activité",
    verificationLabel: "Vérification",
    rightsLabel: "Statut des droits",
    researchCandidate: "Candidat à la recherche",
    noSources: "Aucune source publique enregistrée pour le moment.",
  },

  status: {
    AVAILABLE: "Disponible",
    IN_DEVELOPMENT: "En développement",
    PROTOTYPE: "Prototype",
    PLANNED: "Planifié",
    VISION: "Vision à long terme",
    RESEARCH_CANDIDATE: "Candidat à la recherche",
    UNDER_REVIEW: "En cours de relecture",
    APPROVED: "Approuvé",
    PUBLISHED: "Publié",
    WITHDRAWN: "Retiré",
    PROPOSED: "Proposé",
    COMPLETED: "Terminé",
    UNDER_VALIDATION: "En validation",
    DEFERRED: "Reporté",
  },

  home: {
    heroKicker: "Un jeu de combat né à Madagascar",
    heroTitle: "Chaque combattant. Chaque région. Chaque génération.",
    heroSubtitle:
      "Découvrez un jeu de combat né du patrimoine martial de Madagascar. Vivez ses traditions, rencontrez ses combattants et préservez les histoires des générations à travers un voyage inoubliable sur toute l'île.",
    ctaGame: "Découvrir le jeu",
    ctaFighters: "Explorer les combattants",
    ctaHeritage: "Découvrir notre patrimoine",
    devStatus:
      "En développement. Le code de combat est écrit ; il n'y a encore ni version jouable ni date de sortie.",
    soulTitle: "Plus qu'un combat. Un patrimoine vivant.",
    soulBody:
      "MORAINGY existe pour se souvenir des combattants historiques, célébrer les combattants contemporains, préserver les traditions régionales, relier la diaspora à Madagascar et inspirer les générations futures. Le jeu doit être appréciable par lui-même ; le patrimoine doit rester authentique par lui-même.",
    featuredTitle: "Combattants à l'honneur",
    featuredSub:
      "Un premier registre de recherche des combattants malgaches — traditionnels et modernes. Chaque entrée est un candidat à la recherche avec des preuves documentées. Aucun personnage jouable n'a encore été annoncé.",
    worldTitle: "Explorer Madagascar",
    worldSub:
      "Des communautés du grand sud aux villages du grand nord — le monde proposé du jeu, fondé sur la recherche documentée et des propositions clairement étiquetées.",
    gameplayTitle: "L'expérience de jeu",
    generationsTitle: "Des générations de légendes",
    generationsSub:
      "Chaque combattant historique mérite d'être honoré, quelle que soit sa notoriété.",
    legendsTitle: "Le Hall des Légendes",
    legendsBody:
      "Une archive culturelle intégrée au jeu. Les biographies vérifiées et les mémoriaux de base seront toujours gratuits.",
    diasporaTitle: "Un message à la diaspora",
    diasporaBody:
      "Où que vivent les familles malgaches dans le monde, MORAINGY est conçu pour les relier à Madagascar — par la langue, les combattants, les paysages, la musique et les traditions.",
    roadmapTitle: "La route à venir",
    mediaTitle: "Médias & développement",
    mediaSub:
      "Travaux conceptuels et actualités du développement. Les vraies images de gameplay n'apparaîtront ici que lorsqu'elles existeront.",
    communityTitle: "Aidez à préserver l'héritage",
    communityBody:
      "Joueurs, combattants, familles, photographes, historiens et praticiens culturels — vos souvenirs et informations vérifiés peuvent enrichir l'archive.",
    finalTitle: "Chaque histoire mérite d'être gardée en mémoire.",
    finalBody:
      "Rejoignez la communauté, suivez le développement ou proposez un combattant pour l'archive.",
    ctaCommunity: "Rejoindre la communauté",
    ctaNominate: "Proposer un combattant",
  },

  game: {
    title: "Le Jeu",
    sub: "Un jeu de combat sérieux avec une mission culturelle qui a du sens — présenté honnêtement, fonctionnalité par fonctionnalité.",
    pillarsTitle: "Piliers de conception",
    featuresTitle: "Statut des fonctionnalités",
    featuresSub:
      "Le statut repose sur l'implémentation vérifiée, pas sur l'ambition. Rien n'est présenté comme disponible si ce n'est pas le cas.",
    modesTitle: "Modes de jeu",
    arenasTitle: "Arènes & environnements",
    arenasSub:
      "Concepts d'environnements proposés, inspirés de lieux malgaches réels. Ils ne sont pas présentés comme de véritables lieux de combat.",
    faqTitle: "Questions fréquentes",
  },

  fighters: {
    title: "Combattants",
    sub: "Le registre de recherche — des noms sourcés, des preuves honnêtes, aucune statistique inventée.",
    searchPlaceholder:
      "Rechercher par nom, surnom, région, club ou discipline…",
    allCollections: "Toutes les collections",
    collections: {
      traditional: "Moraingy traditionnel",
      historical: "Légendes historiques",
      contemporary: "Génération contemporaine",
      mma: "Combat moderne (MMA)",
      kickboxing: "Kickboxing",
    },
    filters: {
      generation: "Génération",
      discipline: "Discipline",
      region: "Région",
    },
    noPlayable:
      "Aucun combattant n'est actuellement annoncé comme personnage jouable.",
    profileSub: "Fiche de combattant",
  },

  world: {
    title: "Explorer Madagascar",
    sub: "Neuf groupes d'exploration narratifs — de l'extrême nord à l'extrême sud. Ce sont des regroupements narratifs, pas des régions administratives.",
    accessibleTitle: "Liste des régions",
    accessibleSub:
      "Une exploration textuelle et accessible du monde proposé du jeu.",
    gapsTitle: "Les lacunes de recherche sont montrées honnêtement",
    gapsBody:
      "Là où la documentation est mince, nous le disons — nous n'inventons pas de contenu régional pour compléter la carte.",
  },

  legends: {
    title: "Hall des Légendes",
    sub: "Un musée interactif du patrimoine de combat malgache — à l'intérieur du jeu, présenté ici.",
    freeTitle: "Gratuit par principe",
    freeBody:
      "Les biographies vérifiées et les mémoriaux de base ne nécessiteront jamais de paiement, dans le jeu comme sur ce site.",
  },

  heritage: {
    title: "Patrimoine culturel",
    sub: "Les traditions derrière le jeu — documentées avec des niveaux de preuve et une incertitude assumée.",
    levels: {
      VERIFIED: "Preuves vérifiées",
      COMMUNITY_TESTIMONY: "Témoignage communautaire",
      SCHOLARLY: "Interprétation académique",
      DISPUTED: "Information contestée",
      RESEARCH_LEAD: "Piste de recherche — pas encore documentée",
      FICTIONAL_ADAPTATION: "Adaptation fictive du jeu",
    },
  },

  media: {
    title: "Médias",
    sub: "Chaque élément est étiqueté selon sa vraie nature. Aucun espace réservé n'est présenté comme du gameplay.",
    kinds: {
      ACTUAL_GAMEPLAY: "Gameplay réel",
      DEVELOPMENT_BUILD: "Version de développement",
      CONCEPT_ART: "Art conceptuel",
      HISTORICAL_MEDIA: "Média historique",
      CULTURAL_DOCUMENTARY: "Documentaire culturel",
      OFFICIAL_TRAILER: "Bande-annonce officielle",
      ARTISTIC_RECONSTRUCTION: "Reconstitution artistique",
    },
    emptyTitle: "Aucun média publié pour le moment",
    emptyBody:
      "Lorsque de vraies bandes-annonces, images de gameplay ou médias culturels approuvés existeront, ils seront publiés ici avec des étiquettes correctes.",
  },

  news: {
    title: "Journal de développement",
    sub: "Des actualités honnêtes sur le projet — développement, recherche et annonces.",
  },

  roadmap: {
    title: "Feuille de route",
    sub: "Un horizon de planification indicatif (2027–2035). Des cibles de planification, pas des dates de livraison garanties.",
    disclaimer:
      "Les phases sont des propositions avec des statuts fondés sur les preuves. Aucun pourcentage de progression n'est affiché car aucun n'est auditable aujourd'hui.",
  },

  about: {
    title: "À propos de MORAINGY",
    nameNote:
      "La marque publique du projet est MORAINGY. Le dépôt et les documents d'origine utilisent MORENGY — l'orthographe finale reste une décision ouverte du fondateur, centralisée dans un seul fichier de configuration.",
  },

  diaspora: {
    title: "Pour la diaspora",
    sub: "Reconnecter les communautés malgaches du monde entier à Madagascar — à travers le jeu.",
  },

  community: {
    title: "Communauté",
    sub: "Chaque contribution doit servir le jeu et sa mission patrimoniale.",
    submitTitle: "Proposer un combattant",
  },

  submitFighter: {
    title: "Proposer un combattant",
    sub: "Proposez un combattant pour la recherche et une éventuelle inclusion dans l'archive patrimoniale.",
    name: "Nom ou surnom du combattant",
    nameHelp:
      "Obligatoire. C'est le seul champ requis — le reste aide à la vérification.",
    region: "Région connue (optionnel)",
    locality: "Village ou localité (optionnel)",
    discipline: "Discipline (optionnel)",
    generation: "Génération historique (optionnel)",
    sources:
      "Sources publiques à l'appui — liens ou références (optionnel)",
    memory: "Souvenir personnel du combattant (optionnel)",
    memoryHelp:
      "Traité comme témoignage communautaire. Ne publiez jamais de coordonnées ou de documents privés.",
    relationship: "Votre lien avec le combattant (optionnel)",
    contactMe: "L'équipe peut me contacter au sujet de cette proposition.",
    consent:
      "Je comprends que cette proposition entre dans une file de relecture et ne sera pas publiée automatiquement. Je confirme que les informations fournies sont offertes de bonne foi et ne contiennent aucune donnée privée ou sensible que je ne suis pas en droit de partager.",
    submit: "Envoyer la proposition",
    notice:
      "Les propositions ne sont pas publiées automatiquement. Chacune est d'abord relue par le responsable du projet. Un système d'envoi dédié est prévu mais n'existe pas encore.",
    invalid: "Veuillez vérifier les champs signalés.",
    tooLong: "Ce champ dépasse la longueur autorisée.",
  },

  contact: {
    title: "Contact",
    sub: "Questions, corrections, collaborations — chaque message est bienvenu.",
  },

  waitlist: {
    title: "Accès au jeu",
    sub: "MORAINGY est en développement. Il n'y a ni démo, ni téléchargement, ni sortie pour le moment.",
    body: "Lorsqu'une version jouable sera approuvée pour distribution publique, cette page affichera un lien de téléchargement vérifié, la version, la plateforme et les notes de version. D'ici là, le statut honnête est : en développement.",
    follow: "Suivre le développement dans le journal",
  },

  faq: { title: "Questions fréquentes" },

  credits: {
    title: "Crédits",
    sub: "Uniquement de vrais contributeurs — cette page grandit au fil des vraies participations.",
  },

  legal: {
    title: "Mentions légales & confidentialité",
    sub: "Minimisation des données par défaut. Aucun traceur, aucune collecte inutile.",
  },

  footer: {
    tagline:
      "Préserver et célébrer le patrimoine martial de Madagascar à travers le divertissement interactif.",
    quickLinks: "Explorer",
    about: "À propos & communauté",
    project: "Projet",
    copyright:
      "Tous droits réservés. Conçu avec respect pour la culture et le patrimoine malgaches.",
  },
};
