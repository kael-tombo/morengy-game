import type { Dictionary } from "@/lib/i18n";

/**
 * Malagasy dictionary — must match the English shape exactly.
 * REVIEW STATUS: UNREVIEWED. These translations are provisional and have
 * not yet been reviewed by a Malagasy linguist. The UI renders a discreet
 * notice to that effect. Corrections are welcome via /community.
 */
export const mg: Dictionary = {
  meta: {
    languageLabel: "Fiteny",
    contentNotice:
      "Eo an-dalana ny dikan-teny malagasy amin'ity pejy ity. Aseho amin'ny teny frantsay ny ampahany mbola tsy voadika.",
    unreviewedNotice:
      "Tsy mbola nodinihin'ny manam-pahaizana malagasy ity fandikana ity ary mety mbola hovaina.",
    heritageReview:
      "Fanambarana lova mbola vonjimaika — miandry famerenan'ny manam-pahaizana.",
  },

  nav: {
    home: "Fandraisana",
    game: "Ny Lalao",
    fighters: "Mpiady",
    world: "Fantaro i Madagasikara",
    legends: "Lapan'ny Laza",
    media: "Haino Aman-jery",
    news: "Vaovao",
    roadmap: "Drafitry ny Làlana",
    about: "Mombamomba ny MORAINGY",
    heritage: "Lova Kolontsaina",
    diaspora: "Diaspora",
    community: "Fiaraha-monina",
    submitFighter: "Manolotra Mpiady",
    faq: "Fanontaniana Matetika",
    contact: "Fifandraisana",
    credits: "Fisaorana",
    legal: "Lalàna sy Fiainana Manokana",
    waitlist: "Fidirana amin'ny Lalao",
    menuLabel: "Sokafy ny sakafo",
    closeLabel: "Akimpio ny sakafo",
    skipToContent: "Mandehana any amin'ny votoaty",
  },

  common: {
    viewAll: "Jereo daholo",
    readMore: "Vakio bebe kokoa",
    learnMore: "Fantaro bebe kokoa",
    backHome: "Hiverina any amin'ny fandraisana",
    search: "Karohy",
    filter: "Sivana",
    clear: "Fafao",
    all: "Daholo",
    close: "Akimpio",
    results: "valiny",
    noResults: "Tsy misy rakipeo mifanaraka amin'ny fikarohanao.",
    comingSoon: "Ho avy tsy ho ela",
    fictional: "Tantara noforonina",
    proposed: "Tolo-kevitra",
    concept: "Vinavina",
    freeAccess: "Maimaim-poana",
    inDevelopment: "Eo an-dalam-panamboarana",
    notFoundTitle: "Tsy hita ny pejy",
    notFoundBody: "Tsy misy na nafindra ny pejy tadiavinao.",
    corrections:
      "Raisina an-tanan-droa ny fanitsiana amin'ny alalan'ny lalana fiaraha-monina.",
    sourcesLabel: "Loharano",
    evidenceLabel: "Porofon'ny asa",
    verificationLabel: "Fanamarinana",
    rightsLabel: "Satan'ny zo",
    researchCandidate: "Kandidà ho an'ny fikarohana",
    noSources: "Tsy mbola misy loharano ampahibemaso voarakitra.",
  },

  status: {
    AVAILABLE: "Azo ampiasaina",
    IN_DEVELOPMENT: "Eo an-dalam-panamboarana",
    PROTOTYPE: "Prototype",
    PLANNED: "Voalahatra",
    VISION: "Vina lavitr'ezaka",
    RESEARCH_CANDIDATE: "Kandidà ho an'ny fikarohana",
    UNDER_REVIEW: "Eo am-pandinihana",
    APPROVED: "Nankatoavina",
    PUBLISHED: "Navoaka",
    WITHDRAWN: "Nesorina",
    PROPOSED: "Tolo-kevitra",
    COMPLETED: "Vita",
    UNDER_VALIDATION: "Eo am-panamarinana",
    DEFERRED: "Nahemotra",
  },

  home: {
    heroKicker: "Lalao ady teraka teto Madagasikara",
    heroTitle: "Ny mpiady rehetra. Ny faritra rehetra. Ny taranaka rehetra.",
    heroSubtitle:
      "Fantaro ny lalao ady teraka avy amin'ny lova ara-piadiana malagasy. Iainao ny fomban-drazana, iarahanao amin'ny mpiady, ary arovana ny tantaran'ny taranaka amin'ny dia tsy hadino manerana ny nosy.",
    ctaGame: "Fantaro ny Lalao",
    ctaFighters: "Fantaro ny Mpiady",
    ctaHeritage: "Fantaro ny Lovantsika",
    devStatus:
      "Mbola eo an-dalam-panamboarana — dingana prototype vao manomboka. Tsy mbola nisy daty famoahana nambara.",
    soulTitle: "Tsy ady fotsiny. Lova velona.",
    soulBody:
      "Ny MORAINGY dia natao mba hahatsiarovana ny mpiady ara-tantara, hankalazana ny mpiady amin'izao fotoana izao, hiarovana ny fomban'ny faritra, hampifandraisana ny diaspora amin'i Madagasikara ary hanentanana ny taranaka ho avy. Tokony hahafinaritra ny lalao amin'ny maha-lalao azy; tokony hijanona ho marina ny lova amin'ny maha-lova azy.",
    featuredTitle: "Mpiady asongadina",
    featuredSub:
      "Rejisitry ny fikarohana voalohany momba ny mpiady malagasy — nentim-paharazana sy maoderina. Kandidà ho an'ny fikarohana ny anarana tsirairay, miaraka amin'ny porofo voarakitra. Tsy mbola nisy tarehin-tsoratra azo lalaovina nambara.",
    worldTitle: "Fantaro i Madagasikara",
    worldSub:
      "Manomboka any amin'ny farany atsimo ka hatrany amin'ny farany avaratra — ny tontolo tolo-kevitry ny lalao, miorina amin'ny fikarohana voarakitra sy tolo-kevitra voamarika mazava.",
    gameplayTitle: "Ny Fiainan'ny Lalao",
    generationsTitle: "Taranaky ny Laza",
    generationsSub:
      "Mendrika hatsiarovana ny mpiady ara-tantara tsirairay, na malaza izy na tsia.",
    legendsTitle: "Ny Lapan'ny Laza",
    legendsBody:
      "Tahiry kolontsaina ao anatin'ny lalao. Ho maimaim-poana mandrakariva ny tantaram-piainana voamarina sy ny fahatsiarovana fototra.",
    diasporaTitle: "Hafatra ho an'ny Diaspora",
    diasporaBody:
      "Na aiza na aiza misy fianakaviana malagasy eran-tany, ny MORAINGY dia natao hampifandray azy ireo amin'i Madagasikara — amin'ny alalan'ny fiteny, ny mpiady, ny tany, ny mozika ary ny fomban-drazana.",
    roadmapTitle: "Ny Làlana Mbola Holalovana",
    mediaTitle: "Haino Aman-jery sy Fampandrosoana",
    mediaSub:
      "Sarin-kevitra sy vaovao momba ny fampandrosoana. Ny sary tena izy amin'ny lalao dia hiseho eto rehefa tena misy.",
    communityTitle: "Manampia Hiaro ny Lova",
    communityBody:
      "Mpilalao, mpiady, fianakaviana, mpaka sary, mpahay tantara ary mpanaraka kolontsaina — ny fahatsiarovana sy fampahalalana voamarina avy aminao dia afaka manatsara ny tahiry.",
    finalTitle: "Mendrika hotsarovana ny tantara tsirairay.",
    finalBody:
      "Midira ao amin'ny fiaraha-monina, araho ny fampandrosoana, na manolora mpiady ho an'ny tahiry.",
    ctaCommunity: "Midira ao amin'ny Fiaraha-monina",
    ctaNominate: "Manolora Mpiady",
  },

  game: {
    title: "Ny Lalao",
    sub: "Lalao ady matotra misy iraka ara-kolontsaina — aseho am-pahatsorana, tsirairay ny toetoetra.",
    pillarsTitle: "Andry famolavolana",
    featuresTitle: "Satan'ny Toetoetra",
    featuresSub:
      "Miorina amin'ny zava-misy voamarina ny sata, fa tsy ny faniriana. Tsy misy lazaina fa azo raha tsy tena misy.",
    modesTitle: "Fomba Filalaovana",
    arenasTitle: "Kianja sy Tontolo",
    arenasSub:
      "Vinavinan'ny tontolo tolo-kevitra, avy amin'ny toerana malagasy tena misy. Tsy lazaina ho tena toerana ady.",
    faqTitle: "Fanontaniana Matetika",
  },

  fighters: {
    title: "Mpiady",
    sub: "Ny rejisitry ny fikarohana — anarana misy loharano, porofo marina, tsy misy antontan'isa noforonina.",
    searchPlaceholder:
      "Karohy amin'ny anarana, anaram-bosotra, faritra, klioba na taranja…",
    allCollections: "Ny vondrona rehetra",
    collections: {
      traditional: "Moraingy nentim-paharazana",
      historical: "Laza ara-tantara",
      contemporary: "Taranaka amin'izao fotoana izao",
      mma: "Ady maoderina (MMA)",
      kickboxing: "Kickboxing",
    },
    filters: {
      generation: "Taranaka",
      discipline: "Taranja",
      region: "Faritra",
    },
    noPlayable:
      "Tsy mbola misy mpiady nambara ho tarehin-tsoratra azo lalaovina.",
    profileSub: "Rakipeon'ny mpiady",
  },

  world: {
    title: "Fantaro i Madagasikara",
    sub: "Vondrona fikarohana sivy — manomboka any avaratra indrindra ka hatrany atsimo indrindra. Vondrona fitantarana ireo, fa tsy faritra ara-pitantanana.",
    accessibleTitle: "Lisitry ny faritra",
    accessibleSub:
      "Fikarohana amin'ny soratra, mora idirana, ny tontolo tolo-kevitry ny lalao.",
    gapsTitle: "Aseho am-pahatsorana ny banga amin'ny fikarohana",
    gapsBody:
      "Izay toerana tsy ampy firaketana dia ambara mazava — tsy mba noforonina ny votoaty mba hamenoana ny sarintany.",
  },

  legends: {
    title: "Lapan'ny Laza",
    sub: "Mozea ifandrimbonana ny lovan'ny ady malagasy — ao anatin'ny lalao, ka atolotra eto.",
    freeTitle: "Maimaim-poana ara-pitsipika",
    freeBody:
      "Ny tantaram-piainana voamarina sy ny fahatsiarovana fototra dia tsy hisy sarany mihitsy, na ao anatin'ny lalao na eto amin'ity tranonkala ity.",
  },

  heritage: {
    title: "Lova Kolontsaina",
    sub: "Ny fomban-drazana ao ambadiky ny lalao — voarakitra miaraka amin'ny haavon'ny porofo sy ny tsy fahazoana antoka marina.",
    levels: {
      VERIFIED: "Porofo voamarina",
      COMMUNITY_TESTIMONY: "Fijoroana vavolombelona",
      SCHOLARLY: "Fandikana akademika",
      DISPUTED: "Vaovao iadian-kevitra",
      RESEARCH_LEAD: "Torolàlana fikarohana — tsy mbola voarakitra",
      FICTIONAL_ADAPTATION: "Fampifanarahana noforonina",
    },
  },

  media: {
    title: "Haino Aman-jery",
    sub: "Voamarika araka ny tena maha-izy azy ny singa tsirairay. Tsy misy aseho ho lalao ny zavatra tsy izany.",
    kinds: {
      ACTUAL_GAMEPLAY: "Tena sary amin'ny lalao",
      DEVELOPMENT_BUILD: "Vina fampandrosoana",
      CONCEPT_ART: "Sarin-kevitra",
      HISTORICAL_MEDIA: "Haino ara-tantara",
      CULTURAL_DOCUMENTARY: "Fanadihadiana ara-kolontsaina",
      OFFICIAL_TRAILER: "Trailer ofisialy",
      ARTISTIC_RECONSTRUCTION: "Fanarenana ara-javakanto",
    },
    emptyTitle: "Tsy mbola misy haino navoaka",
    emptyBody:
      "Rehefa tena misy trailer, sary amin'ny lalao na haino kolontsaina nankatoavina, dia havoaka eto miaraka amin'ny marika marina.",
  },

  news: {
    title: "Diarin'ny Fampandrosoana",
    sub: "Vaovao marina momba ny tetikasa — fampandrosoana, fikarohana ary fanambarana.",
  },

  roadmap: {
    title: "Drafitry ny Làlana",
    sub: "Fari-potoana fitarihana (2027–2035). Tanjona fandrafetana, fa tsy daty azo antoka.",
    disclaimer:
      "Tolo-kevitra misy sata miorina amin'ny porofo ny dingana tsirairay. Tsy aseho ny isan-jaton'ny fandrosoana satria tsy misy azo hamarinina amin'izao fotoana izao.",
  },

  about: {
    title: "Mombamomba ny MORAINGY",
    nameNote:
      "MORAINGY ny marika ampahibemaso amin'ny tetikasa. Ny repo sy ny antontan-taratasy tany am-boalohany dia mampiasa MORENGY — fanapahan-kevitry ny mpanorina mbola misokatra ny fanoratana farany, voarakitra anaty rakitra fanefitra tokana.",
  },

  diaspora: {
    title: "Ho an'ny Diaspora",
    sub: "Mampifandray indray ireo vondrom-piarahamonina malagasy eran-tany amin'i Madagasikara — amin'ny alalan'ny lalao.",
  },

  community: {
    title: "Fiaraha-monina",
    sub: "Ny fandraisana anjara tsirairay dia tsy maintsy manompo ny lalao sy ny iraka lova.",
    submitTitle: "Manolotra Mpiady",
  },

  submitFighter: {
    title: "Manolotra Mpiady",
    sub: "Manolora mpiady ho an'ny fikarohana sy ny mety hampidirana azy ao amin'ny tahiry lova.",
    name: "Anarana na anaram-bosotry ny mpiady",
    nameHelp:
      "Tsy maintsy fenoina. Io ihany ny saha tsy maintsy fenoina — manampy amin'ny fanamarinana ny ambiny.",
    region: "Faritra fantatra (azo avela)",
    locality: "Tanàna na vohitra (azo avela)",
    discipline: "Taranja (azo avela)",
    generation: "Taranaka ara-tantara (azo avela)",
    sources: "Loharano ampahibemaso — rohy na fanondro (azo avela)",
    memory: "Fahatsiarovana manokana ny mpiady (azo avela)",
    memoryHelp:
      "Raisina ho fijoroana vavolombelona. Aza mamoaka mihitsy ny antsipiriany manokana na antontan-taratasy tsy miankina.",
    relationship: "Ny fifandraisanao amin'ny mpiady (azo avela)",
    contactMe: "Afaka mifandray amiko ny ekipa momba ity tolo-kevitra ity.",
    consent:
      "Azoko fa miditra ao anaty filaharana famerenana ity tolo-kevitra ity ary tsy havoaka ho azy. Manamafy aho fa natao am-pahatsorana ny vaovao omeko ary tsy misy angona manokana na saro-pady tsy azoko zaraina.",
    submit: "Alefaso ny tolo-kevitra",
    notice:
      "Tsy avoaka ho azy ny tolo-kevitra. Dinihin'ny mpiandraikitra ny tetikasa aloha ny tsirairay. Kasaina hatao ny rafitra fandefasana manokana, saingy mbola tsy misy.",
    invalid: "Azafady, jereo ireo saha voamarika.",
    tooLong: "Mihoatra ny halavany avela ity saha ity.",
  },

  contact: {
    title: "Fifandraisana",
    sub: "Fanontaniana, fanitsiana, fiaraha-miasa — raisina an-tanan-droa ny hafatra tsirairay.",
  },

  waitlist: {
    title: "Fidirana amin'ny Lalao",
    sub: "Mbola eo an-dalam-panamboarana ny MORAINGY. Tsy mbola misy demo, fampidinana na famoahana.",
    body: "Rehefa misy vina azo lalaovina nankatoavina hozaraina ampahibemaso, ity pejy ity dia haneho rohy fampidinana voamarina, ny version, ny sehatra ary ny fanamarihana famoahana. Mandra-pahatongan'izany, ny sata marina dia: eo an-dalam-panamboarana.",
    follow: "Araho ny fampandrosoana ao amin'ny diarin'ny tetikasa",
  },

  faq: { title: "Fanontaniana Matetika" },

  credits: {
    title: "Fisaorana",
    sub: "Ireo tena mpandray anjara ihany — mitombo ity pejy ity rehefa misy tena miditra amin'ny tetikasa.",
  },

  legal: {
    title: "Lalàna sy Fiainana Manokana",
    sub: "Fanamafisana ny fiarovana ny angona. Tsy misy mpanara-dia, tsy misy fanangonana tsy ilaina.",
  },

  footer: {
    tagline:
      "Miaro sy mankalaza ny lova ara-piadiana malagasy amin'ny alalan'ny fialam-boly ifandrimbonana.",
    quickLinks: "Fantaro",
    about: "Mombamomba & Fiaraha-monina",
    project: "Tetika",
    copyright:
      "Zo rehetra voatokana. Namboarina tamim-panajana ny kolontsaina sy ny lova malagasy.",
  },
};
