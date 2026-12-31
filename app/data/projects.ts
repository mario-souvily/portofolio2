/* Les projets du carrousel et de leurs pages détail (/projets/<slug>/).
   Ordre = ordre d'affichage. */

export type ProjectModule = {
  title: string;
  summary: string;
  points?: string[];
  stack: string[];
  /** Lien public, s'il existe (site, simulateur en ligne…) */
  url?: string;
  urlLabel?: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectStatus = "open" | "private" | "live" | "wip";

export type Project = {
  slug: string;
  title: string;
  /** Une ligne sous le titre, sur la page détail */
  tagline: string;
  /** Deux phrases sur la carte du carrousel */
  description: string;
  image: string;
  /** Captures supplémentaires sur la page détail */
  images?: ProjectImage[];
  stacks: string[];
  url?: string;
  gitHub?: string;
  status: ProjectStatus;
  statusLabel: string;
  period: string;
  /** Dans quel cadre : perso, école, entreprise… */
  context: string;
  /** Paragraphes de la page détail */
  story: string[];
  /** Points forts, en liste */
  highlights?: string[];
  modulesTitle?: string;
  modulesHint?: string;
  modules?: ProjectModule[];
};

export const SideProjects: Project[] = [
  {
    slug: "docgen",
    title: "DocGen",
    tagline: "Plateforme de génération documentaire et de modules métier, construite chez Sidexia",
    description:
      "Plateforme d'entreprise multi-sociétés : génération de documents Word à partir de modèles, puis des modules métier branchés dessus — CV, matching, portage salarial, prospection.",
    image: "/images/projets/docgen.png",
    stacks: [
      "React",
      "TypeScript",
      "Vite",
      "Material UI",
      "Node.js",
      "Express",
      "Sequelize",
      "MySQL",
      "BullMQ / Redis",
      "Socket.io",
      "Claude API",
      "Cypress",
      "GitLab CI",
    ],
    status: "private",
    statusLabel: "Projet d'entreprise — privé",
    period: "2025 — 2026",
    context: "Sidexia · Seul au service IT · Bachelor Concepteur Développeur d'Applications",
    story: [
      "DocGen est le projet que je développe chez Sidexia, où je porte seul le service IT, du code à la mise en production. Au départ, un générateur de documents : on dépose un modèle Word, l'application en extrait les champs, construit le formulaire correspondant, puis produit le document final — avec versions, chaînes de documents liés et pièces jointes.",
      "La plateforme est devenue multi-entreprises : chaque société active les modules dont elle a besoin, avec ses rôles et ses permissions. Les modules ci-dessous se sont ajoutés un à un, chacun avec sa documentation de reprise, ses tests et son déploiement continu.",
      "Projet privé : pas de dépôt public ni de démo en ligne. En revanche, j'en parle volontiers en détail en entretien.",
    ],
    highlights: [
      "Architecture en couches côté serveur, API REST documentée avec Swagger",
      "Front organisé par fonctionnalité, services et hooks composés",
      "Rôles et permissions fines, super-administration multi-sociétés",
      "Files de travaux asynchrones pour les traitements longs et l'IA",
      "Tests unitaires, tests E2E Cypress, pipeline GitLab vers la préprod et la prod",
      "Documentation « passage de relais » pour chaque chantier sensible",
    ],
    modulesTitle: "Le socle et ses modules",
    modulesHint: "Clique sur un module pour le dérouler",
    modules: [
      {
        title: "Socle : génération documentaire",
        summary:
          "Un modèle Word avec des champs entre accolades suffit : DocGen les extrait, construit le formulaire, puis génère le document.",
        points: [
          "Masques de saisie (SIRET, téléphone, code postal), calculs automatiques, nombres en lettres, listes déroulantes, valeurs par défaut",
          "Pré-remplissage depuis un document déjà généré, versions, chaîne de documents liés",
          "Documents à pièces jointes, envoi par mail, historique et statistiques",
        ],
        stack: ["Node.js", "Express", "docxtemplater", "Mammoth", "Sequelize", "MySQL"],
      },
      {
        title: "CV : extraction et mise en forme",
        summary:
          "Un CV PDF ou Word entre, un CV au format de l'entreprise sort — en Word et en PDF, avec un aperçu paginé identique au rendu final.",
        points: [
          "Extraction du texte, y compris par OCR pour les PDF scannés",
          "Aperçu React fidèle au modèle Word, pagination calculée",
          "Chatbot « Correction » : on décrit la retouche, l'IA modifie la section, un garde-fou vérifie l'intégrité et le coût est affiché",
        ],
        stack: ["Claude API", "pdf-parse", "Tesseract OCR", "docx", "LibreOffice"],
      },
      {
        title: "Match : CV contre fiche de poste",
        summary:
          "Analyse asynchrone de candidatures par rapport à une fiche de poste : file de travaux, appel à l'IA, candidats structurés, rapport envoyé par mail.",
        points: [
          "Traitement en arrière-plan avec file et worker, notifications temps réel",
          "Plafonds de dépense IA par entreprise",
          "Pont avec le module Prospection : une offre devient une fiche de poste à analyser",
        ],
        stack: ["BullMQ", "Redis", "Claude API", "Socket.io"],
      },
      {
        title: "MyCo Portage : simulateur de portage salarial",
        summary:
          "Simulateur de revenu net en portage salarial, activable par entreprise : simulateur public pour les prospects, espace commercial pour les leads.",
        points: [
          "Tout le calcul côté serveur, vérifié par des jeux de résultats de référence",
          "Textes de l'interface éditables à l'écran par l'administrateur",
          "Leads, attribution aux commerciaux, espace prospect avec reprise de simulation",
        ],
        stack: ["React", "Material UI", "Moteur de calcul serveur", "Cypress"],
        url: "https://mycoentreprise.com/",
        urlLabel: "Voir le simulateur en ligne",
      },
      {
        title: "Prospection : entreprises, contacts, candidats",
        summary:
          "Les entreprises qui recrutent, leurs offres et leurs contacts, avec enrichissement en cascade et respect du RGPD.",
        points: [
          "Oppositions et « ne plus contacter », journal d'actions commerciales, rappels de relance",
          "Recherche de candidats et score de compatibilité, mises en relation",
          "Textes d'approche rédigés par l'IA, extension Chrome de collecte, équipe d'agents orchestrés",
        ],
        stack: ["Apify", "Claude API", "BullMQ", "Extension Chrome"],
      },
      {
        title: "Rappels, notifications, administration",
        summary:
          "Tout ce qui fait tourner la maison : rappels planifiés, notifications temps réel, emails, utilisateurs, entreprises et qualité.",
        points: [
          "Rappels planifiés et notifications par WebSocket",
          "Emails transactionnels, vérification d'adresse, mots de passe oubliés",
          "Tests unitaires, E2E Cypress sur une base isolée, déploiement continu GitLab",
        ],
        stack: ["node-cron", "Socket.io", "Nodemailer", "Swagger", "Jest", "Vitest", "Cypress", "GitLab CI"],
      },
    ],
  },
  {
    slug: "myco-portage",
    title: "MyCo Portage",
    tagline: "Le site public du portage salarial : simulateur de revenu net et prise de contact",
    description:
      "Site vitrine et simulateur en ligne de MyCo Portage : l'indépendant renseigne son chiffre d'affaires, ses frais et sa situation, obtient son revenu net et laisse ses coordonnées. C'est la partie « lead » du module portage de DocGen.",
    image: "/images/projets/myco-portage.png",
    images: [
      {
        src: "/images/projets/myco-portage.png",
        alt: "MyCo Portage — la page d'accueil du site",
        caption: "La page d'accueil : indépendant dans les faits, salarié sur la fiche de paie",
      },
      {
        src: "/images/projets/myco-portage-simulateur.png",
        alt: "MyCo Portage — le simulateur de revenu en cinq étapes",
        caption: "Le simulateur : chiffre d'affaires et frais, statut, situation, lissage, résultat",
      },
    ],
    stacks: ["React", "TypeScript", "Vite", "React Router", "Recharts", "API DocGen", "Node.js", "Express"],
    url: "https://mycoentreprise.com/",
    status: "live",
    statusLabel: "En ligne",
    period: "2026",
    context: "Sidexia · Projet d'entreprise",
    story: [
      "MyCo Portage est la face publique du module de portage salarial de DocGen. Le site explique le portage — indépendant dans les faits, salarié sur la fiche de paie —, présente les offres, répond aux questions fréquentes et mène au simulateur.",
      "Le simulateur enchaîne cinq étapes : chiffre d'affaires et frais, au forfait ou au TJM, puis statut, situation, lissage et résultat. Le calcul se fait côté serveur, vérifié par des jeux de résultats de référence. Le revenu net s'affiche à l'écran et part par email dès que la personne laisse ses coordonnées ; la simulation reste modifiable dans son espace.",
      "Côté entreprise, chaque simulation enregistrée devient un lead dans DocGen, attribué à un commercial qui reprend le dossier là où l'indépendant l'a laissé. Les textes du site se modifient directement à l'écran par l'administrateur.",
    ],
    highlights: [
      "Simulateur de revenu net en cinq étapes, au forfait ou au TJM",
      "Calcul côté serveur, vérifié par des résultats de référence",
      "Résultat envoyé par email, simulation reprise dans un espace personnel",
      "Chaque simulation devient un lead attribué à un commercial dans DocGen",
      "Site public en ligne, séparé de l'application interne",
    ],
  },
  {
    slug: "clara",
    title: "Clara",
    tagline: "Assistante vocale personnelle, qui parle, écoute et agit sur mon PC",
    description:
      "Une assistante qui parle, écoute et agit sur mon ordinateur : actualités, météo, mails, fichiers, rappels — pilotée à la voix, et même à la main devant la webcam.",
    image: "/images/projets/clara.png",
    stacks: [
      "TypeScript",
      "Node.js",
      "React",
      "Vite",
      "WebSocket",
      "Claude Agent SDK",
      "ElevenLabs",
      "MediaPipe",
      "MapLibre",
    ],
    status: "private",
    statusLabel: "Projet perso — privé",
    period: "Décembre 2026 — en cours",
    context: "Projet personnel",
    story: [
      "Clara tourne en local sur mon PC Windows. Son cerveau est le Claude Agent SDK : elle comprend ce que je lui demande, choisit ses outils et agit — ouvrir un dossier, lancer une commande, chercher sur le web, lire un document. Sa voix et son oreille passent par ElevenLabs, avec un mode gratuit qui s'appuie sur le navigateur.",
      "L'écran est un poste holographique : une présence animée au centre, et autour d'elle des plaques qui s'ouvrent au fil de la conversation — actualités, météo, globe 3D, trafic, caméras, fichiers, mails, musique. Je peux attraper et déplacer ces plaques à la main, grâce à la webcam.",
      "Sécurité d'abord : serveur joignable uniquement en local, politique de permissions avec confirmation ciblée, reconnaissance de ma voix pour les actions sensibles, données biométriques qui ne quittent jamais le PC.",
    ],
    highlights: [
      "Conversation vocale continue, que l'on peut couper à la voix",
      "Mails Gmail, SMS du téléphone et WhatsApp annoncés en direct",
      "Briefing du matin, agenda, rappels et minuteurs, comptes rendus de réunion",
      "Globe 3D, météo, trafic en direct et caméras publiques",
      "Pilotage de l'écran à la main : webcam et MediaPipe",
      "Reconnaissance de la voix et des visages, calculée en local",
      "Les applis d'anglais et d'italien des enfants s'ouvrent dans une plaque",
    ],
  },
  {
    slug: "fit-tracker",
    title: "IronBalance",
    tagline: "Fit Tracker : plateforme de coaching sportif, web et mobile",
    description:
      "Coachs et clients au même endroit : programmes, nutrition, recettes générées par IA, bilans corporels, messagerie, vidéos et coach IA — en web et en appli mobile.",
    image: "/images/projets/fit-tracker.png",
    stacks: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Expo / React Native",
      "Nx",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Tailwind",
      "Gemini",
      "Stripe",
      "Vercel",
    ],
    status: "wip",
    statusLabel: "Bêta privée",
    period: "2026",
    context: "Projet personnel",
    story: [
      "Fit Tracker est une plateforme de coaching : un coach suit ses clients — programmes d'entraînement, plans nutritionnels, check-ins quotidiens, bilans corporels, messagerie — et une personne seule peut aussi s'en servir pour se suivre elle-même.",
      "Monorepo Nx avec une application web Next.js (App Router, Server Components, Server Actions) et une application mobile Expo. Base PostgreSQL chez Supabase pilotée par Prisma, authentification Supabase, abonnements Stripe, tâches planifiées Vercel pour les rappels et la génération de recettes.",
      "L'IA (Gemini) propose des recettes et joue le rôle de coach ; la bibliothèque d'exercices vient d'ExerciseDB. Interface en français et en anglais, design system maison « Soft Performance ».",
    ],
    highlights: [
      "Programmes construits par glisser-déposer",
      "Graphiques de progression et bilans corporels",
      "Recettes et plans nutritionnels générés par IA",
      "Vidéothèque, messagerie coach–client, gamification",
      "Abonnements coach et client avec Stripe, mode bêta gratuit",
      "Appli mobile Expo partageant le même code métier",
    ],
  },
  {
    slug: "my-little-english-world",
    title: "My Little English World",
    tagline: "L'anglais pour les 3-8 ans, en jouant avec un compagnon qui grandit",
    description:
      "Appli d'anglais pour les 3-8 ans : leçons de quatre mots, vraie voix anglaise, mini-jeux, histoires, chansons et un compagnon qui grandit. En APK Android, en PWA et dans Clara.",
    image: "/images/projets/my-little-english-world.png",
    stacks: ["Next.js 16", "React", "TypeScript", "Tailwind", "Capacitor", "Android", "Supabase", "GitHub Actions"],
    gitHub: "https://github.com/mario-souvily/my-little-english-world",
    status: "open",
    statusLabel: "Open source",
    period: "Décembre 2026 — en cours",
    context: "Projet personnel, pour mes filles",
    story: [
      "Je l'ai construite pour mes filles. Un parcours en niveaux, du plus simple au plus difficile, avec des leçons de quatre mots au plus, des images parlantes, une vraie voix anglaise enregistrée, et des consignes en français d'abord.",
      "Autour des leçons : un compagnon qui grandit, des mini-jeux (Simon says, bingo, puzzle, coloriage, karaoké), des histoires d'aujourd'hui, des chansons, une chasse au trésor, le mot du jour, des défis, des diplômes, un mode voiture, un jeu à deux — et un espace parent avec bilan, fiches à imprimer et sauvegarde.",
      "Export statique Next.js : la même base de code devient un APK Android signé par GitHub Actions, une PWA sur PC, et une plaque dans Clara. Sans compte : un code famille et Supabase pour partager les progrès entre appareils. Le même dépôt fabrique aussi My English World, pour les 9-15 ans — elle a sa propre carte.",
    ],
    highlights: [
      "Une base de code, trois façons de l'ouvrir : APK, PWA, Clara",
      "Parcours en quatre niveaux puis « My first grammar »",
      "Un compagnon qui grandit et une maison à meubler avec les étoiles",
      "Voix anglaise enregistrée, lecture continue des histoires",
      "Partage des progrès entre appareils, sans compte",
      "APK construit et signé automatiquement par GitHub Actions",
      "Édition publique prête pour Google Play",
    ],
  },
  {
    slug: "my-english-world",
    title: "My English World",
    tagline: "L'anglais pour les 9-15 ans : six paliers, du A1 au début du B1",
    description:
      "La grande sœur de My Little English World : six paliers à débloquer, vocabulaire, grammaire, écoute, lecture, expression orale, et un bilan pour passer au suivant. Même dépôt, même moteur, habillage pensé pour les ados.",
    image: "/images/projets/my-english-world.png",
    stacks: ["Next.js 16", "React", "TypeScript", "Tailwind", "Capacitor", "Android", "GitHub Actions"],
    gitHub: "https://github.com/mario-souvily/my-little-english-world",
    status: "open",
    statusLabel: "Open source",
    period: "Décembre 2026 — en cours",
    context: "Projet personnel, pour mes filles",
    story: [
      "Un adolescent ne veut pas d'une appli à licorne. My English World reprend le moteur de l'appli des petits — stockage, voix enregistrées, micro, sauvegarde par code — avec un fond sombre, des points, une série de jours et des conversations qui ressemblent à une messagerie.",
      "Six paliers, de Starter (A1) à Champion (début du B1), chacun avec cinq sections : Vocabulary, Grammar, Listening, Reading, Speaking. Un bilan de douze questions ferme le palier ; neuf bonnes réponses ouvrent le suivant. Au total 1 278 mots, 60 règles de grammaire énoncées simplement, 30 textes et des dizaines de conversations, tous dits par une vraie voix.",
      "Pas d'écriture au clavier, pas de compte, aucun prénom ni serveur dans l'appli : elle est prête pour Google Play. Un entraînement libre, un mémo et dix-neuf badges complètent le parcours. Elle sort du même dépôt que My Little English World : une variable de build choisit l'appli, et un script retire de chacune ce qui appartient à l'autre.",
    ],
    highlights: [
      "Six paliers verrouillés par des cadenas, du A1 au début du B1",
      "1 278 mots, 60 règles, 30 textes, le tout avec voix enregistrées",
      "Tranche d'âge 9-11 ou 12-15 : la difficulté change, pas le contenu",
      "Entraînement libre, mémo, badges et série de jours",
      "Même dépôt que l'appli des petits : une variable de build choisit l'appli",
    ],
  },
  {
    slug: "la-mia-italia",
    title: "La mia Italia",
    tagline: "L'italien pour les enfants… et un vrai cours pour les parents",
    description:
      "La petite sœur italienne de My Little English World : le même moteur de jeu pour les enfants, plus « Il mio italiano », un cours pour l'adulte avec bilan de niveau et rappel quotidien.",
    image: "/images/projets/la-mia-italia.png",
    stacks: ["Next.js 16", "React", "TypeScript", "Tailwind", "Capacitor", "Android", "Supabase", "Synthèse vocale"],
    gitHub: "https://github.com/mario-souvily/la-Mia-italia",
    status: "open",
    statusLabel: "Open source",
    period: "Décembre 2026 — en cours",
    context: "Projet personnel",
    story: [
      "Née par copie du dépôt d'anglais, avec sa propre identité : voix italienne, contenus traduits et adaptés aux tout-petits, consignes en français.",
      "La nouveauté, c'est « Il mio italiano », le cours de l'adulte : test de départ, leçons où ce qui est raté revient à la suivante, exercices pour écrire, parler, écouter lentement et réviser les mots, bilan de niveau, mémo et rappel quotidien. Les progrès de l'adulte entrent dans la sauvegarde et le partage entre appareils.",
      "Même distribution que sa grande sœur : APK Android par GitHub Actions, PWA sur PC, plaque « Italien » dans Clara.",
    ],
    highlights: [
      "Moteur de jeu partagé avec l'appli d'anglais",
      "Cours de l'adulte avec révision espacée de ce qui est raté",
      "Notifications locales pour le rappel quotidien",
      "Voix italienne unique pour toute l'appli",
    ],
  },
  {
    slug: "zombieland",
    title: "Zombieland",
    tagline: "Un parc d'attractions sur le thème des zombies — mon projet de diplôme",
    description:
      "Parc d'attractions sur le thème des zombies — projet de diplôme réalisé en autonomie.",
    image: "/images/zombieland.png",
    stacks: ["React", "Tailwind", "Node.js", "Express", "PostgreSQL"],
    url: "http://zombielandworld.surge.sh/",
    gitHub: "https://github.com/mario-souvily/zombieland",
    status: "live",
    statusLabel: "En ligne",
    period: "2025",
    context: "Projet de fin de formation · O'clock",
    story: [
      "Le projet qui a clôturé ma formation de développeur web et web mobile : un site complet pour un parc d'attractions imaginaire, du front React au serveur Node et à la base PostgreSQL.",
      "Réalisé en autonomie, de la conception de la base de données à la mise en ligne.",
    ],
  },
  {
    slug: "ocoffee",
    title: "O'coffee",
    tagline: "Un site de vente de cafés en ligne, pour apprendre de nouveaux outils",
    description:
      "Site de vente de cafés en ligne — un terrain de jeu pour apprendre de nouveaux outils.",
    image: "/images/Ocoffee.png",
    stacks: ["Next.js", "Prisma", "Supabase", "Clerk", "Tailwind"],
    gitHub: "https://github.com/mario-souvily/ocoofee",
    status: "open",
    statusLabel: "Open source",
    period: "2025",
    context: "Projet personnel",
    story: [
      "Un catalogue de cafés, un panier, des comptes utilisateurs : le prétexte idéal pour prendre en main Next.js, Prisma, Supabase et l'authentification Clerk.",
    ],
  },
  {
    slug: "pokedex",
    title: "Pokedex",
    tagline: "Mon premier projet React, avec l'API Pokémon",
    description:
      "Réalisé à mi-parcours de la formation O'clock avec l'API Pokémon — refonte en cours.",
    image: "/images/Pokedex.png",
    stacks: ["React", "Node.js", "Express"],
    status: "wip",
    statusLabel: "Refonte en cours",
    period: "2024",
    context: "Formation · O'clock",
    story: [
      "Réalisé à mi-parcours de la formation : une interface React qui interroge l'API Pokémon, avec un petit serveur Express devant.",
      "Je le reprends pour lui donner un vrai design et une pagination digne de ce nom.",
    ],
  },
];

export const projectBySlug = (slug: string) => SideProjects.find((p) => p.slug === slug);
