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
    universityShort: string;
    faculty: string;
    degree: string;
    course: string;
    professorLabel: string;
    professorName: string;
    teamMembers: string[];
    presentationTitle: string;
    presentationSubtitle: string;
    academicYear: string;
  };
  nav: {
    primaryNavLabel: string;
    languageLabel: string;
    slideSelectorLabel: string;
    presentation: string;
    dashboard: string;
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
    teamLabel: string;
    startDeckBtn: string;
    openSocBtn: string;
    archStackTitle: string;
    archStackSubtitle: string;
    archLayers: Array<{
      layer: string;
      title: string;
      signalTag: string;
      metricValue: string;
    }>;
  };
  slide2: {
    kicker: string;
    title: string;
    subtitle: string;
    objectivesTitle: string;
    objectives: Array<{
      step: string;
      badge: string;
      title: string;
      tags: string[];
    }>;
    roadmapTitle: string;
    stages: Array<{
      stage: string;
      title: string;
      tag: string;
      metric: string;
    }>;
    bridgePill: string;
  };
  slide3: {
    kicker: string;
    title: string;
    subtitle: string;
    tableHeaders: {
      vector: string;
      legacy: string;
      ai: string;
    };
    rows: Array<{
      id: string;
      vector: string;
      legacyMetric: string;
      legacyNote: string;
      aiMetric: string;
      aiNote: string;
    }>;
  };
  slide4: {
    kicker: string;
    title: string;
    subtitle: string;
    pipelineTitle: string;
    budgetLabel: string;
    budgetSla: string;
    waterfallTitle: string;
    stages: Array<{
      step: string;
      name: string;
      subNodes: string[];
      formula: string;
      inputTag: string;
      outputTag: string;
      latency: string;
      sharePct: number;
    }>;
    shapVisualTitle: string;
    shapVisualSubtitle: string;
    shapExampleDrivers: Array<{
      feature: string;
      weight: number;
      tag: string;
    }>;
    bridgePill: string;
  };
  slide5: {
    kicker: string;
    title: string;
    subtitle: string;
    concepts: {
      soar: {
        acronym: string;
        badge: string;
        letters: Array<{ letter: string; word: string }>;
        whyWhen: string;
      };
      hitl: {
        acronym: string;
        badge: string;
        letters: Array<{ letter: string; word: string }>;
        whyWhen: string;
      };
    };
    flowTitle: string;
    inputNode: {
      label: string;
      tag: string;
    };
    decisionGate: {
      title: string;
      criteria: string;
    };
    pathA: {
      badge: string;
      condition: string;
      latency: string;
      title: string;
      examples: [string, string];
    };
    pathB: {
      badge: string;
      condition: string;
      title: string;
      examples: [string, string];
      outcomes: [string, string];
      bridgeCta: string;
    };
  };
  slide6: {
    kicker: string;
    title: string;
    subtitle: string;
    soarBadge: string;
    hitlBadge: string;
    expandBtn: string;
  };
  slide7: {
    kicker: string;
    title: string;
    subtitle: string;
    pillar1: {
      tag: string;
      title: string;
      offensiveLabel: string;
      offensiveItems: string[];
      defensiveLabel: string;
      defensiveItems: string[];
      integrityTags: [string, string];
      promptNote: string;
    };
    pillar2: {
      tag: string;
      title: string;
      subtitle: string;
      rawLabel: string;
      filterLabel: string;
      cleanLabel: string;
      droppedItems: string[];
      keptItems: string[];
    };
    pillar3: {
      tag: string;
      title: string;
      triad: Array<{
        step: string;
        label: string;
        sub: string;
      }>;
      principle: string;
    };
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
      replay: string;
      step: string;
      reset: string;
      speed: string;
      injectAttack: string;
      scenariosLabel: string;
      scenarios: {
        ssh_polymorphic: string;
        dns_c2: string;
        priv_esc: string;
      };
    };
    kpis: {
      anomalyScore: string;
      anomalySub: string;
      eventsAnalyzed: string;
      eventsSub: string;
      eventsScanningSub: string;
      eventsCompletedSub: string;
      runSweepBtn: string;
      activeThreats: string;
      activeThreatsSubCont: string;
      activeThreatsSubWatch: string;
      mttr: string;
      mttrSubCont: string;
      mttrSubWatch: string;
      modelThreshold: string;
    };
    terminal: {
      title: string;
      source: string;
      liveBadge: string;
      pausedBadge: string;
      completedBadge: string;
      completedNotice: string;
      waiting: string;
      linesUnit: string;
    };
    xai: {
      title: string;
      subtitle: string;
      autoencoderLabel: string;
      thresholdLabel: string;
      sparklineLabel: string;
      classificationLabel: string;
      mitreLabel: string;
      shapTitle: string;
      reasoningTitle: string;
      normalState: string;
      suspiciousState: string;
      criticalState: string;
      containedState: string;
      severityBadgePrefix: string;
      followLiveLabel: string;
      fallbackDiagnostic: string;
    };
    soar: {
      title: string;
      governanceAriaLabel: string;
      modeAuto: string;
      modeHitl: string;
      statusIdle: string;
      statusPending: string;
      statusExecuting: string;
      statusContained: string;
      queueTitle: string;
      queueEmpty: string;
      pendingBadge: string;
      hitlGateTag: string;
      soarAutoTag: string;
      approveBtn: string;
      dismissBtn: string;
      executeManualBtn: string;
      playbookLabel: string;
      targetLabel: string;
      auditLogTitle: string;
      dismissAuditMsg: string;
      approvedOutcome: string;
      dismissedOutcome: string;
    };
    matrix: {
      title: string;
      subtitle: string;
      probeCounterUnit: string;
      testedCounterUnit: string;
      testedBadge: string;
      queuedBadge: string;
      scanningBadge: string;
      runTestTooltip: string;
      searchPlaceholder: string;
      resetFilters: string;
      filters: {
        all: string;
        activeThreat: string;
        contained: string;
        watch: string;
        nominal: string;
      };
      domains: {
        all: string;
        nlp_logs: string;
        entropy_auth: string;
        dl_malware: string;
        lstm_chains: string;
        soar_governance: string;
      };
      columns: {
        id: string;
        domain: string;
        probe: string;
        target: string;
        severity: string;
        score: string;
        status: string;
        latency: string;
      };
      severities: {
        critical: string;
        high: string;
        medium: string;
        low: string;
      };
      statuses: {
        activeThreat: string;
        contained: string;
        watch: string;
        nominal: string;
      };
      emptyState: string;
    };
  };
}

