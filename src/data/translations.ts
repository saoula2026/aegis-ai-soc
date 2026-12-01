export type Language = 'fr' | 'en' | 'ar';

export interface SlideMeta {
  id: number;
  shortTitle: string;
}

export interface TranslationContent {
  meta: {
    brand: string;
    brandTag: string;
    university: string;
    faculty: string;
    degree: string;
    course: string;
    author: string;
    authorNative: string;
    presentationTitle: string;
    presentationSubtitle: string;
    academicYear: string;
  };
  nav: {
    presentation: string;
    dashboard: string;
    reports: string;
    themeLight: string;
    themeDark: string;
    fullscreenEnter: string;
    fullscreenExit: string;
    prevSlide: string;
    nextSlide: string;
    slideLabel: string;
    keyboardHint: string;
  };
  slidesMeta: SlideMeta[];
  slide1: {
    kicker: string;
    title: string;
    subtitle: string;
    authorLabel: string;
    courseLabel: string;
    institutionLabel: string;
    startDeckBtn: string;
    openSocBtn: string;
    pillars: Array<{
      title: string;
      metric: string;
      desc: string;
    }>;
  };
  slide2: {
    kicker: string;
    title: string;
    subtitle: string;
    modeLegacy: string;
    modeAi: string;
    metrics: Array<{
      label: string;
      legacyValue: string;
      aiValue: string;
      delta: string;
    }>;
    vectorsTitle: string;
    vectors: Array<{
      code: string;
      name: string;
      legacyGap: string;
      aiAdvantage: string;
    }>;
  };
  slide3: {
    kicker: string;
    title: string;
    subtitle: string;
    pipelineTitle: string;
    stages: Array<{
      step: string;
      name: string;
      model: string;
      formula: string;
      detail: string;
      latency: string;
    }>;
    xaiNoteTitle: string;
    xaiNoteBody: string;
  };
  slide4: {
    kicker: string;
    title: string;
    subtitle: string;
    loopTitle: string;
    loopSteps: Array<{
      phase: string;
      title: string;
      detail: string;
    }>;
    policyTitle: string;
    tiers: Array<{
      tier: string;
      confidence: string;
      blastRadius: string;
      mode: string;
      example: string;
    }>;
  };
  slide5: {
    kicker: string;
    title: string;
    subtitle: string;
    expandBtn: string;
  };
  slide6: {
    kicker: string;
    title: string;
    subtitle: string;
    challenges: Array<{
      id: string;
      category: string;
      title: string;
      riskLevel: string;
      problem: string;
      mitigation: string;
    }>;
  };
  slide7: {
    kicker: string;
    title: string;
    subtitle: string;
    takeaways: Array<{
      title: string;
      body: string;
    }>;
    roadmapTitle: string;
    roadmap: Array<{
      horizon: string;
      item: string;
      impact: string;
    }>;
    ctaDashboard: string;
    ctaReports: string;
    defenseBadge: string;
  };
  soc: {
    headerTitle: string;
    headerSubtitle: string;
    backToDeck: string;
    exportSnapshot: string;
    exportedToast: string;
    scenarioTitle: string;
    controls: {
      play: string;
      pause: string;
      step: string;
      reset: string;
      speed: string;
      injectAttack: string;
    };
    kpis: {
      anomalyScore: string;
      anomalySub: string;
      eventsAnalyzed: string;
      activeThreats: string;
      mttr: string;
      modelThreshold: string;
    };
    terminal: {
      title: string;
      source: string;
      liveBadge: string;
      pausedBadge: string;
      waiting: string;
      linesUnit: string;
    };
    xai: {
      title: string;
      subtitle: string;
      autoencoderLabel: string;
      thresholdLabel: string;
      classificationLabel: string;
      mitreLabel: string;
      shapTitle: string;
      reasoningTitle: string;
      normalState: string;
      suspiciousState: string;
      criticalState: string;
      containedState: string;
    };
    soar: {
      title: string;
      modeAuto: string;
      modeHitl: string;
      statusIdle: string;
      statusPending: string;
      statusExecuting: string;
      statusContained: string;
      approveBtn: string;
      dismissBtn: string;
      executeManualBtn: string;
      playbookLabel: string;
      targetLabel: string;
      auditLogTitle: string;
    };
  };
  reports: {
    kicker: string;
    title: string;
    subtitle: string;
    statusBadge: string;
    plannedTitle: string;
    formats: Array<{
      ext: string;
      name: string;
      desc: string;
      eta: string;
    }>;
    previewTitle: string;
    previewMeta: string[];
    backDashboard: string;
    backDeck: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  fr: {
    meta: {
      brand: 'AEGIS AI-SOC',
      brandTag: 'M1 IA • Tissemsilt',
      university: 'Université de Tissemsilt',
      faculty: 'Faculté des Sciences et de la Technologie',
      degree: 'Master 1 Intelligence Artificielle',
      course: 'Module : Technologies Émergentes',
      author: 'Saoula Youcef Abderrazak',
      authorNative: 'صولة يوسف عبد الرزاق',
      presentationTitle: 'Systèmes de Cybersécurité Améliorés par l’IA',
      presentationSubtitle:
        'De la détection comportementale non supervisée (Autoencoders & XAI) à l’orchestration autonome SOAR avec supervision humaine.',
      academicYear: 'Année Universitaire 2025 / 2026',
    },
    nav: {
      presentation: 'Présentation',
      dashboard: 'Console AI-SOC',
      reports: 'Rapports',
      themeLight: 'Mode Clair',
      themeDark: 'Mode Sombre',
      fullscreenEnter: 'Plein écran',
      fullscreenExit: 'Quitter plein écran',
      prevSlide: 'Diapositive précédente',
      nextSlide: 'Diapositive suivante',
      slideLabel: 'Diapo',
      keyboardHint: 'Flèches ← → ou Espace pour naviguer',
    },
    slidesMeta: [
      { id: 1, shortTitle: 'Titre & Contexte' },
      { id: 2, shortTitle: 'Paysage des Menaces' },
      { id: 3, shortTitle: 'Détection IA & XAI' },
      { id: 4, shortTitle: 'Orchestration SOAR' },
      { id: 5, shortTitle: 'Simulateur AI-SOC' },
      { id: 6, shortTitle: 'Défis & Éthique' },
      { id: 7, shortTitle: 'Conclusion & Futur' },
    ],
    slide1: {
      kicker: 'Soutenance Académique • Master 1 Intelligence Artificielle',
      title: 'Systèmes de Cybersécurité Améliorés par l’IA',
      subtitle:
        'Conception d’un Centre d’Opérations de Sécurité (SOC) nouvelle génération combinant apprentissage profond non supervisé, explicabilité SHAP et confinement SOAR hybride.',
      authorLabel: 'Présenté par',
      courseLabel: 'Module académique',
      institutionLabel: 'Établissement',
      startDeckBtn: 'Explorer la présentation',
      openSocBtn: 'Lancer le Simulateur SOC',
      pillars: [
        {
          title: 'Détection Zero-Day',
          metric: 'MSE > τ',
          desc: 'Autoencodeurs profonds et Isolation Forest modélisant la ligne de base comportementale sans signatures.',
        },
        {
          title: 'IA Explicable (XAI)',
          metric: 'SHAP φᵢ',
          desc: 'Attribution transparente des poids de caractéristiques pour éliminer l’effet boîte noire en SOC.',
        },
        {
          title: 'SOAR Hybride (HITL)',
          metric: '< 200 ms',
          desc: 'Playbooks de confinement gradués : isolation autonome à faible risque et validation humaine critique.',
        },
      ],
    },
    slide2: {
      kicker: 'Analyse Comparative • Limites des SOC Traditionnels',
      title: 'Paysage des Menaces & Fatigue d’Alerte',
      subtitle:
        'Les architectures SIEM/IDS basées uniquement sur des règles statiques échouent face aux menaces polymorphes, au Living-off-the-Land (LotL) et au volume exponentiel de télémétrie.',
      modeLegacy: 'SOC Traditionnel (Règles & Signatures)',
      modeAi: 'SOC Augmenté par l’IA (AEGIS)',
      metrics: [
        {
          label: 'Taux de faux positifs',
          legacyValue: '68 % – 74 %',
          aiValue: '4,2 %',
          delta: '-93 % de bruit d’alerte',
        },
        {
          label: 'Temps moyen de détection (MTTD)',
          legacyValue: '19,4 heures',
          aiValue: '1,8 sec',
          delta: 'Corrélation temps réel',
        },
        {
          label: 'Temps moyen de réponse (MTTR)',
          legacyValue: '4,5 heures',
          aiValue: '180 ms',
          delta: 'Playbook SOAR automatisé',
        },
        {
          label: 'Couverture attaques Zero-Day',
          legacyValue: '~12 %',
          aiValue: '94,6 %',
          delta: 'Modèle comportemental UEBA',
        },
      ],
      vectorsTitle: 'Vecteurs d’attaque critiques étudiés',
      vectors: [
        {
          code: 'T1110',
          name: 'Force Brute SSH & Credential Stuffing',
          legacyGap: 'Seuils fixes facilement contournés par attaques distribuées lentes (low-and-slow).',
          aiAdvantage: 'Détection par entropie temporelle inter-paquets et graphe de provenance IP.',
        },
        {
          code: 'T1496',
          name: 'Cryptojacking furtif (xmrig / eBPF)',
          legacyGap: 'Binaire renommé (ex. kworker) invisible aux listes de hachage SHA-256.',
          aiAdvantage: 'Autoencodeur sur séquences d’appels système (syscalls) et dérive CPU/stratum.',
        },
        {
          code: 'T1059',
          name: 'Living-off-the-Land (LotL)',
          legacyGap: 'Usage légitime de curl, bash ou systemd générant peu d’alertes isolées.',
          aiAdvantage: 'Analyse séquentielle Transformer des chaînes d’exécution parent-enfant.',
        },
      ],
    },
    slide3: {
      kicker: 'Architecture de Détection • Pipeline ML & XAI',
      title: 'Détection Comportementale & IA Explicable',
      subtitle:
        'Cliquez sur chaque étage du pipeline pour inspecter la formulation mathématique, la latence d’inférence et le rôle de l’explicabilité dans la prise de décision analytique.',
      pipelineTitle: 'Pipeline d’inférence temps réel (Télémétrie Linux → Décision)',
      stages: [
        {
          step: '01',
          name: 'Ingestion & Tokenisation',
          model: 'Parser Syslog / Auditd + Drain3',
          formula: 'eₜ = Embed(template(logₜ), Δt)',
          detail:
            'Normalisation des journaux /var/log/auth.log et auditd en vecteurs numériques structurés (fréquence IP, entropie utilisateur, fenêtre glissante 30s).',
          latency: '1,2 ms',
        },
        {
          step: '02',
          name: 'Détection d’Anomalies Non Supervisée',
          model: 'Deep Autoencoder + Isolation Forest',
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          detail:
            'Entraîné exclusivement sur le trafic nominal du serveur. Toute déviation structurelle (ex. spawn xmrig post-SSH) élève drastiquement l’erreur de reconstruction.',
          latency: '6,8 ms',
        },
        {
          step: '03',
          name: 'Corrélation Séquentielle UEBA',
          model: 'Bi-LSTM / Mini-Transformer',
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          detail:
            'Relie des événements faibles isolés (échecs SSH → connexion root réussie → curl /tmp → processus Stratum) en une chaîne d’attaque cohérente MITRE ATT&CK.',
          latency: '9,4 ms',
        },
        {
          step: '04',
          name: 'Couche d’Explicabilité XAI',
          model: 'TreeSHAP / KernelSHAP Local',
          formula: 'f(x) = φ₀ + Σ φᵢ (attribution)',
          detail:
            'Décompose le score d’anomalie en contributions lisibles par l’analyste SOC (ex. +0.42 sur port Stratum 3333, +0.31 sur CPU Nice=19).',
          latency: '11,0 ms',
        },
      ],
      xaiNoteTitle: 'Pourquoi l’XAI est non négociable en cybersécurité ?',
      xaiNoteBody:
        'Un modèle boîte noire qui bloque un serveur de production sans justification détruit la confiance de l’analyste. SHAP transforme une alerte opaque en preuve auditable.',
    },
    slide4: {
      kicker: 'Réponse Autonome • SOAR & Supervision Humaine',
      title: 'Boucle SOAR & Gouvernance Human-in-the-Loop',
      subtitle:
        'L’automatisation aveugle expose à l’auto-déni de service (Self-DoS). AEGIS arbitre chaque action selon la confiance du modèle et le rayon d’impact opérationnel.',
      loopTitle: 'Boucle cybernétique OODA augmentée',
      loopSteps: [
        {
          phase: '01 · Observer',
          title: 'Télémétrie continue',
          detail: 'Flux auth.log, syscalls eBPF et métriques CPU/réseau corrélés en continu.',
        },
        {
          phase: '02 · Expliquer',
          title: 'Diagnostic XAI',
          detail: 'Calcul du score d’anomalie Autoencoder et des vecteurs SHAP dominants.',
        },
        {
          phase: '03 · Arbitrer',
          title: 'Matrice de risque',
          detail: 'Sélection automatique vs validation humaine selon le score de blast-radius.',
        },
        {
          phase: '04 · Contenir',
          title: 'Exécution & Audit',
          detail: 'Application iptables / SIGKILL PID avec journalisation immuable.',
        },
      ],
      policyTitle: 'Politique d’arbitrage Autonome vs HITL',
      tiers: [
        {
          tier: 'Niveau 1 · Faible Impact',
          confidence: 'Confiance ≥ 0,92',
          blastRadius: 'IP externe non critique',
          mode: 'Autonome (< 200 ms)',
          example: 'DROP iptables sur IP source de brute-force SSH',
        },
        {
          tier: 'Niveau 2 · Impact Modéré',
          confidence: 'Confiance 0,75 – 0,91',
          blastRadius: 'Processus utilisateur isolé',
          mode: 'Autonome + Notification',
          example: 'SIGSTOP / SIGKILL sur binaire suspect /tmp/.cache/xmrig',
        },
        {
          tier: 'Niveau 3 · Critique (HITL)',
          confidence: 'Impact Production Élevé',
          blastRadius: 'Compte privilégié / Hôte cœur',
          mode: 'Approbation Humaine Requise',
          example: 'Révocation de session SSH root & verrouillage du nœud prod-ai-01',
        },
      ],
    },
    slide5: {
      kicker: 'Démonstration Interactive • Télémétrie & Confinement',
      title: 'Console Opérationnelle AEGIS AI-SOC',
      subtitle:
        'Simulation en direct d’une intrusion Ubuntu (SSH Brute-Force → Dépôt /tmp/.sysd/xmrig). Observez le flux système, le moteur XAI et déclenchez la réponse SOAR.',
      expandBtn: 'Ouvrir en mode Console Autonome (/dashboard)',
    },
    slide6: {
      kicker: 'Analyse Critique • Risques, Limites & Conformité',
      title: 'Défis Adversariaux, Dérive & Éthique de l’IA',
      subtitle:
        'Un système d’IA défensif devient lui-même une surface d’attaque. Une évaluation rigoureuse impose d’anticiper l’évasion adversariale, la dérive et la confidentialité.',
      challenges: [
        {
          id: 'ADV-01',
          category: 'Sécurité de l’IA',
          title: 'Attaques Adversariales & Empoisonnement',
          riskLevel: 'Critique',
          problem:
            'Des attaquants injectent des perturbations subtiles (padding de paquets, temporisation) ou empoisonnent la phase d’apprentissage pour masquer le cryptojacking.',
          mitigation:
            'Entraînement adversarial (PGD), ensembles multi-modèles et validation cryptographique des journaux d’entraînement.',
        },
        {
          id: 'DRF-02',
          category: 'Fiabilité ML',
          title: 'Concept Drift & Évolution Infrastructure',
          riskLevel: 'Élevé',
          problem:
            'Les mises à jour système ou nouveaux déploiements modifient la distribution nominale, dégradant le seuil τ de l’Autoencoder.',
          mitigation:
            'Surveillance PSI (Population Stability Index) et ré-entraînement incrémental validé par jeu de référence.',
        },
        {
          id: 'OPS-03',
          category: 'Sûreté Opérationnelle',
          title: 'Risque de Faux Confinement (Self-DoS)',
          riskLevel: 'Critique',
          problem:
            'Un faux positif bloquant un administrateur légitime ou un service critique provoque une indisponibilité majeure.',
          mitigation:
            'Garde-fous HITL sur comptes root/DB, listes d’autorisation strictes et mécanisme de rollback en un clic.',
        },
        {
          id: 'ETH-04',
          category: 'Droit & Éthique',
          title: 'Vie Privée & Souveraineté (Loi 18-07 / RGPD)',
          riskLevel: 'Modéré',
          problem:
            'L’inspection approfondie des journaux expose des identifiants personnels et comportements employés.',
          mitigation:
            'Pseudonymisation à la source par hachage salé, rétention minimale et inférence locale sans fuite cloud.',
        },
      ],
    },
    slide7: {
      kicker: 'Synthèse & Perspectives • Master 1 IA',
      title: 'Conclusion & Feuille de Route de Recherche',
      subtitle:
        'L’IA ne remplace pas l’analyste de cybersécurité : elle amplifie sa capacité cognitive en comprimant le bruit opérationnel et en accélérant le confinement vérifiable.',
      takeaways: [
        {
          title: 'Synergie Homme-Machine',
          body: 'La détection non supervisée capture l’inconnu tandis que l’analyste conserve l’autorité stratégique sur les décisions critiques.',
        },
        {
          title: 'Explicabilité par Conception',
          body: 'L’intégration native de SHAP réduit la fatigue d’alerte en livrant immédiatement la cause racine technique.',
        },
        {
          title: 'Architecture Modulaire & Portabilité',
          body: 'Pipeline léger compatible avec l’inférence sur serveur Linux Ubuntu via télémétrie standard auth.log et eBPF.',
        },
      ],
      roadmapTitle: 'Perspectives de recherche (Master 2 & Déploiement)',
      roadmap: [
        {
          horizon: 'Phase T+1',
          item: 'Apprentissage Fédéré inter-universitaire',
          impact: 'Partage de signatures d’anomalies sans exposer les journaux bruts locaux.',
        },
        {
          horizon: 'Phase T+2',
          item: 'Sondes noyau eBPF & Corrélation Graphe',
          impact: 'Visibilité niveau syscall avec surcharge CPU inférieure à 1,5 %.',
        },
        {
          horizon: 'Phase T+3',
          item: 'Copilote RAG pour rapports d’incidents',
          impact: 'Génération automatique de synthèses forensiques signées (PDF/LaTeX).',
        },
      ],
      ctaDashboard: 'Explorer la Console AI-SOC',
      ctaReports: 'Module Rapports Académiques',
      defenseBadge: 'Prêt pour Questions & Discussion du Jury',
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • Console Autonome de Réponse',
      headerSubtitle: 'Nœud surveillé : prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS • Kernel 6.8)',
      backToDeck: 'Retour à la présentation',
      exportSnapshot: 'Exporter l’état JSON',
      exportedToast: 'Instantané forensique exporté (JSON)',
      scenarioTitle: 'Scénario actif : SSH Brute-Force → Escalade & Cryptojacking (xmrig)',
      controls: {
        play: 'Démarrer',
        pause: 'Pause',
        step: 'Pas suivant',
        reset: 'Réinitialiser',
        speed: 'Vitesse',
        injectAttack: 'Injecter Pic d’Attaque',
      },
      kpis: {
        anomalyScore: 'Score d’anomalie Autoencoder',
        anomalySub: 'Seuil critique τ = 0.720',
        eventsAnalyzed: 'Événements analysés',
        activeThreats: 'Menaces actives',
        mttr: 'Latence détection → action',
        modelThreshold: 'Seuil décisionnel τ',
      },
      terminal: {
        title: 'Flux Télémétrie Temps Réel',
        source: '/var/log/auth.log + auditd',
        liveBadge: 'FLUX ACTIF',
        pausedBadge: 'EN PAUSE',
        waiting: 'En attente de télémétrie… Lancez la simulation.',
        linesUnit: 'lignes',
      },
      xai: {
        title: 'Moteur d’Inférence & IA Explicable (XAI)',
        subtitle: 'Reconstruction Autoencoder + Attribution locale SHAP',
        autoencoderLabel: 'Erreur de reconstruction (MSE normalisée)',
        thresholdLabel: 'Seuil τ',
        classificationLabel: 'Classification comportementale',
        mitreLabel: 'Techniques MITRE ATT&CK',
        shapTitle: 'Poids des caractéristiques SHAP (Contribution au risque)',
        reasoningTitle: 'Synthèse explicative pour l’analyste',
        normalState: 'Comportement Nominal',
        suspiciousState: 'Anomalie Détectée (Brute-Force)',
        criticalState: 'Intrusion Critique (Cryptojacking)',
        containedState: 'Menace Neutralisée & Isolée',
      },
      soar: {
        title: 'Orchestration SOAR & Garde-Fou HITL',
        modeAuto: 'Mode Autonome',
        modeHitl: 'Human-in-the-Loop (HITL)',
        statusIdle: 'Surveillance passive — aucune remédiation requise.',
        statusPending: 'Action critique prête : validation humaine requise pour le confinement.',
        statusExecuting: 'Exécution du playbook de confinement en cours…',
        statusContained: 'Hôte sécurisé : IP bloquée via iptables & processus xmrig terminé.',
        approveBtn: 'Approuver le confinement',
        dismissBtn: 'Ignorer / Marquer faux positif',
        executeManualBtn: 'Déclencher confinement manuel',
        playbookLabel: 'Playbook proposé',
        targetLabel: 'Cibles identifiées',
        auditLogTitle: 'Journal d’audit SOAR',
      },
    },
    reports: {
      kicker: 'Module Futur • Architecture Extensible',
      title: 'Générateur de Rapports Forensiques & Académiques',
      subtitle:
        'Espace réservé à l’exportation cryptographiquement signée des journaux d’incidents, preuves SHAP et annexes LaTeX pour l’audit SOC et la documentation académique.',
      statusBadge: 'Feuille de route v2.0 • En cours de spécification',
      plannedTitle: 'Formats d’exportation prévus',
      formats: [
        {
          ext: 'PDF / A-2b',
          name: 'Rapport Exécutif d’Incident SOC',
          desc: 'Chronologie MITRE ATT&CK, captures XAI SHAP et empreinte SHA-256 des playbooks exécutés.',
          eta: 'Jalon Q2',
        },
        {
          ext: 'LaTeX (.tex)',
          name: 'Annexe Académique Reproductible',
          desc: 'Export direct des tableaux de métriques et graphiques TikZ pour mémoires de Master.',
          eta: 'Jalon Q2',
        },
        {
          ext: 'STIX 2.1 / JSON',
          name: 'Flux Threat Intelligence Partageable',
          desc: 'Indicateurs de compromission (IoC) normalisés pour ingestion MISP ou OpenCTI.',
          eta: 'Jalon Q3',
        },
      ],
      previewTitle: 'Aperçu du manifeste d’audit (Simulation)',
      previewMeta: [
        'Émetteur : AEGIS AI-SOC Engine v1.0 — Université de Tissemsilt',
        'Auteur : Saoula Youcef Abderrazak (Master 1 IA)',
        'Intégrité : SHA-256 vérifié localement sans télémétrie externe',
      ],
      backDashboard: 'Aller vers la Console AI-SOC',
      backDeck: 'Retour à la Présentation',
    },
  },
  en: {
    meta: {
      brand: 'AEGIS AI-SOC',
      brandTag: 'M1 AI • Tissemsilt',
      university: 'University of Tissemsilt',
      faculty: 'Faculty of Science and Technology',
      degree: 'Master 1 Artificial Intelligence',
      course: 'Course: Emerging Technologies',
      author: 'Saoula Youcef Abderrazak',
      authorNative: 'صولة يوسف عبد الرزاق',
      presentationTitle: 'AI-Enhanced Cybersecurity Systems',
      presentationSubtitle:
        'From unsupervised behavioral anomaly detection (Autoencoders & XAI) to autonomous SOAR containment with Human-in-the-Loop governance.',
      academicYear: 'Academic Year 2025 / 2026',
    },
    nav: {
      presentation: 'Presentation',
      dashboard: 'AI-SOC Console',
      reports: 'Reports',
      themeLight: 'Light Mode',
      themeDark: 'Dark Mode',
      fullscreenEnter: 'Fullscreen',
      fullscreenExit: 'Exit Fullscreen',
      prevSlide: 'Previous slide',
      nextSlide: 'Next slide',
      slideLabel: 'Slide',
      keyboardHint: 'Use ← → arrows or Space to navigate',
    },
    slidesMeta: [
      { id: 1, shortTitle: 'Title & Context' },
      { id: 2, shortTitle: 'Threat Landscape' },
      { id: 3, shortTitle: 'AI & XAI Detection' },
      { id: 4, shortTitle: 'SOAR Orchestration' },
      { id: 5, shortTitle: 'Live AI-SOC Demo' },
      { id: 6, shortTitle: 'Challenges & Ethics' },
      { id: 7, shortTitle: 'Conclusion & Future' },
    ],
    slide1: {
      kicker: 'Academic Defense • Master 1 Artificial Intelligence',
      title: 'AI-Enhanced Cybersecurity Systems',
      subtitle:
        'Engineering a next-generation Security Operations Center (SOC) combining unsupervised deep anomaly detection, SHAP explainability, and risk-tiered SOAR containment.',
      authorLabel: 'Presented by',
      courseLabel: 'Course Module',
      institutionLabel: 'Institution',
      startDeckBtn: 'Start Presentation',
      openSocBtn: 'Launch Live SOC Simulator',
      pillars: [
        {
          title: 'Zero-Day Detection',
          metric: 'MSE > τ',
          desc: 'Deep Autoencoders and Isolation Forests modeling behavioral baselines without static signatures.',
        },
        {
          title: 'Explainable AI (XAI)',
          metric: 'SHAP φᵢ',
          desc: 'Transparent feature-level attribution eliminating black-box mistrust inside Tier-2 SOC workflows.',
        },
        {
          title: 'Hybrid SOAR (HITL)',
          metric: '< 200 ms',
          desc: 'Risk-tiered playbooks: autonomous low-blast containment paired with human approval on critical assets.',
        },
      ],
    },
    slide2: {
      kicker: 'Comparative Analysis • Legacy SOC Bottlenecks',
      title: 'Evolving Threat Landscape & Alert Fatigue',
      subtitle:
        'Rule-based SIEM and signature IDS/IPS architectures break down against polymorphic payloads, Living-off-the-Land (LotL) binaries, and high-velocity telemetry.',
      modeLegacy: 'Legacy Rule-Based SOC',
      modeAi: 'AI-Augmented SOC (AEGIS)',
      metrics: [
        {
          label: 'False positive rate',
          legacyValue: '68% – 74%',
          aiValue: '4.2%',
          delta: '-93% analyst alert noise',
        },
        {
          label: 'Mean Time to Detect (MTTD)',
          legacyValue: '19.4 hours',
          aiValue: '1.8 sec',
          delta: 'Real-time log correlation',
        },
        {
          label: 'Mean Time to Respond (MTTR)',
          legacyValue: '4.5 hours',
          aiValue: '180 ms',
          delta: 'Automated SOAR playbook',
        },
        {
          label: 'Zero-Day recall coverage',
          legacyValue: '~12%',
          aiValue: '94.6%',
          delta: 'UEBA behavioral baseline',
        },
      ],
      vectorsTitle: 'Primary adversarial attack vectors examined',
      vectors: [
        {
          code: 'T1110',
          name: 'SSH Brute-Force & Credential Stuffing',
          legacyGap: 'Static rate limits are trivially evaded by low-and-slow distributed probes.',
          aiAdvantage: 'Inter-arrival entropy analysis combined with temporal IP provenance graphs.',
        },
        {
          code: 'T1496',
          name: 'Stealth Cryptojacking (xmrig / eBPF)',
          legacyGap: 'Renamed binaries (e.g., kworker) bypass static SHA-256 hash blocklists.',
          aiAdvantage: 'Autoencoder trained on syscall sequences, Stratum traffic, and CPU drift.',
        },
        {
          code: 'T1059',
          name: 'Living-off-the-Land (LotL)',
          legacyGap: 'Legitimate tools (curl, bash, systemd) trigger few isolated signature rules.',
          aiAdvantage: 'Sequence modeling over parent-child process execution lineages.',
        },
      ],
    },
    slide3: {
      kicker: 'Detection Architecture • ML & XAI Pipeline',
      title: 'Behavioral Detection & Explainable AI',
      subtitle:
        'Select each stage of the inference pipeline to inspect its mathematical formulation, latency budget, and how XAI bridges model output to SOC analyst trust.',
      pipelineTitle: 'Real-time inference pipeline (Linux Telemetry → Decision)',
      stages: [
        {
          step: '01',
          name: 'Ingestion & Tokenization',
          model: 'Syslog / Auditd Parser + Drain3',
          formula: 'eₜ = Embed(template(logₜ), Δt)',
          detail:
            'Parses /var/log/auth.log and auditd events into structured feature vectors (IP failure velocity, user entropy, 30s sliding window).',
          latency: '1.2 ms',
        },
        {
          step: '02',
          name: 'Unsupervised Anomaly Scoring',
          model: 'Deep Autoencoder + Isolation Forest',
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          detail:
            'Trained solely on nominal baseline behavior. Structural deviations such as post-SSH xmrig execution sharply spike reconstruction error.',
          latency: '6.8 ms',
        },
        {
          step: '03',
          name: 'UEBA Sequence Correlation',
          model: 'Bi-LSTM / Mini-Transformer',
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          detail:
            'Links weak isolated signals (SSH failures → root login → curl /tmp → Stratum pool) into a coherent MITRE ATT&CK kill chain.',
          latency: '9.4 ms',
        },
        {
          step: '04',
          name: 'Explainability Layer (XAI)',
          model: 'TreeSHAP / Local KernelSHAP',
          formula: 'f(x) = φ₀ + Σ φᵢ (attribution)',
          detail:
            'Decomposes the anomaly score into human-auditable attributions (e.g., +0.42 Stratum Port 3333, +0.31 CPU Nice=19).',
          latency: '11.0 ms',
        },
      ],
      xaiNoteTitle: 'Why XAI is mandatory in production cybersecurity',
      xaiNoteBody:
        'A black-box model that isolates a production node without rationale erodes operator trust. SHAP turns an opaque alert into verifiable forensic evidence.',
    },
    slide4: {
      kicker: 'Autonomous Response • SOAR & Human Governance',
      title: 'SOAR Loop & Human-in-the-Loop Governance',
      subtitle:
        'Unchecked automation risks catastrophic Self-DoS. AEGIS routes every response action through a confidence vs. blast-radius policy matrix.',
      loopTitle: 'AI-Augmented OODA cybernetic loop',
      loopSteps: [
        {
          phase: '01 · Observe',
          title: 'Continuous telemetry',
          detail: 'auth.log streams, eBPF syscalls, and CPU/socket counters ingested live.',
        },
        {
          phase: '02 · Explain',
          title: 'XAI diagnostics',
          detail: 'Autoencoder reconstruction score paired with top SHAP feature drivers.',
        },
        {
          phase: '03 · Arbitrate',
          title: 'Risk-tier policy',
          detail: 'Autonomous execution vs. HITL approval gated by operational blast radius.',
        },
        {
          phase: '04 · Contain',
          title: 'Enforce & Audit',
          detail: 'iptables drop / SIGKILL PID applied with immutable cryptographic logging.',
        },
      ],
      policyTitle: 'Autonomous vs. HITL Decision Policy',
      tiers: [
        {
          tier: 'Tier 1 · Low Blast Radius',
          confidence: 'Confidence ≥ 0.92',
          blastRadius: 'External untrusted IP',
          mode: 'Autonomous (< 200 ms)',
          example: 'iptables DROP on external SSH brute-force source IP',
        },
        {
          tier: 'Tier 2 · Moderate Impact',
          confidence: 'Confidence 0.75 – 0.91',
          blastRadius: 'Isolated user-space binary',
          mode: 'Autonomous + Alert',
          example: 'SIGSTOP / SIGKILL suspicious /tmp/.cache/xmrig process',
        },
        {
          tier: 'Tier 3 · Critical (HITL)',
          confidence: 'High Production Impact',
          blastRadius: 'Privileged account / Core host',
          mode: 'Human Approval Required',
          example: 'Revoke active root SSH session & quarantine prod-ai-01',
        },
      ],
    },
    slide5: {
      kicker: 'Interactive Demonstration • Telemetry & Containment',
      title: 'AEGIS AI-SOC Operational Console',
      subtitle:
        'Live simulation of an Ubuntu intrusion (SSH Brute-Force → /tmp/.sysd/xmrig cryptojacker). Inspect raw logs, XAI SHAP weights, and trigger SOAR containment.',
      expandBtn: 'Open Standalone Console (/dashboard)',
    },
    slide6: {
      kicker: 'Critical Evaluation • Risks, Limits & Ethics',
      title: 'Adversarial AI, Drift & Ethical Governance',
      subtitle:
        'Defensive AI introduces its own attack surface. Rigorous deployment requires explicit defenses against evasion, distribution drift, and privacy leakage.',
      challenges: [
        {
          id: 'ADV-01',
          category: 'AI Security',
          title: 'Adversarial Evasion & Data Poisoning',
          riskLevel: 'Critical',
          problem:
            'Attackers craft low-entropy padding or poison baseline logs to shift the Autoencoder decision boundary and hide cryptojacking.',
          mitigation:
            'Adversarial training (PGD), multi-model ensembles, and integrity-verified training log pipelines.',
        },
        {
          id: 'DRF-02',
          category: 'ML Reliability',
          title: 'Concept Drift & Infrastructure Churn',
          riskLevel: 'High',
          problem:
            'Routine OS patches or workload shifts alter nominal distributions, inflating false positives around threshold τ.',
          mitigation:
            'Continuous PSI (Population Stability Index) drift monitoring with gated incremental retraining.',
        },
        {
          id: 'OPS-03',
          category: 'Operational Safety',
          title: 'False Containment Risk (Self-DoS)',
          riskLevel: 'Critical',
          problem:
            'Blocking a legitimate admin IP or core daemon under a false positive can cause severe service downtime.',
          mitigation:
            'Mandatory HITL gates for privileged assets, strict allowlists, and one-click playbook rollback.',
        },
        {
          id: 'ETH-04',
          category: 'Law & Ethics',
          title: 'Privacy & Sovereignty (Law 18-07 / GDPR)',
          riskLevel: 'Moderate',
          problem:
            'Deep log analytics expose personally identifiable usernames, IP histories, and operator behavior.',
          mitigation:
            'Edge salted-hash pseudonymization, strict retention bounds, and on-premise local inference.',
        },
      ],
    },
    slide7: {
      kicker: 'Synthesis & Outlook • Master 1 AI',
      title: 'Conclusion & Future Research Roadmap',
      subtitle:
        'AI does not replace the cybersecurity analyst—it amplifies human judgment by compressing telemetry noise into verifiable, explainable containment actions.',
      takeaways: [
        {
          title: 'Human-AI Synergy',
          body: 'Unsupervised ML surfaces unknown threats in milliseconds while operators retain strategic control over high-impact containment.',
        },
        {
          title: 'Explainability by Design',
          body: 'Native SHAP attribution eliminates alert ambiguity by surfacing exact root-cause indicators alongside every score.',
        },
        {
          title: 'Lightweight Modular Stack',
          body: 'Designed for practical edge inference over standard Linux auth.log, auditd, and kernel eBPF telemetry.',
        },
      ],
      roadmapTitle: 'Research trajectory (Master 2 & Production)',
      roadmap: [
        {
          horizon: 'Phase T+1',
          item: 'Cross-Campus Federated Threat Learning',
          impact: 'Share anomaly weights across institutions without exposing raw private logs.',
        },
        {
          horizon: 'Phase T+2',
          item: 'eBPF Kernel Probes & Graph Correlation',
          impact: 'Syscall-level provenance tracking with under 1.5% CPU overhead.',
        },
        {
          horizon: 'Phase T+3',
          item: 'RAG Incident Forensics Copilot',
          impact: 'Automated generation of cryptographically signed PDF/LaTeX audit reports.',
        },
      ],
      ctaDashboard: 'Open Standalone AI-SOC',
      ctaReports: 'Academic Reports Module',
      defenseBadge: 'Ready for Jury Questions & Discussion',
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • Autonomous Response Console',
      headerSubtitle: 'Monitored node: prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS • Kernel 6.8)',
      backToDeck: 'Back to Presentation',
      exportSnapshot: 'Export JSON Snapshot',
      exportedToast: 'Forensic state snapshot exported (JSON)',
      scenarioTitle: 'Active Scenario: SSH Brute-Force → Payload Drop & Cryptojacking (xmrig)',
      controls: {
        play: 'Play Stream',
        pause: 'Pause',
        step: 'Step Event',
        reset: 'Reset',
        speed: 'Speed',
        injectAttack: 'Inject Attack Spike',
      },
      kpis: {
        anomalyScore: 'Autoencoder Anomaly Score',
        anomalySub: 'Critical threshold τ = 0.720',
        eventsAnalyzed: 'Events Analyzed',
        activeThreats: 'Active Threats',
        mttr: 'Detect → Contain Latency',
        modelThreshold: 'Decision Threshold τ',
      },
      terminal: {
        title: 'Live Telemetry Stream',
        source: '/var/log/auth.log + auditd',
        liveBadge: 'STREAMING',
        pausedBadge: 'PAUSED',
        waiting: 'Awaiting telemetry… Press Play or Step to begin.',
        linesUnit: 'lines',
      },
      xai: {
        title: 'Inference & Explainable AI (XAI) Engine',
        subtitle: 'Autoencoder Reconstruction Error + Local SHAP Weights',
        autoencoderLabel: 'Reconstruction Error (Normalized MSE)',
        thresholdLabel: 'Threshold τ',
        classificationLabel: 'Behavioral Classification',
        mitreLabel: 'MITRE ATT&CK Mapping',
        shapTitle: 'SHAP Feature Attribution Weights',
        reasoningTitle: 'Analyst-Readable Diagnostic',
        normalState: 'Nominal Baseline',
        suspiciousState: 'Anomaly Flagged (Brute-Force)',
        criticalState: 'Critical Intrusion (Cryptojacking)',
        containedState: 'Threat Neutralized & Isolated',
      },
      soar: {
        title: 'SOAR Orchestration & HITL Gate',
        modeAuto: 'Autonomous Mode',
        modeHitl: 'Human-in-the-Loop (HITL)',
        statusIdle: 'Passive monitoring — no containment action required.',
        statusPending: 'High-impact containment staged: awaiting operator approval.',
        statusExecuting: 'Executing containment playbook on prod-ai-tissemsilt-01…',
        statusContained: 'Host secured: attacker IP dropped via iptables & xmrig terminated.',
        approveBtn: 'Approve Containment',
        dismissBtn: 'Dismiss / Mark False Positive',
        executeManualBtn: 'Execute Manual Containment',
        playbookLabel: 'Staged Playbook',
        targetLabel: 'Identified Targets',
        auditLogTitle: 'SOAR Audit Trail',
      },
    },
    reports: {
      kicker: 'Future Module • Extensible Architecture',
      title: 'Forensic & Academic Report Generator',
      subtitle:
        'Reserved workspace for cryptographically signed incident exports, SHAP evidence bundles, and reproducible LaTeX appendices.',
      statusBadge: 'Roadmap v2.0 • Specification Phase',
      plannedTitle: 'Planned export pipelines',
      formats: [
        {
          ext: 'PDF / A-2b',
          name: 'Executive SOC Incident Dossier',
          desc: 'MITRE ATT&CK timeline, XAI SHAP charts, and SHA-256 verification of executed playbooks.',
          eta: 'Milestone Q2',
        },
        {
          ext: 'LaTeX (.tex)',
          name: 'Reproducible Academic Appendix',
          desc: 'Direct export of telemetry tables and TikZ figures for Master thesis integration.',
          eta: 'Milestone Q2',
        },
        {
          ext: 'STIX 2.1 / JSON',
          name: 'Threat Intelligence Feed',
          desc: 'Standardized IoC bundles formatted for MISP and OpenCTI ingestion.',
          eta: 'Milestone Q3',
        },
      ],
      previewTitle: 'Audit Manifest Preview (Simulated)',
      previewMeta: [
        'Issuer: AEGIS AI-SOC Engine v1.0 — University of Tissemsilt',
        'Author: Saoula Youcef Abderrazak (Master 1 AI)',
        'Integrity: Local SHA-256 verification with zero external telemetry leak',
      ],
      backDashboard: 'Go to AI-SOC Console',
      backDeck: 'Back to Presentation',
    },
  },
  ar: {
    meta: {
      brand: 'AEGIS AI-SOC',
      brandTag: 'ماستر 1 ذكاء اصطناعي • تيسمسيلت',
      university: 'جامعة تيسمسيلت',
      faculty: 'كلية العلوم والتكنولوجيا',
      degree: 'ماستر 1 ذكاء اصطناعي',
      course: 'المقياس: التكنولوجيات الناشئة',
      author: 'صولة يوسف عبد الرزاق',
      authorNative: 'Saoula Youcef Abderrazak',
      presentationTitle: 'أنظمة الأمن السيبراني المعززة بالذكاء الاصطناعي',
      presentationSubtitle:
        'من الكشف السلوكي غير الخاضع للإشراف (Autoencoders و XAI) إلى الاستجابة المؤتمتة SOAR مع الرقابة البشرية.',
      academicYear: 'السنة الجامعية 2025 / 2026',
    },
    nav: {
      presentation: 'العرض التقديمي',
      dashboard: 'منصة AI-SOC',
      reports: 'التقارير',
      themeLight: 'الوضع الفاتح',
      themeDark: 'الوضع الداكن',
      fullscreenEnter: 'ملء الشاشة',
      fullscreenExit: 'إنهاء ملء الشاشة',
      prevSlide: 'الشريحة السابقة',
      nextSlide: 'الشريحة التالية',
      slideLabel: 'الشريحة',
      keyboardHint: 'استخدم الأسهم ← → أو مسافة للتنقل',
    },
    slidesMeta: [
      { id: 1, shortTitle: 'العنوان والسياق' },
      { id: 2, shortTitle: 'مشهد التهديدات' },
      { id: 3, shortTitle: 'الكشف بالذكاء الاصطناعي' },
      { id: 4, shortTitle: 'أتمتة الاستجابة SOAR' },
      { id: 5, shortTitle: 'محاكاة AI-SOC الحية' },
      { id: 6, shortTitle: 'التحديات والأخلاقيات' },
      { id: 7, shortTitle: 'الخاتمة والآفاق' },
    ],
    slide1: {
      kicker: 'عرض أكاديمي • ماستر 1 ذكاء اصطناعي',
      title: 'أنظمة الأمن السيبراني المعززة بالذكاء الاصطناعي',
      subtitle:
        'تصميم مركز عمليات أمني (SOC) من الجيل الجديد يدمج التعلم العميق غير الخاضع للإشراف، والذكاء الاصطناعي القابل للتفسير (SHAP)، والاحتواء الذكي SOAR.',
      authorLabel: 'إعداد الطالب',
      courseLabel: 'المقياس الدراسي',
      institutionLabel: 'المؤسسة الجامعية',
      startDeckBtn: 'استعراض البحث',
      openSocBtn: 'تشغيل محاكي SOC',
      pillars: [
        {
          title: 'كشف هجمات اليوم الصفر',
          metric: 'MSE > τ',
          desc: 'شبكات الترميز التلقائي (Autoencoders) وغابات العزل لنمذجة السلوك الطبيعي دون تواقيع مسبقة.',
        },
        {
          title: 'الذكاء القابل للتفسير (XAI)',
          metric: 'SHAP φᵢ',
          desc: 'تفكيك أوزان الخصائص بشفافية لإزالة غموض الصندوق الأسود أمام محلل الأمن السيبراني.',
        },
        {
          title: 'استجابة هجينة (HITL)',
          metric: '< 200 ms',
          desc: 'بروتوكولات احتواء متدرجة المخاطر: عزل تلقائي فوري مع بوابة موافقة بشرية للأصول الحساسة.',
        },
      ],
    },
    slide2: {
      kicker: 'تحليل مقارن • قصور الأنظمة التقليدية',
      title: 'تطور التهديدات السيبرانية وإرهاق التنبيهات',
      subtitle:
        'تعجز أنظمة SIEM و IDS المعتمدة على القواعد الثابتة أمام البرمجيات الخبيثة متعددة الأشكال وهجمات Living-off-the-Land وتدفق السجلات الهائل.',
      modeLegacy: 'SOC تقليدي (قواعد وتواقيع)',
      modeAi: 'SOC معزز بالذكاء الاصطناعي (AEGIS)',
      metrics: [
        {
          label: 'معدل الإنذارات الكاذبة',
          legacyValue: '68% – 74%',
          aiValue: '4.2%',
          delta: 'خفض الضوضاء بنسبة 93%',
        },
        {
          label: 'متوسط زمن الكشف (MTTD)',
          legacyValue: '19.4 ساعة',
          aiValue: '1.8 ثانية',
          delta: 'ربط لحظي للسجلات',
        },
        {
          label: 'متوسط زمن الاستجابة (MTTR)',
          legacyValue: '4.5 ساعة',
          aiValue: '180 مللي ثانية',
          delta: 'تنفيذ آلي عبر SOAR',
        },
        {
          label: 'تغطية هجمات Zero-Day',
          legacyValue: '~12%',
          aiValue: '94.6%',
          delta: 'تحليل سلوكي UEBA',
        },
      ],
      vectorsTitle: 'أبرز نواقل الهجوم المدروسة',
      vectors: [
        {
          code: 'T1110',
          name: 'كسر كلمات مرور SSH بالقوة الغاشمة',
          legacyGap: 'تتجاوز الهجمات البطيئة الموزعة حدود العتبات الزمنية الثابتة بسهولة.',
          aiAdvantage: 'رصد عبر الإنتروبيا الزمنية بين المحاولات ورسم بياني لمصادر العناوين.',
        },
        {
          code: 'T1496',
          name: 'التعدين الخفي للعملات (xmrig / eBPF)',
          legacyGap: 'إعادة تسمية الملف التنفيذي (مثل kworker) يتخطى قوائم بصمات SHA-256.',
          aiAdvantage: 'شبكة Autoencoder تراقب تسلسل نداءات النظام وانحراف المعالج واتصالات Stratum.',
        },
        {
          code: 'T1059',
          name: 'استغلال أدوات النظام (LotL)',
          legacyGap: 'استخدام أدوات شرعية مثل curl و bash لا يولد إنذارات منفردة عالية الخطورة.',
          aiAdvantage: 'نماذج تسلسلية تتبع شجرة العمليات الأب-الابن وسياق التنفيذ.',
        },
      ],
    },
    slide3: {
      kicker: 'معمارية الكشف • خط معالجة التعلم العميق',
      title: 'الكشف السلوكي والذكاء الاصطناعي القابل للتفسير',
      subtitle:
        'انقر على كل مرحلة في خط المعالجة لاستعراض الصياغة الرياضية وزمن الاستدلال ودور التفسير في بناء ثقة المحلل الأمني.',
      pipelineTitle: 'خط الاستدلال اللحظي (سجلات لينكس ← القرار الأمني)',
      stages: [
        {
          step: '01',
          name: 'الاستيعاب والترميز الهيكلي',
          model: 'محلل Syslog / Auditd + Drain3',
          formula: 'eₜ = Embed(template(logₜ), Δt)',
          detail:
            'تحويل سجلات /var/log/auth.log إلى متجهات رقمية (وتيرة الفشل لكل IP، إنتروبيا المستخدم، نافذة زمنية 30 ثانية).',
          latency: '1.2 ms',
        },
        {
          step: '02',
          name: 'تقييم الشذوذ غير الخاضع للإشراف',
          model: 'Deep Autoencoder + Isolation Forest',
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          detail:
            'يُدرّب النموذج على السلوك الطبيعي فقط؛ وأي انحراف هيكلي (مثل تشغيل xmrig بعد الدخول) يرفع خطأ إعادة البناء.',
          latency: '6.8 ms',
        },
        {
          step: '03',
          name: 'الربط التسلسلي UEBA',
          model: 'Bi-LSTM / Mini-Transformer',
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          detail:
            'يربط الإشارات الضعيفة المتفرقة (فشل SSH ← دخول root ← تحميل عبر curl ← اتصال Stratum) ضمن سلسلة هجوم MITRE.',
          latency: '9.4 ms',
        },
        {
          step: '04',
          name: 'طبقة التفسير (XAI)',
          model: 'TreeSHAP / KernelSHAP',
          formula: 'f(x) = φ₀ + Σ φᵢ (attribution)',
          detail:
            'تفكيك درجة الشذوذ إلى مساهمات واضحة للمحلل (مثل +0.42 لمنفذ Stratum 3333 و +0.31 لمعامل CPU Nice).',
          latency: '11.0 ms',
        },
      ],
      xaiNoteTitle: 'لماذا يُعد XAI شرطاً إلزامياً في الأمن السيبراني؟',
      xaiNoteBody:
        'الاعتماد على نموذج صندوق أسود لعزل خادم إنتاج دون تبرير تقني يُفقد المحللين الثقة؛ لذا يحوّل SHAP التنبيه إلى دليل جنائي موثق.',
    },
    slide4: {
      kicker: 'الاستجابة الذكية • SOAR والرقابة البشرية',
      title: 'حلقة SOAR وحوكمة التدخل البشري (HITL)',
      subtitle:
        'الأتمتة المطلقة قد تسبب تعطيل الخدمة ذاتياً (Self-DoS). يوازن نظام AEGIS بين مستوى ثقة النموذج ونطاق التأثير التشغيلي.',
      loopTitle: 'حلقة OODA السيبرانية المعززة',
      loopSteps: [
        {
          phase: '01 · الرصد',
          title: 'تغذية مستمرة',
          detail: 'تدفق سجلات auth.log ونداءات eBPF ومقاييس الشبكة لحظياً.',
        },
        {
          phase: '02 · التفسير',
          title: 'تشخيص XAI',
          detail: 'حساب خطأ إعادة البناء مرفقاً بأعلى مؤشرات SHAP المسببة للخطر.',
        },
        {
          phase: '03 · التحكيم',
          title: 'مصفوفة المخاطر',
          detail: 'توجيه الإجراء للتنفيذ الآلي أو لموافقة المحلل حسب حساسية الهدف.',
        },
        {
          phase: '04 · الاحتواء',
          title: 'التنفيذ والتدقيق',
          detail: 'تطبيق حظر iptables أو إنهاء العملية مع سجل تدقيق غير قابل للتغيير.',
        },
      ],
      policyTitle: 'سياسة التحكيم: تلقائي مقابل موافقة بشرية',
      tiers: [
        {
          tier: 'المستوى 1 · تأثير محدود',
          confidence: 'ثقة النموذج ≥ 0.92',
          blastRadius: 'عنوان IP خارجي غير حرج',
          mode: 'تلقائي (< 200 ms)',
          example: 'حظر IP المهاجم عبر iptables DROP عند هجوم SSH',
        },
        {
          tier: 'المستوى 2 · تأثير متوسط',
          confidence: 'ثقة 0.75 – 0.91',
          blastRadius: 'عملية معزولة في فضاء المستخدم',
          mode: 'تلقائي + إشعار فوري',
          example: 'إيقاف العملية المشبوهة /tmp/.cache/xmrig',
        },
        {
          tier: 'المستوى 3 · حرج (HITL)',
          confidence: 'تأثير تشغيلي عالٍ',
          blastRadius: 'حساب امتيازات / خادم إنتاج رئيسي',
          mode: 'يتطلب موافقة المحلل البشري',
          example: 'إلغاء جلسة root وعزل الخادم prod-ai-01',
        },
      ],
    },
    slide5: {
      kicker: 'عرض تفاعلي حي • التتبع والاحتواء',
      title: 'منصة عمليات الأمن السيبراني AEGIS AI-SOC',
      subtitle:
        'محاكاة واقعية لاختراق خادم أوبونتو (هجوم SSH Brute-Force ثم زرع أداة التعدين xmrig). راقب السجلات وتحليل SHAP ونفذ الاستجابة.',
      expandBtn: 'فتح المنصة المستقلة (/dashboard)',
    },
    slide6: {
      kicker: 'التقييم النقدي • المخاطر والحدود والأخلاقيات',
      title: 'الهجمات العدائية، انحراف البيانات والأخلاقيات',
      subtitle:
        'تصبح أنظمة الذكاء الاصطناعي الدفاعية نفسها هدفاً للمهاجمين، مما يفرض التحصين ضد التهرب العدائي وانجراف التوزيع وحماية الخصوصية.',
      challenges: [
        {
          id: 'ADV-01',
          category: 'أمن الذكاء الاصطناعي',
          title: 'الهجمات العدائية وتسميم البيانات',
          riskLevel: 'حرج',
          problem:
            'يحاول المهاجمون التلاعب بتوقيت الحزم أو تسميم بيانات التدريب لتغيير عتبة الكشف وإخفاء نشاط التعدين.',
          mitigation:
            'التدريب العدائي (PGD)، استخدام نماذج مجمعة، والتحقق من سلامة سجلات التدريب.',
        },
        {
          id: 'DRF-02',
          category: 'موثوقية النماذج',
          title: 'انجراف المفهوم (Concept Drift)',
          riskLevel: 'عالٍ',
          problem:
            'تؤدي تحديثات النظام الدورية إلى تغيير السلوك الطبيعي، مما يرفع الإنذارات الكاذبة حول العتبة τ.',
          mitigation:
            'مراقبة مؤشر استقرار السكان (PSI) وإعادة التدريب التدريجي المضبوط.',
        },
        {
          id: 'OPS-03',
          category: 'السلامة التشغيلية',
          title: 'مخاطر الاحتواء الخاطئ (Self-DoS)',
          riskLevel: 'حرج',
          problem:
            'قد يؤدي خطأ في التصنيف إلى حظر مدير نظام شرعي أو إيقاف خدمة حيوية في الإنتاج.',
          mitigation:
            'بوابات HITL الإلزامية للحسابات الحساسة، قوائم السماح، وإمكانية التراجع الفوري.',
        },
        {
          id: 'ETH-04',
          category: 'القانون والخصوصية',
          title: 'حماية المعطيات (القانون 18-07 / GDPR)',
          riskLevel: 'متوسط',
          problem:
            'يكشف التحليل المعمق للسجلات عن هويات المستخدمين وسلوكهم التشغيلي.',
          mitigation:
            'تعمية المعرفات عند المصدر، تقليص مدة الاحتفاظ، والاستدلال المحلي دون تسريب سحابي.',
        },
      ],
    },
    slide7: {
      kicker: 'الخلاصة والآفاق • ماستر 1 ذكاء اصطناعي',
      title: 'النتائج وخارطة طريق البحث المستقبلي',
      subtitle:
        'لا يستبدل الذكاء الاصطناعي محلل الأمن السيبراني، بل يضاعف قدرته التحليلية عبر تحويل ضجيج السجلات إلى قرارات احتواء قابلة للتفسير.',
      takeaways: [
        {
          title: 'التكامل بين الإنسان والآلة',
          body: 'يكتشف التعلم غير الخاضع للإشراف التهديدات غير المعروفة بينما يحتفظ المحلل بالقرار الاستراتيجي.',
        },
        {
          title: 'الشفافية بالتصميم',
          body: 'تدمج أوزان SHAP التفسير التقني مباشرة مع كل إنذار لتسريع التحقق وتقليص الإرهاق.',
        },
        {
          title: 'بنية معيارية خفيفة',
          body: 'قابلة للتشغيل الفعلي على خوادم لينكس عبر سجلات auth.log القياسية ومجسات eBPF.',
        },
      ],
      roadmapTitle: 'آفاق البحث (ماستر 2 والتطبيق الميداني)',
      roadmap: [
        {
          horizon: 'المرحلة T+1',
          item: 'التعلم الفيدرالي بين الجامعات',
          impact: 'مشاركة أوزان الكشف دون تبادل السجلات الحساسة الخام.',
        },
        {
          horizon: 'المرحلة T+2',
          item: 'مجسات النواة eBPF والربط البياني',
          impact: 'تتبع نداءات النظام باستهلاك معالج أقل من 1.5%.',
        },
        {
          horizon: 'المرحلة T+3',
          item: 'مساعد RAG للتقارير الجنائية',
          impact: 'توليد تقارير حوادث موقعة رقمياً بصيغ PDF و LaTeX.',
        },
      ],
      ctaDashboard: 'استكشاف منصة AI-SOC',
      ctaReports: 'وحدة التقارير الأكاديمية',
      defenseBadge: 'جاهز لمناقشة وأسئلة اللجنة العلمية',
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • منصة الاستجابة الذكية المستقلة',
      headerSubtitle: 'العقدة المراقبة: prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS • Kernel 6.8)',
      backToDeck: 'العودة إلى العرض',
      exportSnapshot: 'تصدير الحالة (JSON)',
      exportedToast: 'تم تصدير اللقطة الجنائية بنجاح (JSON)',
      scenarioTitle: 'السيناريو النشط: هجوم SSH Brute-Force ثم زرع برنامج التعدين (xmrig)',
      controls: {
        play: 'تشغيل',
        pause: 'إيقاف مؤقت',
        step: 'خطوة واحدة',
        reset: 'إعادة ضبط',
        speed: 'السرعة',
        injectAttack: 'حقن ذروة هجوم',
      },
      kpis: {
        anomalyScore: 'درجة شذوذ Autoencoder',
        anomalySub: 'العتبة الحرجة τ = 0.720',
        eventsAnalyzed: 'الأحداث المحللة',
        activeThreats: 'التهديدات النشطة',
        mttr: 'زمن الكشف ← الاحتواء',
        modelThreshold: 'عتبة القرار τ',
      },
      terminal: {
        title: 'تدفق السجلات اللحظي',
        source: '/var/log/auth.log + auditd',
        liveBadge: 'بث مباشر',
        pausedBadge: 'متوقف مؤقتاً',
        waiting: 'في انتظار تدفق السجلات… اضغط تشغيل أو خطوة للبدء.',
        linesUnit: 'سطر',
      },
      xai: {
        title: 'محرك الاستدلال والذكاء القابل للتفسير (XAI)',
        subtitle: 'خطأ إعادة البناء Autoencoder + أوزان SHAP المحلية',
        autoencoderLabel: 'خطأ إعادة البناء (MSE المعياري)',
        thresholdLabel: 'العتبة τ',
        classificationLabel: 'التصنيف السلوكي',
        mitreLabel: 'تصنيف MITRE ATT&CK',
        shapTitle: 'أوزان مساهمة الخصائص (SHAP)',
        reasoningTitle: 'التحليل التفسيري للمحلل الأمني',
        normalState: 'سلوك تشغيلي طبيعي',
        suspiciousState: 'شذوذ مرصود (هجوم SSH)',
        criticalState: 'اختراق حرج (تعدين خفي)',
        containedState: 'تم تحييد التهديد وعزله',
      },
      soar: {
        title: 'أتمتة SOAR وبوابة الرقابة البشرية (HITL)',
        modeAuto: 'الوضع التلقائي',
        modeHitl: 'رقابة بشرية (HITL)',
        statusIdle: 'مراقبة سلبية — لا يلزم أي إجراء احتواء حالياً.',
        statusPending: 'إجراء حرج جاهز: بانتظار مصادقة المحلل البشري للاحتواء.',
        statusExecuting: 'جارٍ تنفيذ بروتوكول الاحتواء على الخادم…',
        statusContained: 'تم تأمين الخادم: حظر IP عبر iptables وإنهاء عملية xmrig.',
        approveBtn: 'اعتماد الاحتواء',
        dismissBtn: 'تجاهل / إنذار كاذب',
        executeManualBtn: 'تنفيذ الاحتواء يدوياً',
        playbookLabel: 'بروتوكول الاستجابة المقترح',
        targetLabel: 'الأهداف المرصودة',
        auditLogTitle: 'سجل تدقيق SOAR',
      },
    },
    reports: {
      kicker: 'وحدة مستقبلية • معمارية قابلة للتوسع',
      title: 'مولد التقارير الجنائية والأكاديمية',
      subtitle:
        'مساحة مخصصة لتصدير تقارير الحوادث الموقعة رقمياً، وأدلة SHAP، وملاحق LaTeX للبحث الأكاديمي والتدقيق الأمني.',
      statusBadge: 'خارطة الطريق v2.0 • قيد التوصيف',
      plannedTitle: 'صيغ التصدير المخطط لها',
      formats: [
        {
          ext: 'PDF / A-2b',
          name: 'ملف الحادث الأمني التنفيذي',
          desc: 'تسلسل MITRE ATT&CK الزمني، رسوم SHAP، والتحقق ببصمة SHA-256.',
          eta: 'المرحلة Q2',
        },
        {
          ext: 'LaTeX (.tex)',
          name: 'ملحق أكاديمي قابل لإعادة الإنتاج',
          desc: 'تصدير مباشر لجداول القياس والرسوم البيانية لمذكرات الماستر.',
          eta: 'المرحلة Q2',
        },
        {
          ext: 'STIX 2.1 / JSON',
          name: 'مؤشرات التهديد القابلة للمشاركة',
          desc: 'تنسيق معياري لمؤشرات الاختراق متوافق مع منصات MISP و OpenCTI.',
          eta: 'المرحلة Q3',
        },
      ],
      previewTitle: 'معاينة بيان التدقيق (محاكاة)',
      previewMeta: [
        'المُصدر: محرك AEGIS AI-SOC v1.0 — جامعة تيسمسيلت',
        'المؤلف: صولة يوسف عبد الرزاق (ماستر 1 ذكاء اصطناعي)',
        'السلامة: تحقق محلي SHA-256 دون إرسال أي بيانات خارجية',
      ],
      backDashboard: 'الانتقال إلى منصة AI-SOC',
      backDeck: 'العودة إلى العرض التقديمي',
    },
  },
};
