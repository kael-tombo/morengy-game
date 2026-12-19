/**
 * English dictionary — the source of truth for translation shape.
 * French and Malagasy dictionaries must match this shape exactly.
 */
export const en = {
  meta: {
    languageLabel: "Language",
    contentNotice:
      "The Malagasy version of this page is in preparation. Untranslated passages appear in French.",
    unreviewedNotice:
      "This translation has not yet been reviewed by a Malagasy linguist and may be adjusted.",
    heritageReview: "Provisional heritage statement — pending linguistic review.",
  },

  nav: {
    home: "Home",
    game: "The Game",
    fighters: "Fighters",
    world: "Explore Madagascar",
    legends: "Hall of Legends",
    media: "Media",
    news: "News",
    roadmap: "Roadmap",
    about: "About MORAINGY",
    heritage: "Cultural Heritage",
    diaspora: "Diaspora",
    community: "Community",
    submitFighter: "Submit a Fighter",
    faq: "FAQ",
    contact: "Contact",
    credits: "Credits",
    legal: "Legal & Privacy",
    waitlist: "Game Access",
    menuLabel: "Open menu",
    closeLabel: "Close menu",
    skipToContent: "Skip to content",
  },

  common: {
    viewAll: "View all",
    readMore: "Read more",
    learnMore: "Learn more",
    backHome: "Back to home",
    search: "Search",
    filter: "Filter",
    clear: "Clear",
    all: "All",
    close: "Close",
    results: "results",
    noResults: "No records match your search.",
    comingSoon: "Coming soon",
    fictional: "Fictional",
    proposed: "Proposed",
    concept: "Concept",
    freeAccess: "Free access",
    inDevelopment: "In development",
    notFoundTitle: "Page not found",
    notFoundBody:
      "The page you are looking for does not exist or has moved.",
    corrections:
      "Corrections are welcome through the community nomination and review workflow.",
    sourcesLabel: "Sources",
    evidenceLabel: "Activity evidence",
    verificationLabel: "Verification",
    rightsLabel: "Rights status",
    researchCandidate: "Research candidate",
    noSources: "No public sources recorded yet.",
  },

  status: {
    AVAILABLE: "Available",
    IN_DEVELOPMENT: "In development",
    PROTOTYPE: "Prototype",
    PLANNED: "Planned",
    VISION: "Long-term vision",
    RESEARCH_CANDIDATE: "Research candidate",
    UNDER_REVIEW: "Under review",
    APPROVED: "Approved",
    PUBLISHED: "Published",
    WITHDRAWN: "Withdrawn",
    PROPOSED: "Proposed",
    COMPLETED: "Completed",
    UNDER_VALIDATION: "Under validation",
    DEFERRED: "Deferred",
  },

  home: {
    heroKicker: "A fighting game born in Madagascar",
    heroTitle: "Every Fighter. Every Region. Every Generation.",
    heroSubtitle:
      "Discover a fighting game born from Madagascar's martial heritage. Experience its traditions, meet its fighters and preserve the stories of generations through an unforgettable journey across the island.",
    ctaGame: "Discover the Game",
    ctaFighters: "Explore the Fighters",
    ctaHeritage: "Discover Our Heritage",
    devStatus: "In development. Combat code is written; there is no playable build and no release date yet.",
    soulTitle: "More Than a Fight. A Living Heritage.",
    soulBody:
      "MORAINGY exists to remember historical fighters, celebrate contemporary fighters, preserve regional traditions, connect the diaspora with Madagascar and inspire future generations. The game must be enjoyable on its own; the heritage must remain authentic on its own.",
    featuredTitle: "Featured Fighters",
    featuredSub:
      "A first research register of Malagasy fighters — traditional and modern. Every entry is a research candidate with documented evidence. No playable characters have been announced yet.",
    worldTitle: "Explore Madagascar",
    worldSub:
      "From the southernmost communities to the northernmost villages — the game's proposed world, built on documented research and clearly labeled proposals.",
    gameplayTitle: "The Gameplay Experience",
    generationsTitle: "Generations of Legends",
    generationsSub:
      "Every historical fighter deserves remembrance, regardless of popularity.",
    legendsTitle: "The Hall of Legends",
    legendsBody:
      "An in-game cultural archive. Basic verified biographies and memorials will always be free.",
    diasporaTitle: "A Message to the Diaspora",
    diasporaBody:
      "Wherever Malagasy families live in the world, MORAINGY is built to connect them to Madagascar — through language, fighters, landscapes, music and traditions.",
    roadmapTitle: "The Road Ahead",
    mediaTitle: "Media & Development",
    mediaSub:
      "Concept work and development updates. Real gameplay footage will appear here only when it exists.",
    communityTitle: "Help Preserve the Legacy",
    communityBody:
      "Players, fighters, families, photographers, historians and cultural practitioners — your verified memories and information can shape the archive.",
    finalTitle: "Every story deserves to be remembered.",
    finalBody:
      "Join the community, follow development, or nominate a fighter for the legacy archive.",
    ctaCommunity: "Join the Community",
    ctaNominate: "Nominate a Fighter",
  },

  game: {
    title: "The Game",
    sub: "A serious fighting game with a meaningful cultural mission — presented honestly, feature by feature.",
    pillarsTitle: "Design Pillars",
    featuresTitle: "Feature Status",
    featuresSub:
      "Status is based on verified implementation, not aspiration. Nothing here is claimed as available unless it exists.",
    modesTitle: "Game Modes",
    arenasTitle: "Arenas & Environments",
    arenasSub:
      "Proposed environment concepts inspired by real Malagasy locations. They are not claimed to be real fight venues.",
    faqTitle: "Frequently Asked Questions",
  },

  fighters: {
    title: "Fighters",
    sub: "The research register — sourced names, honest evidence, no invented statistics.",
    searchPlaceholder: "Search by name, nickname, region, club or discipline…",
    allCollections: "All collections",
    collections: {
      traditional: "Traditional Moraingy",
      historical: "Historical Legends",
      contemporary: "Contemporary Generation",
      mma: "Modern Combat (MMA)",
      kickboxing: "Kickboxing",
    },
    filters: {
      generation: "Generation",
      discipline: "Discipline",
      region: "Region",
    },
    noPlayable:
      "No fighters are currently announced as playable game characters.",
    profileSub: "Fighter record",
  },

  world: {
    title: "Explore Madagascar",
    sub: "Nine narrative exploration groups — from extreme north to extreme south. These are storytelling groups, not administrative regions.",
    accessibleTitle: "Region list",
    accessibleSub:
      "A text-first, accessible exploration of the game's proposed world.",
    gapsTitle: "Research gaps are shown honestly",
    gapsBody:
      "Where documentation is thin, we say so — we do not invent regional content to complete the map.",
  },

  legends: {
    title: "Hall of Legends",
    sub: "An interactive museum of Malagasy fighting heritage — inside the game, introduced here.",
    freeTitle: "Free by principle",
    freeBody:
      "Basic verified biographies and memorials will never require payment, in the game or on this website.",
  },

  heritage: {
    title: "Cultural Heritage",
    sub: "The traditions behind the game — documented with evidence levels and honest uncertainty.",
    levels: {
      VERIFIED: "Verified evidence",
      COMMUNITY_TESTIMONY: "Community testimony",
      SCHOLARLY: "Scholarly interpretation",
      DISPUTED: "Disputed information",
      RESEARCH_LEAD: "Research lead — not yet documented",
      FICTIONAL_ADAPTATION: "Fictional game adaptation",
    },
  },

  media: {
    title: "Media",
    sub: "Every asset is labeled by its true nature. No placeholder is presented as gameplay.",
    kinds: {
      ACTUAL_GAMEPLAY: "Actual gameplay",
      DEVELOPMENT_BUILD: "Development build",
      CONCEPT_ART: "Concept art",
      HISTORICAL_MEDIA: "Historical media",
      CULTURAL_DOCUMENTARY: "Cultural documentary",
      OFFICIAL_TRAILER: "Official trailer",
      ARTISTIC_RECONSTRUCTION: "Artistic reconstruction",
    },
    emptyTitle: "No media published yet",
    emptyBody:
      "When real trailers, gameplay footage or approved cultural media exist, they will be published here with correct labels.",
  },

  news: {
    title: "Development Journal",
    sub: "Honest updates on the project — development, research and announcements.",
  },

  roadmap: {
    title: "Roadmap",
    sub: "An indicative planning horizon (2027–2035). Planning targets, not guaranteed delivery dates.",
    disclaimer:
      "Phases are proposals with evidence-derived statuses. No progress percentages are shown because none are auditable today.",
  },

  about: {
    title: "About MORAINGY",
    nameNote:
      "The project's public brand is MORAINGY. The repository and original documents use MORENGY — the final spelling is an open founder decision, centralized in one configuration file.",
  },

  diaspora: {
    title: "For the Diaspora",
    sub: "Reconnecting Malagasy communities around the world with Madagascar — through the game.",
  },

  community: {
    title: "Community",
    sub: "Every contribution must serve the game and its heritage mission.",
    submitTitle: "Submit a Fighter",
  },

  submitFighter: {
    title: "Submit a Fighter",
    sub: "Nominate a fighter for research and potential inclusion in the legacy archive.",
    name: "Fighter name or nickname",
    nameHelp: "Required. This is the only required field — the rest helps verification.",
    region: "Known region (optional)",
    locality: "Village or locality (optional)",
    discipline: "Discipline (optional)",
    generation: "Historical generation (optional)",
    sources: "Supporting public sources — links or references (optional)",
    memory: "Optional personal memory of the fighter",
    memoryHelp:
      "Treated as community testimony. Never publish private contact details or documents.",
    relationship: "Your relationship to the fighter (optional)",
    contactMe: "The team may contact me about this nomination.",
    consent: "I understand this nomination enters a review queue and will not be published automatically. I confirm the information I provide is offered in good faith and contains no private or sensitive data I am not entitled to share.",
    submit: "Send nomination",
    notice:
      "Submissions are not published automatically. Each one is reviewed by the project maintainer first. A dedicated submission system is planned but does not exist yet.",
    invalid: "Please check the highlighted fields.",
    tooLong: "This field exceeds the allowed length.",
  },

  contact: {
    title: "Contact",
    sub: "Questions, corrections, collaborations — every message is welcome.",
  },

  waitlist: {
    title: "Game Access",
    sub: "MORAINGY is in development. There is no demo, download or release yet.",
    body: "When a playable build is approved for public distribution, this page will carry a verified download link, version, platform and release notes. Until then, the honest status is: in development.",
    follow: "Follow development in the journal",
  },

  faq: { title: "Frequently Asked Questions" },

  credits: {
    title: "Credits",
    sub: "Real contributors only — this page grows as people genuinely join the project.",
  },

  legal: {
    title: "Legal & Privacy",
    sub: "Data minimization by default. No trackers, no unnecessary collection.",
  },

  footer: {
    tagline:
      "Preserving and celebrating the martial heritage of Madagascar through interactive entertainment.",
    quickLinks: "Explore",
    about: "About & Community",
    project: "Project",
    copyright: "All rights reserved. Made with respect for Malagasy culture and heritage.",
  },
};
