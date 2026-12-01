import type { Content } from './types';
import { en } from './en';

export const fr: Content = {
  lang: 'fr',
  meta: {
    title: 'Ibrahim Filali, ingénieur logiciel',
    description:
      'Ingénieur logiciel full stack à Aix-en-Provence. Python, FastAPI, React, applications scientifiques pour Airbus et fine-tuning de LLM (QLoRA sur Qwen) pour la vérification matérielle.',
  },
  nav: { work: 'Projets', experience: 'Parcours', skills: 'Compétences', contact: 'Contact', other: 'English' },
  hero: {
    greeting: 'Ibrahim Filali',
    role: 'Ingénieur logiciel à Aix-en-Provence',
    intro:
      'Je développe des backends, des applications web et des outils scientifiques, et j’entraîne des modèles de langage open-weight. Quatre ans chez AViSTO, surtout sur des projets Airbus, après un diplôme d’ingénieur et un master en traitement du signal.',
    hint: 'Mon parcours, sous forme de signal. Survolez ou touchez une composante pour l’isoler.',
    cv: 'Profil LinkedIn',
    contact: 'M’écrire',
  },
  components: {
    signal: {
      name: 'Signal & machine learning',
      since: '2021–2022',
      text: 'Classification de vibrations, ondelettes, simulation LTE et LoRa.',
    },
    software: {
      name: 'Génie logiciel',
      since: '2022–aujourd’hui',
      text: 'FastAPI, Go, React, outils PyQt5 pour les ingénieurs hélicoptère.',
    },
    llm: {
      name: 'Fine-tuning de LLM',
      since: '2026–aujourd’hui',
      text: 'QLoRA sur Qwen et GPT-OSS pour générer des assertions SystemVerilog.',
    },
  },
  now: {
    title: 'En ce moment',
    body:
      'Depuis juillet 2026, j’entraîne des modèles open-weight (Qwen de 7B à 32B, GPT-OSS) à écrire des assertions SystemVerilog pour la vérification FPGA, avec l’objectif de faire mieux que les modèles frontier sur cette tâche précise. Je travaille sur la chaîne d’entraînement, le jeu de données et surtout une évaluation qui vérifie qu’une assertion vérifie réellement quelque chose, plutôt qu’elle ressemble à la référence.',
  },
  work: {
    title: 'Projets choisis',
    intro:
      'La plupart de ces projets ont été réalisés pour des clients, donc sans captures d’écran. Voici le problème de chacun et ce que j’y ai fait.',
    earlierTitle: 'Projets antérieurs et d’école',
    stackLabel: 'Technologies',
  },
  projects: [
    {
      ...en.projects[0],
      title: 'Générateur de SVA',
      context: 'GenAIFPGA, R&D AViSTO',
      period: '2026–aujourd’hui',
      summary:
        'Un modèle fine-tuné qui écrit des assertions SystemVerilog pour des composants FPGA, plus précises que celles des modèles frontier généralistes.',
      details: [
        'Fine-tuning QLoRA de Qwen2.5-Coder 7B, Qwen3.5 9B et 32B, et Qwen3.8 27B sur GPU OVH H100 et L40S.',
        'Validation croisée par circuit (GroupKFold) pour ne jamais tester le modèle sur un design vu à l’entraînement ; folds en parallèle ; loss masquée sur la réponse ; fusion des adaptateurs LoRA.',
        'Jeu de données reconstruit à partir des prompts réellement envoyés par le pipeline, découpé par signal, avec une attribution des assertions corrigée qui a permis de récupérer les propriétés temporelles de protocole perdues.',
        'Évaluation par pyslang à la place de ROUGE/BLEU : détection des assertions triviales, des erreurs de largeur de signal et des contradictions.',
      ],
    },
    {
      ...en.projects[1],
      title: 'Dossier patient multi-tenant',
      context: 'TNDConnect pour Sigal',
      summary:
        'Un dossier patient SaaS pour les professionnels de santé, où un établissement ne doit jamais voir les données d’un autre.',
      details: [
        'Services backend FastAPI et SQLModel sur PostgreSQL, architecture DDD, RBAC, Row-Level Security et audit des accès.',
        'Backend des widgets intégrables : domaines autorisés, URL d’iframe signées et points d’accès sécurisés.',
        'Formulaires React et TypeScript sur les parcours authentifiés, validés avec Zod et TanStack Query.',
      ],
    },
    {
      ...en.projects[2],
      summary:
        'Une application desktop qui calcule la tenue statique et la durée de vie en fatigue des pignons à partir de spectres de couple.',
      details: [
        'Calculs de fatigue vectorisés, courbes de fatigue démontrée et à marge sûre, agrégation des points d’essai.',
        'Architecture MVC PyQt5 qui synchronise pignons, pièces d’essai, points d’essai et bandes de couple avec les recalculs.',
        'Graphiques Matplotlib intégrés, tests de non-régression, documentation Sphinx et exécutable Windows PyInstaller.',
      ],
    },
    {
      ...en.projects[3],
      title: 'Générateur documentaire',
      summary:
        'Transforme les issues et milestones GitLab en release notes, VDD et dossiers de test, en RST et PDF.',
      details: [
        'Couche GitLab qui collecte les issues de plusieurs projets, filtre par milestone et classe par label.',
        'Tolérant aux labels incohérents et aux configurations partielles, journalisation pilotée par variables d’environnement.',
      ],
    },
    {
      ...en.projects[4],
      title: 'Analyseur d’efforts (LPBA)',
      summary:
        'Analyse les efforts et moments sur chaque zone d’un hélicoptère à partir de calculs CFD, et compare configurations de vol et appareils.',
      details: [
        'Lecture des fichiers de points CFD, regroupement des zones, changement de repère et transport des moments.',
        'Espaces de travail sauvegardés et graphiques linéaires, barres, 2D et 3D.',
      ],
    },
    {
      ...en.projects[5],
      summary:
        'Aide les ingénieurs à placer les équipements dans les compartiments d’un hélicoptère et à vérifier la charge thermique face aux marges de puissance et de température.',
      details: ['Placement par glisser-déposer, projets en JSON et rapport de synthèse généré.'],
    },
    {
      ...en.projects[6],
      summary:
        'Un service FastAPI qui exécute des modèles moteur (« decks ») livrés en DLL ou exécutable, un processus par session.',
      details: ['Cycle de vie des processus par session, support des DLL 64 bits, corrections sur les interfaces partagées et la copie de fichiers.'],
    },
    {
      ...en.projects[7],
      context: 'Projet interne AViSTO',
      summary:
        'Une plateforme fédérée de partage de données scientifiques. J’en ai conçu l’architecture et développé l’essentiel.',
      details: ['Microservices Go et ASP.NET derrière une gateway ASP.NET, gRPC entre services, front Angular.'],
    },
    {
      ...en.projects[8],
      title: 'Pilotage de machines de tri',
      summary:
        'L’application qui pilote et paramètre les machines de tri optique des déchets, développée dans une équipe de cinq.',
      details: ['Backend Python via OPC UA, interface React et Electron, et mise en place des tests unitaires et d’intégration.'],
    },
    {
      ...en.projects[9],
      title: 'Classification de vibrations',
      summary:
        'Classe les vibrations mesurées sur les chantiers pour que la plateforme IoT fixe automatiquement les seuils d’alerte.',
      details: ['Descripteurs par ondelettes et temps-fréquence, classifieurs scikit-learn et Keras, et un outil Tkinter d’étiquetage.'],
    },
  ],
  earlier: [
    { title: 'Traducteur VBA vers Python', text: 'Convertit le code VBA des decks Airbus en classes Python avec héritage et détection d’erreurs.' },
    { title: 'Plateforme de démo LoRa IoT', text: 'Passerelles Dragino et nœuds LoRaWAN en C++ vers The Things Network.' },
    { title: 'Simulation d’un modem 4G LTE', text: 'Symboles OFDM, trames LTE et canal multi-trajets, sous MATLAB.' },
    { title: 'Contrôle d’accès par plaque', text: 'Lecture de plaques à l’entrée avec Raspberry Pi, OpenCV et OCR.' },
    { title: 'GAN de génération de visages', text: 'Un GAN entraîné avec TensorFlow sur Colab.' },
  ],
  experience: {
    title: 'Parcours',
    jobs: [
      {
        company: 'AViSTO',
        role: 'Ingénieur logiciel, consultant',
        place: 'Aix-en-Provence',
        period: 'nov. 2022 – aujourd’hui',
        text: 'Projets pour Airbus, Pellenc ST et Sigal, et R&D interne en IA générative.',
      },
      {
        company: 'IDETEC',
        role: 'Ingénieur d’étude ML et traitement du signal',
        place: 'Aix-en-Provence',
        period: 'mars – août 2022',
        text: 'Classification de vibrations pour une plateforme de surveillance IoT.',
      },
      {
        company: 'OCP',
        role: 'Stagiaire en génie électrique',
        place: 'Jorf Lasfar, Maroc',
        period: 'juin – août 2021',
        text: 'Modes opératoires de maintenance pour variateurs de vitesse de forte puissance.',
      },
    ],
    educationTitle: 'Formation',
    education: [
      { school: 'ENIB, Brest', degree: 'Master 2 Signal et Télécommunications', year: '2022' },
      { school: 'ENSAM Meknès (Arts et Métiers)', degree: 'Diplôme d’ingénieur en génie électromécanique', year: '2021' },
    ],
  },
  skills: {
    title: 'Compétences',
    groups: [
      { name: 'Langages', items: en.skills.groups[0].items },
      { name: 'LLM', items: en.skills.groups[1].items },
      { name: 'Backend', items: en.skills.groups[2].items },
      { name: 'Frontend', items: en.skills.groups[3].items },
      { name: 'Desktop et calcul', items: en.skills.groups[4].items },
      { name: 'Données et ops', items: en.skills.groups[5].items },
      { name: 'Tests', items: en.skills.groups[6].items },
    ],
    languagesTitle: 'Langues',
    languages: ['Français, courant', 'Anglais, courant', 'Arabe, langue maternelle', 'Espagnol, notions'],
  },
  contact: {
    title: 'Me contacter',
    body: 'Je suis ouvert aux postes d’ingénieur logiciel et IA dans le sud de la France ou en télétravail.',
    email: en.contact.email,
    location: 'Aix-en-Provence, France',
  },
  footer: 'Construit avec Astro. Hébergé gratuitement.',
  themeLabel: 'Changer de thème',
};