export const translations: Record<Language, TranslationContent> = {
  fr: {
    meta: {
      brand: 'AEGIS AI-SOC',
      brandTag: 'M1 IA · Tissemsilt',
      university: 'Université Ahmed Ben Yahia El-Wancharissi — Tissemsilt',
      universityShort: 'Université de Tissemsilt',
      faculty: 'Faculté des Sciences et de la Technologie',
      degree: 'Master 1 Intelligence Artificielle',
      course: 'Technologies émergentes · Sujet 2',
      professorLabel: 'Encadré par',
      professorName: 'Mr. SAFA Benaïssa',
      teamMembers: ['Saoula Youcef Abderrazak', 'Hallali IzzeDdine', 'Boughna Samir'],
      presentationTitle: 'Systèmes de cybersécurité améliorés par l’IA',
      presentationSubtitle:
        'Détection comportementale temps réel, XAI (SHAP) et réponse SOAR + HITL.',
      academicYear: 'Année Universitaire 2025 / 2026',
    },
    nav: {
      primaryNavLabel: 'Navigation principale',
      languageLabel: 'Sélecteur de langue',
      slideSelectorLabel: 'Sélecteur de diapositives',
      presentation: 'Présentation',
      dashboard: 'Console AI-SOC',
      themeLight: 'Mode Clair',
      themeDark: 'Mode Sombre',
      fullscreenEnter: 'Plein écran (F)',
      fullscreenExit: 'Quitter le plein écran (F)',
      prevSlide: 'Diapositive précédente',
      nextSlide: 'Diapositive suivante',
      slideLabel: 'Diapo',
      keyboardHint: 'Flèches ← →, Espace ou F (plein écran)',
    },
    slidesMeta: [
      { id: 1, shortTitle: 'Titre & Équipe' },
      { id: 2, shortTitle: 'Objectifs & Trajectoire' },
      { id: 3, shortTitle: 'Arbre Menaces & Comparatif' },
      { id: 4, shortTitle: 'Pipeline Unifié IA / XAI' },
      { id: 5, shortTitle: 'Routeur SOAR vs HITL' },
      { id: 6, shortTitle: 'Labo Live (35 Sondes)' },
      { id: 7, shortTitle: 'Défis & Garde-Fous' },
    ],
    slide1: {
      kicker: 'Master 1 IA • Technologies émergentes — Sujet 2',
      title: 'Systèmes de cybersécurité améliorés par l’IA',
      subtitle: 'Détection temps réel · Explicabilité XAI (SHAP) · Réponse SOAR & HITL',
      teamLabel: 'Équipe de recherche',
      startDeckBtn: 'Explorer la présentation',
      openSocBtn: 'Ouvrir le Labo SOC',
      archStackTitle: 'Architecture en 3 niveaux',
      archStackSubtitle: 'Flux temps réel · Ubuntu 24.04 LTS',
      archLayers: [
        {
          layer: '01',
          title: 'Journaux & Télémétrie',
          signalTag: 'auth.log · NLP · Entropie',
          metricValue: '1,2 ms',
        },
        {
          layer: '02',
          title: 'IA + XAI (SHAP)',
          signalTag: 'Autoencoder · LSTM · SHAP',
          metricValue: 'τ = 0,720',
        },
        {
          layer: '03',
          title: 'Réponse SOAR + HITL',
          signalTag: 'Playbooks · Porte Humaine',
          metricValue: '< 200 ms',
        },
      ],
    },
    slide2: {
      kicker: 'Objectifs du Rapport & Feuille de Route',
      title: 'Progression Stratégique en 3 Objectifs',
      subtitle: 'De la limite des règles statiques à la défense autonome gouvernée.',
      objectivesTitle: 'Enchaînement des 3 objectifs (Sujet 2)',
      objectives: [
        {
          step: '01',
          badge: 'Angle Mort Statique',
          title: 'Limites des Signatures',
          tags: ['Zero-Day', 'Malware Polymorphe'],
        },
        {
          step: '02',
          badge: 'Détection Temps Réel',
          title: 'Pipeline IA Unifié',
          tags: ['DL · Autoencoder', 'NLP + LSTM + XAI'],
        },
        {
          step: '03',
          badge: 'Réponse Encadrée',
          title: 'SOAR + Gouvernance HITL',
          tags: ['Confinement Rapide', 'Validation Humaine'],
        },
      ],
      roadmapTitle: 'Trajectoire d’évolution',
      stages: [
        {
          stage: 'Phase 01',
          title: 'SOC Augmenté',
          tag: 'Filtrage IA',
          metric: '4,5 h → 180 ms',
        },
        {
          stage: 'Phase 02',
          title: 'Contrer l’IA par l’IA',
          tag: 'Symétrie Offensive',
          metric: 'Vitesse Machine',
        },
        {
          stage: 'Phase 03',
          title: 'SOC Agentique & PQC',
          tag: 'Résilience Future',
          metric: 'Fédéré + PQC',
        },
      ],
      bridgePill: 'Transition → Preuve Quantitative Axe 1 (Slide 3)',
    },
    slide3: {
      kicker: 'Axe 1 • Évolution des menaces & limites des défenses traditionnelles',
      title: 'Preuve Quantitative : Défenses Classiques vs SOC IA',
      subtitle: 'Pourquoi les règles statiques échouent face aux charges modernes sans signature.',
      tableHeaders: {
        vector: 'Indicateur / Vecteur d’attaque',
        legacy: 'Défenses Traditionnelles (Signatures)',
        ai: 'SOC Amélioré par l’IA (AEGIS)',
      },
      rows: [
        {
          id: '01',
          vector: 'Exploits Zero-Day',
          legacyMetric: '0 %',
          legacyNote: 'Aucune signature initiale connue',
          aiMetric: '94,6 %',
          aiNote: 'Détection d’anomalies par Deep Learning',
        },
        {
          id: '02',
          vector: 'Malwares Polymorphes',
          legacyMetric: '0 – 12 %',
          legacyNote: 'Évasion de signature à chaque mutation',
          aiMetric: 'MSE > τ',
          aiNote: 'Analyse comportementale à l’exécution',
        },
        {
          id: '03',
          vector: 'Force Brute / Entropie Temporelle',
          legacyMetric: 'Contournée',
          legacyNote: 'Invisible sous seuils de débit fixes',
          aiMetric: '< 1 s',
          aiNote: 'Déviation d’entropie temporelle H(Δt)',
        },
        {
          id: '04',
          vector: 'Délai Détection & Confinement (MTTD / MTTR)',
          legacyMetric: 'Heures (19,4 h / 4,5 h)',
          legacyNote: 'Corrélation manuelle de journaux dispersés',
          aiMetric: 'Secondes (1,8 s / 180 ms)',
          aiNote: 'Triage IA unifié + confinement SOAR',
        },
        {
          id: '05',
          vector: 'Bruit de Faux Positifs',
          legacyMetric: '~70 – 85 %',
          legacyNote: 'Saturation par alertes statiques sans contexte',
          aiMetric: '~4,2 % (-93 %)',
          aiNote: 'Filtrage contextuel & attribution XAI / SHAP',
        },
      ],
    },
    slide4: {
      kicker: 'Axe 2 • Architecture de Détection Unifiée',
      title: 'Pipeline Unifié : Journaux, Deep Learning & XAI',
      subtitle: 'Quatre étapes couplées de la télémétrie brute à l’attribution SHAP.',
      pipelineTitle: 'Flux unifié bout en bout',
      budgetLabel: 'Budget de latence total',
      budgetSla: '28,4 ms < 50 ms SLA',
      waterfallTitle: 'Répartition Latence par Étape (28,4 ms)',
      stages: [
        {
          step: '01',
          name: 'Journaux & Télémétrie',
          subNodes: ['Parsing NLP', 'Entropie Temporelle'],
          formula: 'H(Δt) = -Σ p(Δtᵢ)·log₂ p(Δtᵢ)',
          inputTag: 'auth.log · auditd',
          outputTag: 'Vecteurs encodés',
          latency: '1,2 ms',
          sharePct: 14,
        },
        {
          step: '02',
          name: 'Deep Learning (Autoencoder)',
          subNodes: ['Anomalies Zero-Day', 'Malware Comportemental'],
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          inputTag: 'Vecteurs encodés',
          outputTag: 'Score MSE',
          latency: '6,8 ms',
          sharePct: 24,
        },
        {
          step: '03',
          name: 'Modèle Séquentiel (LSTM)',
          subNodes: ['Corrélation Temporelle', 'Chaîne d’Attaque'],
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          inputTag: 'Événements ordonnés',
          outputTag: 'Séquence MITRE',
          latency: '9,4 ms',
          sharePct: 33,
        },
        {
          step: '04',
          name: 'Explicabilité (XAI / SHAP)',
          subNodes: ['Barres d’Attribution', 'Preuve Analyste'],
          formula: 'f(x) = φ₀ + Σ φᵢ',
          inputTag: 'Score & Séquence',
          outputTag: 'Poids φᵢ lisibles',
          latency: '11,0 ms',
          sharePct: 29,
        },
      ],
      shapVisualTitle: 'Attribution XAI / SHAP',
      shapVisualSubtitle: 'Signaux explicatifs dominants',
      shapExampleDrivers: [
        { feature: 'polymorphic_elf_entropy', weight: 0.43, tag: '7,84 bits/B' },
        { feature: 'exec_from_tmp_hidden', weight: 0.31, tag: '/tmp/.sysd/' },
        { feature: 'c2_tls_beacon', weight: 0.22, tag: ':8443 C2' },
      ],
      bridgePill: 'Flux → Routeur Décisionnel SOAR / HITL (Slide 5)',
    },
    slide5: {
      kicker: 'Axe 3 • Orchestration (SOAR) & Supervision Humaine (HITL)',
      title: 'Déconstruction SOAR vs HITL & Flux Décisionnel',
      subtitle: 'Quand automatiser sans délai et quand exiger l’arbitrage de l’analyste.',
      concepts: {
        soar: {
          acronym: 'SOAR',
          badge: 'Réponse Automatisée',
          letters: [
            { letter: 'S', word: 'Security' },
            { letter: 'O', word: 'Orchestration' },
            { letter: 'A', word: 'Automation' },
            { letter: 'R', word: 'Response' },
          ],
          whyWhen: 'Supprime la latence de réaction sur les menaces confirmées et répétitives à faible rayon d’impact.',
        },
        hitl: {
          acronym: 'HITL',
          badge: 'Gouvernance Humaine',
          letters: [
            { letter: 'H', word: 'Human' },
            { letter: 'i', word: 'in' },
            { letter: 't', word: 'the' },
            { letter: 'L', word: 'Loop' },
          ],
          whyWhen: 'Évite toute interruption métier sur les actifs critiques ou les contextes comportementaux ambigus.',
        },
      },
      flowTitle: 'Logigramme Décisionnel : Quand SOAR vs Quand HITL',
      inputNode: {
        label: 'Score de Risque IA & XAI',
        tag: 'Autoencoder · SHAP φᵢ',
      },
      decisionGate: {
        title: 'Porte de Décision',
        criteria: 'Confiance & Criticité Actif',
      },
      pathA: {
        badge: 'Voie A · Confinement Auto SOAR',
        condition: 'Confiance Élevée · Faible Rayon d’Impact',
        latency: '< 200 ms',
        title: 'Exécution Playbook Immédiate',
        examples: ['Bloquer IP Force Brute', 'Quarantaine Malware Confirmé'],
      },
      pathB: {
        badge: 'Voie B · Validation Humaine HITL',
        condition: 'Contexte Ambigu · Actif Critique',
        title: 'Suspension & Validation Analyste',
        examples: ['Connexion Admin Suspecte', 'Isolation Serveur Production'],
        outcomes: ['Approuver & Exécuter', 'Rejeter / Fausse Alerte'],
        bridgeCta: 'Transition → Labo SOC Live (Slide 6)',
      },
    },
    slide6: {
      kicker: 'Démonstration Interactive • /dashboard',
      title: 'Labo Live AEGIS AI-SOC',
      subtitle: '35 sondes de sécurité · Terminal temps réel · XAI/SHAP · File HITL',
      soarBadge: 'SOAR Actif',
      hitlBadge: 'Porte HITL',
      expandBtn: 'Ouvrir /dashboard',
    },
    slide7: {
      kicker: 'Axe 4 • Défis techniques, éthiques et gouvernance',
      title: 'Architecture de Gouvernance & Équilibre Éthique',
      subtitle: 'Trois piliers pour sécuriser les modèles tout en préservant vie privée et responsabilité.',
      pillar1: {
        tag: 'Pilier 01 • Symétrie & Intégrité',
        title: 'Asymétrie à Double Usage (IA Offensive vs IA Défensive)',
        offensiveLabel: 'IA Offensive',
        offensiveItems: ['Reconnaissance automatisée', 'Charges polymorphes adaptatives'],
        defensiveLabel: 'IA Défensive',
        defensiveItems: ['Adaptation comportementale continue', 'Audit d’intégrité des modèles'],
        integrityTags: ['Anti-Empoisonnement de données', 'Défense contre l’Évasion'],
        promptNote: 'Note : Injection de prompt isolée sur les entrées texte/agents (hors télémétrie OS)',
      },
      pillar2: {
        tag: 'Pilier 02 • Confidentialité dès la conception',
        title: 'Vie Privée & Minimisation des Données',
        subtitle: 'Filtrage des journaux bruts excluant toute surveillance personnelle superflue.',
        rawLabel: 'Journaux Bruts',
        filterLabel: 'Filtre Confidentialité',
        cleanLabel: 'Télémétrie Sécurité Seule',
        droppedItems: ['Suppression PII', 'Masquage charges'],
        keptItems: ['Métadonnées comportementales', 'Rétention bornée'],
      },
      pillar3: {
        tag: 'Pilier 03 • Contrôle & Imputabilité',
        title: 'Autonomie Responsable (XAI + HITL)',
        triad: [
          { step: '01', label: 'Vitesse IA', sub: 'Triage < 2 s' },
          { step: '02', label: 'Transparence SHAP', sub: 'Preuve φᵢ vérifiable' },
          { step: '03', label: 'Décision Humaine', sub: 'Arbitrage HITL final' },
        ],
        principle: 'L’IA augmente les capacités de l’analyste sans jamais remplacer la responsabilité humaine.',
      },
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • Laboratoire Opérationnel',
      headerSubtitle: 'Nœud : prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS · Noyau 6.8)',
      backToDeck: 'Présentation',
      exportSnapshot: 'Exporter JSON',
      exportedToast: 'Instantané JSON exporté',
      scenarioTitle: 'Labo 35 Sondes • NLP Logs, Entropie Auth, Malware DL, LSTM & SOAR/HITL',
      controls: {
        play: 'Démarrer',
        pause: 'Pause',
        replay: 'Rejouer',
        step: 'Pas',
        reset: 'Réinitialiser',
        speed: 'Vitesse',
        injectAttack: 'Injecter Attaque',
        scenariosLabel: 'Scénarios :',
        scenarios: {
          ssh_polymorphic: 'SSH + Polymorphe Zero-Day',
          dns_c2: 'Tunnel DNS + C2',
          priv_esc: 'Escalade Privilèges',
        },
      },
      kpis: {
        anomalyScore: 'Score Autoencoder',
        anomalySub: 'Seuil τ = 0,720',
        eventsAnalyzed: 'Événements Analysés',
        eventsSub: '35 sondes PRB-01 → PRB-35',
        eventsScanningSub: 'Balayage en direct sur 35 sondes',
        eventsCompletedSub: '35 / 35 sondes matrice vérifiées',
        runSweepBtn: 'Tester 35 / 35',
        activeThreats: 'Menaces Actives Non Isolées',
        activeThreatsSubCont: 'Toutes confinées / isolées',
        activeThreatsSubWatch: 'MITRE T1110 / T1027 / T1071',
        mttr: 'Latence Détection → Action',
        mttrSubCont: 'Audit SOAR / HITL vérifié',
        mttrSubWatch: 'SLA < 50 ms',
        modelThreshold: 'Seuil τ',
      },
      terminal: {
        title: 'Flux Télémétrie Temps Réel',
        source: '/var/log/auth.log + auditd',
        liveBadge: 'ACTIF',
        pausedBadge: 'PAUSE',
        completedBadge: 'TERMINÉ',
        completedNotice: 'Scénario terminé proprement — flux arrêté.',
        waiting: 'En attente de télémétrie…',
        linesUnit: 'lignes',
      },
      xai: {
        title: 'Moteur XAI (SHAP)',
        subtitle: 'Autoencoder + Attribution SHAP',
        autoencoderLabel: 'Erreur MSE normalisée',
        thresholdLabel: 'Seuil τ',
        sparklineLabel: 'Trajectoire MSE',
        classificationLabel: 'État',
        mitreLabel: 'MITRE ATT&CK',
        shapTitle: 'Poids d’attribution SHAP',
        reasoningTitle: 'Diagnostic analytique',
        normalState: 'Nominal',
        suspiciousState: 'Surveillance',
        criticalState: 'Menace Active',
        containedState: 'Confiné / Isolé',
        severityBadgePrefix: 'Sévérité',
        followLiveLabel: 'Suivre flux direct',
        fallbackDiagnostic: 'Comportement nominal sous le seuil τ.',
      },
      soar: {
        title: 'Orchestration SOAR & File HITL',
        governanceAriaLabel: 'Mode SOAR',
        modeAuto: 'SOAR Auto',
        modeHitl: 'HITL',
        statusIdle: 'Surveillance active — aucune action en attente.',
        statusPending: 'File HITL : validations en attente.',
        statusExecuting: 'Exécution SOAR…',
        statusContained: 'Menaces confinées et isolées.',
        queueTitle: 'File d’attente HITL',
        queueEmpty: 'Aucune validation HITL en attente.',
        pendingBadge: 'en attente',
        hitlGateTag: 'HITL',
        soarAutoTag: 'SOAR',
        approveBtn: 'Approuver',
        dismissBtn: 'Ignorer',
        executeManualBtn: 'Exécuter SOAR',
        playbookLabel: 'Playbook SOAR',
        targetLabel: 'Cible',
        auditLogTitle: 'Journal d’audit SOAR / HITL',
        dismissAuditMsg: 'Ignoré par l’analyste',
        approvedOutcome: 'Confiné / Isolé',
        dismissedOutcome: 'Ignoré',
      },
      matrix: {
        title: 'Matrice de Télémétrie SOC (35 Sondes)',
        subtitle: 'Synchronisée 1:1 avec Événements Analysés · cliquer pour tester/inspecter SHAP',
        probeCounterUnit: 'Sondes Labo',
        testedCounterUnit: 'Testées',
        testedBadge: 'Testée',
        queuedBadge: 'En file',
        scanningBadge: 'Scan',
        runTestTooltip: 'Exécuter ce test de sonde en direct',
        searchPlaceholder: 'Filtrer ID, sonde, cible ou MITRE…',
        resetFilters: 'Réinitialiser',
        filters: {
          all: 'Toutes',
          activeThreat: 'Menaces Actives',
          contained: 'Confiné / Isolé',
          watch: 'Surveillance',
          nominal: 'Nominales',
        },
        domains: {
          all: 'Tous Domaines (35)',
          nlp_logs: 'Parsing Log & NLP',
          entropy_auth: 'Entropie & Auth',
          dl_malware: 'DL & Malware Polymorphe',
          lstm_chains: 'Chaînes LSTM',
          soar_governance: 'SOAR, HITL & Intégrité',
        },
        columns: {
          id: 'ID',
          domain: 'Catégorie',
          probe: 'Sonde de Sécurité',
          target: 'Cible',
          severity: 'Sévérité',
          score: 'Score',
          status: 'Statut',
          latency: 'Latence',
        },
        severities: {
          critical: 'Critique',
          high: 'Élevée',
          medium: 'Moyenne',
          low: 'Faible',
        },
        statuses: {
          activeThreat: 'MENACE ACTIVE',
          contained: 'Confiné / Isolé',
          watch: 'SURVEILLANCE',
          nominal: 'NOMINAL',
        },
        emptyState: 'Aucune sonde trouvée pour ce filtre.',
      },
    },
  },
  en: {
    meta: {
      brand: 'AEGIS AI-SOC',
      brandTag: 'M1 AI · Tissemsilt',
      university: 'University of Tissemsilt — Ahmed Ben Yahia El-Wancharissi',
      universityShort: 'University of Tissemsilt',
      faculty: 'Faculty of Science and Technology',
      degree: 'Master 1 Artificial Intelligence',
      course: 'Emerging Technologies · Topic 2',
      professorLabel: 'Supervised by',
      professorName: 'Mr. SAFA Benaïssa',
      teamMembers: ['Saoula Youcef Abderrazak', 'Hallali IzzeDdine', 'Boughna Samir'],
      presentationTitle: 'AI-Enhanced Cybersecurity Systems',
      presentationSubtitle:
        'Real-time behavioral detection, XAI (SHAP) attribution, and SOAR + HITL response.',
      academicYear: 'Academic Year 2025 / 2026',
    },
    nav: {
      primaryNavLabel: 'Primary navigation',
      languageLabel: 'Language selector',
      slideSelectorLabel: 'Slide selector',
      presentation: 'Presentation',
      dashboard: 'AI-SOC Console',
      themeLight: 'Light Mode',
      themeDark: 'Dark Mode',
      fullscreenEnter: 'Fullscreen (F)',
      fullscreenExit: 'Exit Fullscreen (F)',
      prevSlide: 'Previous slide',
      nextSlide: 'Next slide',
      slideLabel: 'Slide',
      keyboardHint: 'Use ← → arrows, Space, or F (Fullscreen)',
    },
    slidesMeta: [
      { id: 1, shortTitle: 'Title & Team' },
      { id: 2, shortTitle: 'Objectives & Roadmap' },
      { id: 3, shortTitle: 'Threat Tree & Benchmark' },
      { id: 4, shortTitle: 'Unified AI / XAI Pipeline' },
      { id: 5, shortTitle: 'SOAR vs HITL Router' },
      { id: 6, shortTitle: 'Live Lab (35 Probes)' },
      { id: 7, shortTitle: 'Challenges & Safeguards' },
    ],
    slide1: {
      kicker: 'Master 1 AI • Emerging Technologies — Topic 2',
      title: 'AI-Enhanced Cybersecurity Systems',
      subtitle: 'Real-Time Detection · XAI (SHAP) Explainability · SOAR & HITL Governance',
      teamLabel: 'Research Team',
      startDeckBtn: 'Explore Presentation',
      openSocBtn: 'Launch SOC Lab',
      archStackTitle: '3-Tier System Flow',
      archStackSubtitle: 'Real-Time Pipeline · Ubuntu 24.04 LTS',
      archLayers: [
        {
          layer: '01',
          title: 'Logs & Telemetry',
          signalTag: 'auth.log · NLP · Entropy',
          metricValue: '1.2 ms',
        },
        {
          layer: '02',
          title: 'AI + XAI (SHAP)',
          signalTag: 'Autoencoder · LSTM · SHAP',
          metricValue: 'τ = 0.720',
        },
        {
          layer: '03',
          title: 'SOAR + HITL Response',
          signalTag: 'Playbooks · Human Gate',
          metricValue: '< 200 ms',
        },
      ],
    },
    slide2: {
      kicker: 'Report Objectives & Strategic Trajectory',
      title: '3-Stage Strategic Progression',
      subtitle: 'Moving from static signature gaps to governed autonomous defense.',
      objectivesTitle: 'Report Objectives Flow (Topic 2)',
      objectives: [
        {
          step: '01',
          badge: 'Static Blind Spot',
          title: 'Legacy Signature Limits',
          tags: ['Zero-Day', 'Polymorphic Malware'],
        },
        {
          step: '02',
          badge: 'Real-Time Detection',
          title: 'Unified AI Pipeline',
          tags: ['DL + NLP', 'LSTM + XAI'],
        },
        {
          step: '03',
          badge: 'Governed Response',
          title: 'SOAR + HITL Governance',
          tags: ['Auto Containment', 'Human Gate'],
        },
      ],
      roadmapTitle: 'Evolution Horizon',
      stages: [
        {
          stage: 'Phase 01',
          title: 'AI-Augmented SOC',
          tag: 'Noise Filtering',
          metric: '4.5 h → 180 ms',
        },
        {
          stage: 'Phase 02',
          title: 'Fighting AI with AI',
          tag: 'Adversarial Symmetry',
          metric: 'Machine Speed',
        },
        {
          stage: 'Phase 03',
          title: 'Agentic SOC & PQC',
          tag: 'Future Resilience',
          metric: 'Federated + PQC',
        },
      ],
      bridgePill: 'Bridge → Axis 1 Quantitative Proof (Slide 3)',
    },
    slide3: {
      kicker: 'Axis 1 • Threat Evolution & Legacy Defense Limits',
      title: 'Quantitative Proof: Legacy Rules vs. AI-Enhanced SOC',
      subtitle: 'Empirical comparison proving why static signatures fail against modern threats.',
      tableHeaders: {
        vector: 'Threat Vector / Operational Metric',
        legacy: 'Legacy Static Defenses',
        ai: 'AI-Enhanced SOC (AEGIS)',
      },
      rows: [
        {
          id: '01',
          vector: 'Zero-Day Exploits',
          legacyMetric: '0%',
          legacyNote: 'Zero initial signature match',
          aiMetric: '94.6%',
          aiNote: 'Behavioral anomaly detection via Deep Learning',
        },
        {
          id: '02',
          vector: 'Polymorphic Malware',
          legacyMetric: '0 – 12%',
          legacyNote: 'Signature evasion on every mutation',
          aiMetric: 'MSE > τ',
          aiNote: 'Runtime behavioral sequence detection',
        },
        {
          id: '03',
          vector: 'Automated Brute-Force / Temporal Entropy',
          legacyMetric: 'Missed',
          legacyNote: 'Evades fixed static rate thresholds',
          aiMetric: '< 1 s',
          aiNote: 'Sub-second temporal entropy deviation H(Δt)',
        },
        {
          id: '04',
          vector: 'Mean Time to Detect & Contain (MTTD / MTTR)',
          legacyMetric: 'Hours (19.4 h / 4.5 h)',
          legacyNote: 'Slow manual multi-log correlation',
          aiMetric: 'Seconds (1.8 s / 180 ms)',
          aiNote: 'AI triage + automated SOAR containment',
        },
        {
          id: '05',
          vector: 'False-Positive Alert Noise',
          legacyMetric: '~70 – 85%',
          legacyNote: 'High static rule noise without context',
          aiMetric: '~4.2% (-93%)',
          aiNote: 'Contextual XAI / SHAP signal filtering',
        },
      ],
    },
    slide4: {
      kicker: 'Axis 2 • Unified Detection Architecture',
      title: 'Unified Pipeline: Logs, Deep Learning & XAI',
      subtitle: 'Four coupled stages from raw telemetry to verifiable SHAP attribution.',
      pipelineTitle: 'End-to-End Pipeline Flow',
      budgetLabel: 'Total Pipeline Latency',
      budgetSla: '28.4 ms < 50 ms SLA',
      waterfallTitle: 'Per-Stage Latency Budget (28.4 ms Total)',
      stages: [
        {
          step: '01',
          name: 'Logs & Telemetry',
          subNodes: ['NLP Parsing', 'Temporal Entropy'],
          formula: 'H(Δt) = -Σ p(Δtᵢ)·log₂ p(Δtᵢ)',
          inputTag: 'auth.log · auditd',
          outputTag: 'Encoded Vectors',
          latency: '1.2 ms',
          sharePct: 14,
        },
        {
          step: '02',
          name: 'Deep Learning (Autoencoder)',
          subNodes: ['Anomaly Detection', 'Behavioral Malware'],
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          inputTag: 'Encoded Vectors',
          outputTag: 'MSE Score',
          latency: '6.8 ms',
          sharePct: 24,
        },
        {
          step: '03',
          name: 'Sequential Model (LSTM)',
          subNodes: ['Temporal Order', 'Attack Chain Correlation'],
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          inputTag: 'Ordered Events',
          outputTag: 'MITRE Chain',
          latency: '9.4 ms',
          sharePct: 33,
        },
        {
          step: '04',
          name: 'Explainability (XAI / SHAP)',
          subNodes: ['Feature Attribution', 'Analyst Proof'],
          formula: 'f(x) = φ₀ + Σ φᵢ',
          inputTag: 'Score & Chain',
          outputTag: 'SHAP Weights φᵢ',
          latency: '11.0 ms',
          sharePct: 29,
        },
      ],
      shapVisualTitle: 'XAI / SHAP Attribution',
      shapVisualSubtitle: 'Top contributing risk signals',
      shapExampleDrivers: [
        { feature: 'polymorphic_elf_entropy', weight: 0.43, tag: '7.84 bits/B' },
        { feature: 'exec_from_tmp_hidden', weight: 0.31, tag: '/tmp/.sysd/' },
        { feature: 'c2_tls_beacon', weight: 0.22, tag: ':8443 C2' },
      ],
      bridgePill: 'Flow → SOAR / HITL Decision Router (Slide 5)',
    },
    slide5: {
      kicker: 'Axis 3 • Automated Response (SOAR) & Human Oversight (HITL)',
      title: 'SOAR vs. HITL Breakdown & Decision Flowchart',
      subtitle: 'When to automate containment at machine speed vs. when to require human sign-off.',
      concepts: {
        soar: {
          acronym: 'SOAR',
          badge: 'Automated Response',
          letters: [
            { letter: 'S', word: 'Security' },
            { letter: 'O', word: 'Orchestration' },
            { letter: 'A', word: 'Automation' },
            { letter: 'R', word: 'Response' },
          ],
          whyWhen: 'Eliminates response latency on confirmed, repetitive threats with low blast radius.',
        },
        hitl: {
          acronym: 'HITL',
          badge: 'Human Governance',
          letters: [
            { letter: 'H', word: 'Human' },
            { letter: 'i', word: 'in' },
            { letter: 't', word: 'the' },
            { letter: 'L', word: 'Loop' },
          ],
          whyWhen: 'Prevents business disruption on critical assets or ambiguous behavioral alerts.',
        },
      },
      flowTitle: 'Decision Flowchart: When SOAR vs. When HITL',
      inputNode: {
        label: 'AI Risk & XAI Score',
        tag: 'Autoencoder · SHAP φᵢ',
      },
      decisionGate: {
        title: 'Decision Gate',
        criteria: 'Confidence & Asset Criticality',
      },
      pathA: {
        badge: 'Path A · SOAR Auto-Confinement',
        condition: 'High Confidence · Low Blast Radius',
        latency: '< 200 ms',
        title: 'Automated Playbook Execution',
        examples: ['Block Brute-Force IP', 'Quarantine Confirmed Malware Process'],
      },
      pathB: {
        badge: 'Path B · HITL Human Approval',
        condition: 'Ambiguous Context · Critical Asset',
        title: 'Hold for Analyst Sign-Off',
        examples: ['Suspicious Admin Login', 'Isolate Production Server'],
        outcomes: ['Approve & Execute', 'Reject False Positive'],
        bridgeCta: 'Bridge → Live SOC Dashboard (Slide 6)',
      },
    },
    slide6: {
      kicker: 'Live Interactive Preview • /dashboard',
      title: 'AEGIS AI-SOC Live Lab',
      subtitle: '35 Lab Probes · Real-Time Terminal · XAI/SHAP · Persistent HITL Queue',
      soarBadge: 'SOAR Active',
      hitlBadge: 'HITL Gate',
      expandBtn: 'Open /dashboard',
    },
    slide7: {
      kicker: 'Axis 4 • Technical, Ethical & Governance Challenges',
      title: '3-Pillar Governance & Ethical Balance Architecture',
      subtitle: 'Hardening defensive models while protecting user privacy and human accountability.',
      pillar1: {
        tag: 'Pillar 01 • Dual-Use & Integrity',
        title: 'Dual-Use Asymmetry (Offensive AI vs. Defensive AI)',
        offensiveLabel: 'Offensive AI',
        offensiveItems: ['Automated recon & probing', 'Adaptive polymorphic payloads'],
        defensiveLabel: 'Defensive AI',
        defensiveItems: ['Continuous behavioral adaptation', 'Hardened model integrity checks'],
        integrityTags: ['Data Poisoning Defense', 'Adversarial Evasion Shield'],
        promptNote: 'Note: Prompt Injection isolated to text/agent inputs (distinct from OS telemetry)',
      },
      pillar2: {
        tag: 'Pillar 02 • Privacy-by-Design',
        title: 'Privacy & Data Minimization',
        subtitle: 'Strict filtering strips personal identifiers before model ingestion.',
        rawLabel: 'Raw Logs',
        filterLabel: 'Privacy Filter',
        cleanLabel: 'Security Telemetry Only',
        droppedItems: ['Drop PII Identifiers', 'Mask Sensitive Payloads'],
        keptItems: ['Behavioral Metadata', 'Bounded Retention'],
      },
      pillar3: {
        tag: 'Pillar 03 • Accountable Control',
        title: 'Accountable Autonomy (XAI + HITL)',
        triad: [
          { step: '01', label: 'AI Speed', sub: 'Sub-second triage' },
          { step: '02', label: 'SHAP Transparency', sub: 'Verifiable φᵢ evidence' },
          { step: '03', label: 'Human Final Decision', sub: 'HITL analyst sign-off' },
        ],
        principle: 'AI augments analyst capability without ever replacing human accountability.',
      },
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • Autonomous Lab Console',
      headerSubtitle: 'Host: prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS · Kernel 6.8)',
      backToDeck: 'Presentation',
      exportSnapshot: 'Export JSON',
      exportedToast: 'JSON snapshot exported',
      scenarioTitle: '35-Probe Lab • NLP Logs, Entropy Auth, DL Malware, LSTM & SOAR/HITL',
      controls: {
        play: 'Play',
        pause: 'Pause',
        replay: 'Replay',
        step: 'Step',
        reset: 'Reset',
        speed: 'Speed',
        injectAttack: 'Inject Attack',
        scenariosLabel: 'Scenarios:',
        scenarios: {
          ssh_polymorphic: 'SSH + Polymorphic Zero-Day',
          dns_c2: 'DNS Tunnel + C2',
          priv_esc: 'Privilege Escalation',
        },
      },
      kpis: {
        anomalyScore: 'Autoencoder Score',
        anomalySub: 'Threshold τ = 0.720',
        eventsAnalyzed: 'Events Analyzed',
        eventsSub: '35 probes PRB-01 → PRB-35',
        eventsScanningSub: 'Live sweep across 35 probes',
        eventsCompletedSub: 'All 35 matrix probes verified',
        runSweepBtn: 'Run 35 / 35',
        activeThreats: 'Uncontained Threats',
        activeThreatsSubCont: 'All mitigated threats isolated',
        activeThreatsSubWatch: 'MITRE T1110 / T1027 / T1071',
        mttr: 'Detect → Contain Latency',
        mttrSubCont: 'SOAR / HITL audit verified',
        mttrSubWatch: 'SLA < 50 ms',
        modelThreshold: 'Threshold τ',
      },
      terminal: {
        title: 'Live Telemetry Terminal',
        source: '/var/log/auth.log + auditd',
        liveBadge: 'STREAMING',
        pausedBadge: 'PAUSED',
        completedBadge: 'COMPLETED',
        completedNotice: 'Scenario finished cleanly — stream halted.',
        waiting: 'Awaiting telemetry…',
        linesUnit: 'lines',
      },
      xai: {
        title: 'XAI (SHAP) Engine',
        subtitle: 'Autoencoder + SHAP Attribution',
        autoencoderLabel: 'Normalized MSE Error',
        thresholdLabel: 'Threshold τ',
        sparklineLabel: 'MSE Trajectory',
        classificationLabel: 'State',
        mitreLabel: 'MITRE ATT&CK',
        shapTitle: 'SHAP Feature Attributions',
        reasoningTitle: 'Analyst Diagnostic',
        normalState: 'Nominal',
        suspiciousState: 'Watch',
        criticalState: 'Active Threat',
        containedState: 'Contained / Isolated',
        severityBadgePrefix: 'Severity',
        followLiveLabel: 'Follow live stream',
        fallbackDiagnostic: 'Nominal baseline below threshold τ.',
      },
      soar: {
        title: 'SOAR & Persistent HITL Queue',
        governanceAriaLabel: 'SOAR governance mode',
        modeAuto: 'Auto SOAR',
        modeHitl: 'HITL',
        statusIdle: 'Active monitoring — no pending approvals.',
        statusPending: 'HITL Queue: approvals pending.',
        statusExecuting: 'Executing SOAR…',
        statusContained: 'Targeted threats contained and isolated.',
        queueTitle: 'Pending HITL Queue',
        queueEmpty: 'No pending HITL items remaining.',
        pendingBadge: 'pending',
        hitlGateTag: 'HITL',
        soarAutoTag: 'SOAR',
        approveBtn: 'Approve',
        dismissBtn: 'Reject',
        executeManualBtn: 'Execute SOAR',
        playbookLabel: 'SOAR Playbook',
        targetLabel: 'Target',
        auditLogTitle: 'SOAR / HITL Audit Trail',
        dismissAuditMsg: 'Rejected by analyst',
        approvedOutcome: 'Contained / Isolated',
        dismissedOutcome: 'Rejected',
      },
      matrix: {
        title: 'SOC Telemetry Matrix (35 Security Probes)',
        subtitle: '1:1 synced with Events Analyzed · click a probe to inspect/re-test SHAP',
        probeCounterUnit: 'Lab Probes',
        testedCounterUnit: 'Tested',
        testedBadge: 'Tested',
        queuedBadge: 'Queued',
        scanningBadge: 'Scan',
        runTestTooltip: 'Run live test for this probe',
        searchPlaceholder: 'Filter ID, probe, target, or MITRE…',
        resetFilters: 'Reset',
        filters: {
          all: 'All',
          activeThreat: 'Active Threats',
          contained: 'Contained / Isolated',
          watch: 'Watch',
          nominal: 'Nominal',
        },
        domains: {
          all: 'All Domains (35)',
          nlp_logs: 'Log Parsing & NLP',
          entropy_auth: 'Entropy & Auth',
          dl_malware: 'DL & Polymorphic Malware',
          lstm_chains: 'LSTM Chains',
          soar_governance: 'SOAR, HITL & Integrity',
        },
        columns: {
          id: 'ID',
          domain: 'Category',
          probe: 'Security Probe',
          target: 'Target',
          severity: 'Severity',
          score: 'Score',
          status: 'Status',
          latency: 'Latency',
        },
        severities: {
          critical: 'Critical',
          high: 'High',
          medium: 'Medium',
          low: 'Low',
        },
        statuses: {
          activeThreat: 'ACTIVE THREAT',
          contained: 'Contained / Isolated',
          watch: 'ANOMALY WATCH',
          nominal: 'NOMINAL',
        },
        emptyState: 'No probes match the selected filter.',
      },
    },
  },
  ar: {
    meta: {
      brand: 'AEGIS AI-SOC',
      brandTag: 'ماستر 1 ذكاء اصطناعي • تيسمسيلت',
      university: 'جامعة تيسمسيلت — أحمد بن يحيى الونشريسي',
      universityShort: 'جامعة تيسمسيلت',
      faculty: 'كلية العلوم والتكنولوجيا',
      degree: 'ماستر 1 ذكاء اصطناعي',
      course: 'التكنولوجيات الناشئة · الموضوع 2',
      professorLabel: 'إشراف',
      professorName: 'مستر صافا بن عيسى',
      teamMembers: ['صولة يوسف عبد الرزاق', 'حلالي عز الدين', 'بوغنة سمير'],
      presentationTitle: 'أنظمة الأمن السيبراني المعززة بالذكاء الاصطناعي',
      presentationSubtitle: 'كشف لحظي · تفسير XAI (SHAP) · استجابة SOAR و HITL',
      academicYear: 'السنة الجامعية 2025 / 2026',
    },
    nav: {
      primaryNavLabel: 'التنقل الرئيسي',
      languageLabel: 'اختيار اللغة',
      slideSelectorLabel: 'محدد الشرائح',
      presentation: 'العرض التقديمي',
      dashboard: 'منصة AI-SOC',
      themeLight: 'الوضع الفاتح',
      themeDark: 'الوضع الداكن',
      fullscreenEnter: 'ملء الشاشة (F)',
      fullscreenExit: 'إنهاء ملء الشاشة (F)',
      prevSlide: 'الشريحة السابقة',
      nextSlide: 'الشريحة التالية',
      slideLabel: 'الشريحة',
      keyboardHint: 'الأسهم ← → أو مسافة أو F لملء الشاشة',
    },
    slidesMeta: [
      { id: 1, shortTitle: 'العنوان والفريق' },
      { id: 2, shortTitle: 'الأهداف والمسار' },
      { id: 3, shortTitle: 'شجرة التهديدات والمقارنة' },
      { id: 4, shortTitle: 'خط المعالجة الموحد' },
      { id: 5, shortTitle: 'موجّه SOAR و HITL' },
      { id: 6, shortTitle: 'المختبر الحي (35 مجساً)' },
      { id: 7, shortTitle: 'التحديات والضمانات' },
    ],
    slide1: {
      kicker: 'ماستر 1 ذكاء اصطناعي • التكنولوجيات الناشئة — الموضوع 2',
      title: 'أنظمة الأمن السيبراني المعززة بالذكاء الاصطناعي',
      subtitle: 'كشف لحظي · تفسير XAI (SHAP) · استجابة SOAR وحوكمة HITL',
      teamLabel: 'فريق البحث',
      startDeckBtn: 'استعراض العرض',
      openSocBtn: 'تشغيل مختبر SOC',
      archStackTitle: 'معمارية من 3 مستويات',
      archStackSubtitle: 'معالجة لحظية · Ubuntu 24.04 LTS',
      archLayers: [
        {
          layer: '01',
          title: 'السجلات والقياس',
          signalTag: 'auth.log · NLP · إنتروبيا',
          metricValue: '1.2 ms',
        },
        {
          layer: '02',
          title: 'الذكاء + XAI (SHAP)',
          signalTag: 'Autoencoder · LSTM · SHAP',
          metricValue: 'τ = 0.720',
        },
        {
          layer: '03',
          title: 'الاحتواء SOAR + HITL',
          signalTag: 'استجابة · بوابة بشرية',
          metricValue: '< 200 ms',
        },
      ],
    },
    slide2: {
      kicker: 'أهداف التقرير وخارطة الطريق',
      title: 'المسار الاستراتيجي عبر 3 أهداف',
      subtitle: 'من قصور التواقيع الثابتة إلى دفاع ذكي خاضع للإشراف البشري.',
      objectivesTitle: 'ترابط أهداف الموضوع 2',
      objectives: [
        {
          step: '01',
          badge: 'ثغرة الحماية الثابتة',
          title: 'القيود التقليدية',
          tags: ['Zero-Day', 'برمجيات متعددة الأشكال'],
        },
        {
          step: '02',
          badge: 'كشف لحظي موحد',
          title: 'خط معالجة AI موحد',
          tags: ['DL + NLP', 'LSTM + XAI'],
        },
        {
          step: '03',
          badge: 'استجابة محكومة',
          title: 'أتمتة SOAR وحوكمة HITL',
          tags: ['عزل فوري', 'موافقة المحلل'],
        },
      ],
      roadmapTitle: 'مراحل التطور',
      stages: [
        {
          stage: 'المرحلة 01',
          title: 'SOC معزز بالذكاء',
          tag: 'تقليص الضوضاء',
          metric: '4.5 h → 180 ms',
        },
        {
          stage: 'المرحلة 02',
          title: 'مواجهة الذكاء بالذكاء',
          tag: 'توازن القوى',
          metric: 'سرعة الآلة',
        },
        {
          stage: 'المرحلة 03',
          title: 'SOC الوكيل والصمود',
          tag: 'الآفاق المستقبلية',
          metric: 'فيدرالي + PQC',
        },
      ],
      bridgePill: 'انتقال ← الإثبات الكمي للمحور 1 (الشريحة 3)',
    },
    slide3: {
      kicker: 'المحور 1 • تطور مشهد التهديدات وحدود الدفاع التقليدي',
      title: 'الإثبات الكمي: الدفاعات التقليدية مقابل SOC بالذكاء الاصطناعي',
      subtitle: 'مقارنة رقمية توضح عجز القواعد الثابتة أمام الهجمات المتقدمة.',
      tableHeaders: {
        vector: 'مؤشر الأداء / نوع التهديد',
        legacy: 'الدفاع التقليدي (تواقيع ثابتة)',
        ai: 'SOC المعزز بالذكاء (AEGIS)',
      },
      rows: [
        {
          id: '01',
          vector: 'استغلال ثغرات اليوم الصفر (Zero-Day)',
          legacyMetric: '0%',
          legacyNote: 'انعدام التطابق التوقيعي الأولي',
          aiMetric: '94.6%',
          aiNote: 'رصد الشذوذ السلوكي بالتعلم العميق',
        },
        {
          id: '02',
          vector: 'البرمجيات متعددة الأشكال',
          legacyMetric: '0 – 12%',
          legacyNote: 'تهرب من البصمة مع كل تحور',
          aiMetric: 'MSE > τ',
          aiNote: 'كشف التسلسل السلوكي أثناء التنفيذ',
        },
        {
          id: '03',
          vector: 'القوة الغاشمة والإنتروبيا الزمنية',
          legacyMetric: 'غير مرصودة',
          legacyNote: 'تتفادى عتبات المعدل الثابتة',
          aiMetric: '< 1 s',
          aiNote: 'رصد انحراف الإنتروبيا الزمنية H(Δt) دون ثانية',
        },
        {
          id: '04',
          vector: 'متوسط زمن الكشف والاحتواء (MTTD / MTTR)',
          legacyMetric: 'ساعات (19.4 h / 4.5 h)',
          legacyNote: 'ربط يدوي بطيء للسجلات المتفرقة',
          aiMetric: 'ثوانٍ (1.8 s / 180 ms)',
          aiNote: 'فرز ذكي موحد مع احتواء SOAR',
        },
        {
          id: '05',
          vector: 'ضوضاء الإنذارات الكاذبة',
          legacyMetric: '~70 – 85%',
          legacyNote: 'تشويش القواعد الثابتة بلا سياق',
          aiMetric: '~4.2% (-93%)',
          aiNote: 'تصفية سياقية مدعومة بـ XAI / SHAP',
        },
      ],
    },
    slide4: {
      kicker: 'المحور 2 • معمارية الكشف الموحدة',
      title: 'المسار الموحد: السجلات، التعلم العميق و XAI',
      subtitle: 'أربع مراحل مترابطة من السجل الخام حتى إسناد الخصائص SHAP.',
      pipelineTitle: 'تدفق المعالجة الموحد',
      budgetLabel: 'ميزانية الكمون الكلي',
      budgetSla: '28.4 ms < 50 ms SLA',
      waterfallTitle: 'توزيع الكمون عبر المراحل (28.4 ms إجمالاً)',
      stages: [
        {
          step: '01',
          name: 'السجلات والقياس',
          subNodes: ['تحليل NLP', 'الإنتروبيا الزمنية'],
          formula: 'H(Δt) = -Σ p(Δtᵢ)·log₂ p(Δtᵢ)',
          inputTag: 'auth.log · auditd',
          outputTag: 'متجهات مرمّزة',
          latency: '1.2 ms',
          sharePct: 14,
        },
        {
          step: '02',
          name: 'التعلم العميق (Autoencoder)',
          subNodes: ['شذوذ Zero-Day', 'سلوك البرمجيات'],
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          inputTag: 'متجهات مرمّزة',
          outputTag: 'درجة MSE',
          latency: '6.8 ms',
          sharePct: 24,
        },
        {
          step: '03',
          name: 'النموذج التسلسلي (LSTM)',
          subNodes: ['الربط الزمني', 'سلسلة الهجوم'],
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          inputTag: 'أحداث متتابعة',
          outputTag: 'مسار MITRE',
          latency: '9.4 ms',
          sharePct: 33,
        },
        {
          step: '04',
          name: 'التفسير (XAI / SHAP)',
          subNodes: ['أوزان الخصائص', 'دليل المحلل'],
          formula: 'f(x) = φ₀ + Σ φᵢ',
          inputTag: 'الدرجة والتسلسل',
          outputTag: 'أوزان φᵢ واضحة',
          latency: '11.0 ms',
          sharePct: 29,
        },
      ],
      shapVisualTitle: 'إسناد XAI / SHAP',
      shapVisualSubtitle: 'أبرز الإشارات المسببة للخطر',
      shapExampleDrivers: [
        { feature: 'polymorphic_elf_entropy', weight: 0.43, tag: '7.84 bits/B' },
        { feature: 'exec_from_tmp_hidden', weight: 0.31, tag: '/tmp/.sysd/' },
        { feature: 'c2_tls_beacon', weight: 0.22, tag: ':8443 C2' },
      ],
      bridgePill: 'التدفق ← موجّه القرار SOAR و HITL (الشريحة 5)',
    },
    slide5: {
      kicker: 'المحور 3 • أتمتة الاستجابة (SOAR) والرقابة البشرية (HITL)',
      title: 'تفكيك مفهومي SOAR و HITL ومخطط القرار',
      subtitle: 'متى نفعّل الاحتواء الآلي الفوري ومتى نشترط موافقة المحلل البشري.',
      concepts: {
        soar: {
          acronym: 'SOAR',
          badge: 'استجابة مؤتمتة',
          letters: [
            { letter: 'S', word: 'Security' },
            { letter: 'O', word: 'Orchestration' },
            { letter: 'A', word: 'Automation' },
            { letter: 'R', word: 'Response' },
          ],
          whyWhen: 'يلغي زمن التأخير أمام التهديدات المؤكدة والمتكررة ذات الأثر التشغيلي المحدود.',
        },
        hitl: {
          acronym: 'HITL',
          badge: 'حوكمة بشرية',
          letters: [
            { letter: 'H', word: 'Human' },
            { letter: 'i', word: 'in' },
            { letter: 't', word: 'the' },
            { letter: 'L', word: 'Loop' },
          ],
          whyWhen: 'يمنع تعطل الخدمات الحيوية عند التعامل مع الأصول الحساسة أو التنبيهات الملتبسة.',
        },
      },
      flowTitle: 'مخطط القرار: متى SOAR مقابل متى HITL',
      inputNode: {
        label: 'درجة الخطر وتفسير XAI',
        tag: 'Autoencoder · SHAP φᵢ',
      },
      decisionGate: {
        title: 'بوابة القرار',
        criteria: 'الثقة وحساسية الأصل',
      },
      pathA: {
        badge: 'المسار أ · احتواء تلقائي SOAR',
        condition: 'ثقة مرتفعة · أثر جانبي منخفض',
        latency: '< 200 ms',
        title: 'تنفيذ فوري لخطة الاستجابة',
        examples: ['حظر IP القوة الغاشمة', 'عزل عملية خبيثة مؤكدة'],
      },
      pathB: {
        badge: 'المسار ب · موافقة المحلل HITL',
        condition: 'سياق ملتبس · أصل إنتاجي حرج',
        title: 'تعليق بانتظار قرار المحلل',
        examples: ['دخول إداري مشبوه', 'عزل خادم الإنتاج الحيوي'],
        outcomes: ['اعتماد وتنفيذ', 'رفض كإنذار كاذب'],
        bridgeCta: 'انتقال ← مختبر SOC المباشر (الشريحة 6)',
      },
    },
    slide6: {
      kicker: 'معاينة حية • /dashboard',
      title: 'مختبر AEGIS AI-SOC المباشر',
      subtitle: '35 مجساً مخبرياً · طرفية لحظية · XAI/SHAP · قائمة انتظار HITL',
      soarBadge: 'SOAR نشط',
      hitlBadge: 'بوابة HITL',
      expandBtn: 'فتح /dashboard',
    },
    slide7: {
      kicker: 'المحور 4 • التحديات التقنية والأخلاقية والحوكمة',
      title: 'معمارية الحوكمة الثلاثية والتوازن الأخلاقي',
      subtitle: 'ثلاث ركائز لتحصين النماذج مع حماية الخصوصية وصون المساءلة البشرية.',
      pillar1: {
        tag: 'الركيزة 01 • الاستخدام المزدوج والسلامة',
        title: 'عدم تكافؤ الاستخدام المزدوج (الذكاء الهجومي مقابل الدفاعي)',
        offensiveLabel: 'الذكاء الهجومي',
        offensiveItems: ['استطلاع واستغلال مؤتمت', 'حمولات متكيفة متعددة الأشكال'],
        defensiveLabel: 'الذكاء الدفاعي',
        defensiveItems: ['تكيف سلوكي مستمر', 'تدقيق سلامة النماذج والعتبات'],
        integrityTags: ['صد تسميم البيانات', 'الحماية من التهرب العدائي'],
        promptNote: 'ملاحظة: حقن الأوامر (Prompt Injection) معزول في مدخلات النصوص/الوكلاء خارج قياسات النظام',
      },
      pillar2: {
        tag: 'الركيزة 02 • الخصوصية بالتصميم',
        title: 'حماية الخصوصية وتقليص البيانات',
        subtitle: 'مرشح يجرّد السجلات من أي رقابة شخصية مفرطة قبل التحليل.',
        rawLabel: 'السجلات الخام',
        filterLabel: 'مرشح الخصوصية',
        cleanLabel: 'قياسات أمنية فقط',
        droppedItems: ['حذف المعرفات الشخصية PII', 'تعمية الحمولات الحساسة'],
        keptItems: ['بيانات وصفية سلوكية', 'مدة احتفاظ محدودة'],
      },
      pillar3: {
        tag: 'الركيزة 03 • استقلالية خاضعة للمساءلة',
        title: 'الاستقلالية المسؤولة (XAI + HITL)',
        triad: [
          { step: '01', label: 'سرعة الذكاء', sub: 'فرز دون الثانية' },
          { step: '02', label: 'شفافية SHAP', sub: 'دليل الأوزان φᵢ' },
          { step: '03', label: 'القرار البشري النهائي', sub: 'اعتماد HITL السيادي' },
        ],
        principle: 'الذكاء يعزز قدرة المحلل البشري دون أن يحل محل مسؤوليته النهائية.',
      },
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • مختبر العمليات الأمنية',
      headerSubtitle: 'العقدة: prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS · Kernel 6.8)',
      backToDeck: 'العرض التقديمي',
      exportSnapshot: 'تصدير JSON',
      exportedToast: 'تم تصدير اللقطة JSON',
      scenarioTitle: 'مختبر 35 مجساً • NLP و إنتروبيا Auth و DL Malware و LSTM و SOAR/HITL',
      controls: {
        play: 'تشغيل',
        pause: 'إيقاف مؤقت',
        replay: 'إعادة العرض',
        step: 'خطوة',
        reset: 'إعادة ضبط',
        speed: 'السرعة',
        injectAttack: 'حقن هجوم',
        scenariosLabel: 'السيناريوهات:',
        scenarios: {
          ssh_polymorphic: 'SSH + حمولة متعددة الأشكال',
          dns_c2: 'نفق DNS + C2',
          priv_esc: 'تصعيد الصلاحيات',
        },
      },
      kpis: {
        anomalyScore: 'درجة Autoencoder',
        anomalySub: 'العتبة τ = 0.720',
        eventsAnalyzed: 'الأحداث المحللة',
        eventsSub: '35 مجساً PRB-01 ← PRB-35',
        eventsScanningSub: 'فحص حي لمصفوفة 35 مجساً',
        eventsCompletedSub: 'تم فحص 35 / 35 مجساً بالكامل',
        runSweepBtn: 'فحص 35 / 35',
        activeThreats: 'تهديدات نشطة غير معزولة',
        activeThreatsSubCont: 'تم احتواء جميع التهديدات',
        activeThreatsSubWatch: 'MITRE T1110 / T1027 / T1071',
        mttr: 'زمن الكشف ← الاحتواء',
        mttrSubCont: 'تدقيق SOAR / HITL موثق',
        mttrSubWatch: 'سقف < 50 ms',
        modelThreshold: 'العتبة τ',
      },
      terminal: {
        title: 'تدفق السجلات اللحظي',
        source: '/var/log/auth.log + auditd',
        liveBadge: 'بث مباشر',
        pausedBadge: 'متوقف',
        completedBadge: 'مكتمل',
        completedNotice: 'انتهى السيناريو بنجاح — توقف البث تلقائياً.',
        waiting: 'في انتظار السجلات…',
        linesUnit: 'سطر',
      },
      xai: {
        title: 'محرك XAI (SHAP)',
        subtitle: 'Autoencoder + أوزان SHAP',
        autoencoderLabel: 'خطأ MSE المعياري',
        thresholdLabel: 'العتبة τ',
        sparklineLabel: 'مسار MSE',
        classificationLabel: 'الحالة',
        mitreLabel: 'MITRE ATT&CK',
        shapTitle: 'أوزان إسناد SHAP',
        reasoningTitle: 'التشخيص التحليلي',
        normalState: 'طبيعي',
        suspiciousState: 'مراقبة',
        criticalState: 'تهديد نشط',
        containedState: 'مُحتوى / معزول',
        severityBadgePrefix: 'الخطورة',
        followLiveLabel: 'متابعة البث المباشر',
        fallbackDiagnostic: 'سلوك طبيعي دون العتبة τ.',
      },
      soar: {
        title: 'أتمتة SOAR وقائمة HITL',
        governanceAriaLabel: 'وضع حوكمة SOAR',
        modeAuto: 'SOAR تلقائي',
        modeHitl: 'HITL',
        statusIdle: 'مراقبة نشطة — لا توجد موافقات معلقة.',
        statusPending: 'قائمة HITL: عناصر بانتظار القرار.',
        statusExecuting: 'جارٍ تنفيذ SOAR…',
        statusContained: 'تم احتواء التهديدات وعزلها.',
        queueTitle: 'قائمة انتظار موافقات HITL',
        queueEmpty: 'لا توجد عناصر HITL معلقة.',
        pendingBadge: 'قيد الانتظار',
        hitlGateTag: 'HITL',
        soarAutoTag: 'SOAR',
        approveBtn: 'اعتماد',
        dismissBtn: 'رفض',
        executeManualBtn: 'تنفيذ SOAR',
        playbookLabel: 'إجراء SOAR',
        targetLabel: 'الهدف',
        auditLogTitle: 'سجل تدقيق SOAR / HITL',
        dismissAuditMsg: 'مرفوض من المحلل',
        approvedOutcome: 'مُحتوى / معزول',
        dismissedOutcome: 'مرفوض',
      },
      matrix: {
        title: 'مصفوفة القياس الأمني (35 مجساً)',
        subtitle: 'متزامنة 1:1 مع الأحداث المحللة · انقر للفحص المباشر وعرض SHAP',
        probeCounterUnit: 'مجساً مخبرياً',
        testedCounterUnit: 'تم فحصها',
        testedBadge: 'مفحوص',
        queuedBadge: 'انتظار',
        scanningBadge: 'فحص',
        runTestTooltip: 'تشغيل اختبار مباشر لهذا المجسّ',
        searchPlaceholder: 'تصفية ID أو المجس أو الهدف أو MITRE…',
        resetFilters: 'إعادة ضبط',
        filters: {
          all: 'الكل',
          activeThreat: 'تهديدات نشطة',
          contained: 'مُحتوى / معزول',
          watch: 'مراقبة',
          nominal: 'طبيعية',
        },
        domains: {
          all: 'كل الفئات (35)',
          nlp_logs: 'تحليل السجلات و NLP',
          entropy_auth: 'الإنتروبيا والمصادقة',
          dl_malware: 'DL والبرمجيات متعددة الأشكال',
          lstm_chains: 'سلاسل الهجوم LSTM',
          soar_governance: 'SOAR و HITL والسلامة',
        },
        columns: {
          id: 'المعرّف',
          domain: 'الفئة',
          probe: 'المجسّ الأمني',
          target: 'الهدف',
          severity: 'الخطورة',
          score: 'الدرجة',
          status: 'الحالة',
          latency: 'الكمون',
        },
        severities: {
          critical: 'حرج',
          high: 'عالٍ',
          medium: 'متوسط',
          low: 'منخفض',
        },
        statuses: {
          activeThreat: 'تهديد نشط',
          contained: 'مُحتوى / معزول',
          watch: 'مراقبة شذوذ',
          nominal: 'طبيعي',
        },
        emptyState: 'لا توجد مجسات مطابقة للتصفية الحالية.',
      },
    },
  },
};
