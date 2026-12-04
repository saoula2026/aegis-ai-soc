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
    ctaNext: string;
    ctaDashboard: string;
  };
  slide3: {
    kicker: string;
    title: string;
    subtitle: string;
    treeRootLabel: string;
    treeBranches: Array<{
      threat: string;
      legacyGap: string;
      aiFix: string;
    }>;
    tableTitle: string;
    tableHeaders: {
      dimension: string;
      legacy: string;
      ai: string;
    };
    comparisonRows: Array<{
      dimension: string;
      legacy: string;
      ai: string;
    }>;
  };
  slide4: {
    kicker: string;
    title: string;
    subtitle: string;
    pipelineTitle: string;
    budgetLabel: string;
    budgetSla: string;
    stages: Array<{
      step: string;
      name: string;
      subNodes: string[];
      formula: string;
      inputTag: string;
      outputTag: string;
      latency: string;
    }>;
    shapVisualTitle: string;
    shapVisualSubtitle: string;
    shapExampleDrivers: Array<{
      feature: string;
      weight: number;
      tag: string;
    }>;
  };
  slide5: {
    kicker: string;
    title: string;
    subtitle: string;
    definitions: Array<{
      acronym: string;
      fullName: string;
    }>;
    inputNodeLabel: string;
    inputNodeTag: string;
    gateQuestion: string;
    soarBranch: {
      condition: string;
      action: string;
      examples: string[];
      command: string;
      latency: string;
    };
    hitlBranch: {
      condition: string;
      gate: string;
      examples: string[];
      outcomes: [string, string];
      command: string;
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
    riskHeader: string;
    safeguardHeader: string;
    matrixRows: Array<{
      id: string;
      riskTitle: string;
      riskTag: string;
      safeguardTitle: string;
      safeguardTag: string;
    }>;
    anchorPill: string;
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
      professorName: 'M. Safa',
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
          title: 'Limites Statiques',
          tags: ['Zero-Day', 'Malware Polymorphe'],
        },
        {
          step: '02',
          title: 'Pipeline IA Unifié',
          tags: ['DL · Autoencoder', 'NLP + LSTM + XAI'],
        },
        {
          step: '03',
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
      ctaNext: 'Voir l’arbre des menaces',
      ctaDashboard: 'Ouvrir le Labo SOC',
    },
    slide3: {
      kicker: 'Axe 1 • Limites Classiques vs Défense IA',
      title: 'Arbre des Menaces & Comparatif Opérationnel',
      subtitle: 'Pourquoi les signatures fixes échouent face aux charges inédites.',
      treeRootLabel: 'Menaces Avancées',
      treeBranches: [
        {
          threat: 'Exploits Zero-Day',
          legacyGap: 'Signatures Statiques (Angle Mort)',
          aiFix: 'Autoencoder (Déviation)',
        },
        {
          threat: 'Malwares Polymorphes',
          legacyGap: 'Hachage SHA-256 Obsolète',
          aiFix: 'Analyse Comportementale DL',
        },
        {
          threat: 'Force Brute & LotL',
          legacyGap: 'Seuils Fixes (Faux Positifs)',
          aiFix: 'Entropie Temporelle + LSTM',
        },
      ],
      tableTitle: 'Comparaison : Règles Statiques vs SOC Amélioré par l’IA',
      tableHeaders: {
        dimension: 'Critère',
        legacy: 'Règles Statiques (Legacy)',
        ai: 'SOC Augmenté par l’IA (AEGIS)',
      },
      comparisonRows: [
        {
          dimension: 'Couverture Zero-Day / Polymorphe',
          legacy: '~12 % (Signatures)',
          ai: '94,6 % (Comportemental)',
        },
        {
          dimension: 'Latence d’investigation',
          legacy: 'Heures (19,4 h / 4,5 h)',
          ai: 'Secondes (1,8 s / 180 ms)',
        },
        {
          dimension: 'Bruit de faux positifs',
          legacy: 'Élevé (68 % – 74 %)',
          ai: 'Filtré (4,2 % · -93 %)',
        },
        {
          dimension: 'Adaptabilité',
          legacy: 'Mise à jour manuelle',
          ai: 'Apprentissage continu',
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
      stages: [
        {
          step: '01',
          name: 'Journaux & Télémétrie',
          subNodes: ['Parsing NLP', 'Entropie Temporelle'],
          formula: 'H(Δt) = -Σ p(Δtᵢ)·log₂ p(Δtᵢ)',
          inputTag: 'auth.log · auditd',
          outputTag: 'Vecteurs encodés',
          latency: '1,2 ms',
        },
        {
          step: '02',
          name: 'Deep Learning (Autoencoder)',
          subNodes: ['Anomalies Zero-Day', 'Malware Comportemental'],
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          inputTag: 'Vecteurs encodés',
          outputTag: 'Score MSE',
          latency: '6,8 ms',
        },
        {
          step: '03',
          name: 'Modèle Séquentiel (LSTM)',
          subNodes: ['Corrélation Temporelle', 'Chaîne d’Attaque'],
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          inputTag: 'Événements ordonnés',
          outputTag: 'Séquence MITRE',
          latency: '9,4 ms',
        },
        {
          step: '04',
          name: 'Explicabilité (XAI / SHAP)',
          subNodes: ['Barres d’Attribution', 'Preuve Analyste'],
          formula: 'f(x) = φ₀ + Σ φᵢ (attribution)',
          inputTag: 'Score & Séquence',
          outputTag: 'Poids φᵢ lisibles',
          latency: '11,0 ms',
        },
      ],
      shapVisualTitle: 'Attribution XAI / SHAP',
      shapVisualSubtitle: 'Signaux explicatifs dominants',
      shapExampleDrivers: [
        { feature: 'polymorphic_elf_entropy', weight: 0.43, tag: '7,84 bits/B' },
        { feature: 'exec_from_tmp_hidden', weight: 0.31, tag: '/tmp/.sysd/' },
        { feature: 'c2_tls_beacon', weight: 0.22, tag: ':8443 C2' },
      ],
    },
    slide5: {
      kicker: 'Axe 3 • Orchestration & Contrôle Humain',
      title: 'Routeur Décisionnel SOAR & HITL',
      subtitle: 'Arbitrage dynamique entre automatisation rapide et validation humaine.',
      definitions: [
        {
          acronym: 'SOAR',
          fullName: 'SOAR (Security Orchestration, Automation, and Response)',
        },
        {
          acronym: 'HITL',
          fullName: 'HITL (Human-in-the-Loop)',
        },
      ],
      inputNodeLabel: 'Score de Menace Priorisé',
      inputNodeTag: 'Vérifié par XAI / SHAP',
      gateQuestion: 'Impact & Confiance ?',
      soarBranch: {
        condition: 'Confiance Élevée · Risque Faible',
        action: 'Auto-Confinement SOAR',
        examples: ['Bloquer IP Brute-Force', 'Isoler Hôte Compromis'],
        command: 'iptables -I INPUT -s 185.220.101.47 -j DROP',
        latency: '< 200 ms',
      },
      hitlBranch: {
        condition: 'Ambigu · Actif Critique',
        gate: 'Porte d’Approbation Analyste (HITL)',
        examples: ['Connexion Admin Inhabituelle', 'Isolation Serveur Critique'],
        outcomes: ['Exécuter', 'Rejeter'],
        command: 'usermod -L svc_ml && quarantine prod-ai-01',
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
      kicker: 'Axe 4 • Risques Adversariaux & Gouvernance',
      title: 'Matrice Risques vs Garde-Fous',
      subtitle: 'Réduire la charge analyste tout en préservant la responsabilité humaine.',
      riskHeader: 'Risque / Menace',
      safeguardHeader: 'Garde-Fou / Défense',
      matrixRows: [
        {
          id: '01',
          riskTitle: 'IA Offensive (Usage Dual)',
          riskTag: 'Attaques adaptatives',
          safeguardTitle: 'Défense Comportementale Adaptative',
          safeguardTag: 'Autoencoder + LSTM',
        },
        {
          id: '02',
          riskTitle: 'Empoisonnement & Évasion',
          riskTag: 'Altération de seuil τ',
          safeguardTitle: 'Intégrité Modèle & Audit XAI/SHAP',
          safeguardTag: 'Signature HMAC + PSI',
        },
        {
          id: '03',
          riskTitle: 'Prompt Injection (Entrées Texte/Agent)',
          riskTag: 'Distinct de la télémétrie',
          safeguardTitle: 'Assainissement & Isolation Télémétrie',
          safeguardTag: 'Cloisonnement NLP',
        },
        {
          id: '04',
          riskTitle: 'Surveillance & Vie Privée',
          riskTag: 'Exposition PII',
          safeguardTitle: 'Minimisation & Responsabilité HITL',
          safeguardTag: 'Pseudonymisation + Audit',
        },
      ],
      anchorPill: 'L’IA filtre le bruit · L’humain garde l’autorité',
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
        eventsSub: 'auth.log · auditd · eBPF',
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
        subtitle: 'Sélectionnez une sonde pour inspecter ses poids SHAP',
        probeCounterUnit: 'Sondes Labo',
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
      professorName: 'Mr. Safa',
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
          title: 'Legacy Limits',
          tags: ['Zero-Day', 'Polymorphic Malware'],
        },
        {
          step: '02',
          title: 'Unified AI Pipeline',
          tags: ['DL + NLP', 'LSTM + XAI'],
        },
        {
          step: '03',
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
      ctaNext: 'Inspect Threat Tree',
      ctaDashboard: 'Open Live SOC Lab',
    },
    slide3: {
      kicker: 'Axis 1 • Legacy Limits vs. Behavioral AI',
      title: 'Threat Tree & Numeric Comparison',
      subtitle: 'Static signatures fail where behavioral Deep Learning adapts.',
      treeRootLabel: 'Advanced Threats',
      treeBranches: [
        {
          threat: 'Zero-Day Exploits',
          legacyGap: 'Static Signatures (Blind Spot)',
          aiFix: 'Autoencoder Deviation',
        },
        {
          threat: 'Polymorphic Malware',
          legacyGap: 'Hash Blocklists Obsolete',
          aiFix: 'DL Behavioral Detection',
        },
        {
          threat: 'Brute-Force & LotL',
          legacyGap: 'Fixed Rules (High Noise)',
          aiFix: 'Temporal Entropy + LSTM',
        },
      ],
      tableTitle: 'Comparison: Legacy Static Rules vs. AI-Enhanced SOC',
      tableHeaders: {
        dimension: 'Dimension',
        legacy: 'Legacy Static Rules',
        ai: 'AI-Enhanced SOC (AEGIS)',
      },
      comparisonRows: [
        {
          dimension: 'Zero-Day / Polymorphic Coverage',
          legacy: '~12% (Signatures)',
          ai: '94.6% (Behavioral)',
        },
        {
          dimension: 'Investigation Latency',
          legacy: 'Hours (19.4h / 4.5h)',
          ai: 'Seconds (1.8s / 180ms)',
        },
        {
          dimension: 'False-Positive Noise',
          legacy: 'High (68% – 74%)',
          ai: 'Filtered (4.2% · -93%)',
        },
        {
          dimension: 'Adaptability',
          legacy: 'Manual Rules',
          ai: 'Continuous Learning',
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
      stages: [
        {
          step: '01',
          name: 'Logs & Telemetry',
          subNodes: ['NLP Parsing', 'Temporal Entropy'],
          formula: 'H(Δt) = -Σ p(Δtᵢ)·log₂ p(Δtᵢ)',
          inputTag: 'auth.log · auditd',
          outputTag: 'Encoded Vectors',
          latency: '1.2 ms',
        },
        {
          step: '02',
          name: 'Deep Learning (Autoencoder)',
          subNodes: ['Anomaly Detection', 'Behavioral Malware'],
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          inputTag: 'Encoded Vectors',
          outputTag: 'MSE Score',
          latency: '6.8 ms',
        },
        {
          step: '03',
          name: 'Sequential Model (LSTM)',
          subNodes: ['Temporal Order', 'Attack Chain Correlation'],
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          inputTag: 'Ordered Events',
          outputTag: 'MITRE Chain',
          latency: '9.4 ms',
        },
        {
          step: '04',
          name: 'Explainability (XAI / SHAP)',
          subNodes: ['Feature Attribution', 'Analyst Proof'],
          formula: 'f(x) = φ₀ + Σ φᵢ (attribution)',
          inputTag: 'Score & Chain',
          outputTag: 'SHAP Weights φᵢ',
          latency: '11.0 ms',
        },
      ],
      shapVisualTitle: 'XAI / SHAP Attribution',
      shapVisualSubtitle: 'Top contributing risk signals',
      shapExampleDrivers: [
        { feature: 'polymorphic_elf_entropy', weight: 0.43, tag: '7.84 bits/B' },
        { feature: 'exec_from_tmp_hidden', weight: 0.31, tag: '/tmp/.sysd/' },
        { feature: 'c2_tls_beacon', weight: 0.22, tag: ':8443 C2' },
      ],
    },
    slide5: {
      kicker: 'Axis 3 • Response & Governance Router',
      title: 'SOAR & HITL Decision Flowchart',
      subtitle: 'Balancing automated containment speed against critical human control.',
      definitions: [
        {
          acronym: 'SOAR',
          fullName: 'SOAR (Security Orchestration, Automation, and Response)',
        },
        {
          acronym: 'HITL',
          fullName: 'HITL (Human-in-the-Loop)',
        },
      ],
      inputNodeLabel: 'Prioritized Threat Score',
      inputNodeTag: 'XAI Verified',
      gateQuestion: 'Impact & Confidence Level?',
      soarBranch: {
        condition: 'High Confidence · Low Systemic Risk',
        action: 'SOAR Auto-Containment',
        examples: ['Block Brute-Force IP', 'Isolate Compromised Host'],
        command: 'iptables -I INPUT -s 185.220.101.47 -j DROP',
        latency: '< 200 ms',
      },
      hitlBranch: {
        condition: 'Ambiguous · Critical Asset',
        gate: 'Analyst Approval Gate (HITL)',
        examples: ['Unusual Admin Login', 'Critical Server Isolation'],
        outcomes: ['Execute', 'Reject'],
        command: 'usermod -L svc_ml && quarantine prod-ai-01',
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
      kicker: 'Axis 4 • Adversarial Risks & Governance',
      title: 'Threat vs. Safeguard Matrix',
      subtitle: 'Reducing analyst fatigue while keeping human accountability intact.',
      riskHeader: 'Risk / Threat',
      safeguardHeader: 'Safeguard / Defense',
      matrixRows: [
        {
          id: '01',
          riskTitle: 'Offensive AI (Dual-Use)',
          riskTag: 'Adaptive exploits',
          safeguardTitle: 'Adaptive Behavioral Defense',
          safeguardTag: 'Autoencoder + LSTM',
        },
        {
          id: '02',
          riskTitle: 'Data Poisoning & Evasion',
          riskTag: 'Threshold τ shift',
          safeguardTitle: 'Model Integrity & XAI/SHAP Audit',
          safeguardTag: 'HMAC Log Sig + PSI',
        },
        {
          id: '03',
          riskTitle: 'Prompt Injection (Text/Agent Inputs)',
          riskTag: 'Distinct from telemetry',
          safeguardTitle: 'Input Sanitization & Telemetry Isolation',
          safeguardTag: 'NLP Boundary Gate',
        },
        {
          id: '04',
          riskTitle: 'Surveillance & Privacy Risk',
          riskTag: 'PII exposure',
          safeguardTitle: 'Data Minimization & HITL Accountability',
          safeguardTag: 'Pseudonymization + Audit',
        },
      ],
      anchorPill: 'AI Filters Noise · Human Retains Authority',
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
        eventsSub: 'auth.log · auditd · eBPF',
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
        subtitle: 'Click any probe to inspect live SHAP attributions',
        probeCounterUnit: 'Lab Probes',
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
      professorName: 'مستر صافا',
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
          title: 'القيود التقليدية',
          tags: ['Zero-Day', 'برمجيات متعددة الأشكال'],
        },
        {
          step: '02',
          title: 'خط معالجة AI موحد',
          tags: ['DL + NLP', 'LSTM + XAI'],
        },
        {
          step: '03',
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
      ctaNext: 'استعراض شجرة التهديدات',
      ctaDashboard: 'فتح مختبر SOC',
    },
    slide3: {
      kicker: 'المحور 1 • حدود التواقيع الثابتة مقابل الذكاء',
      title: 'شجرة التهديدات والجدول المقارن',
      subtitle: 'تفشل التواقيع الثابتة حيث يتفوق التعلم العميق السلوكي.',
      treeRootLabel: 'التهديدات المتقدمة',
      treeBranches: [
        {
          threat: 'هجمات اليوم الصفر',
          legacyGap: 'التواقيع الثابتة (نقطة عمياء)',
          aiFix: 'Autoencoder (رصد الانحراف)',
        },
        {
          threat: 'برمجيات متعددة الأشكال',
          legacyGap: 'بصمات SHA-256 عاجزة',
          aiFix: 'كشف سلوكي بالذكاء',
        },
        {
          threat: 'القوة الغاشمة و LotL',
          legacyGap: 'عتبات ثابتة (إنذارات كاذبة)',
          aiFix: 'الإنتروبيا الزمنية + LSTM',
        },
      ],
      tableTitle: 'مقارنة: القواعد الثابتة مقابل SOC المعزز بالذكاء',
      tableHeaders: {
        dimension: 'المعيار',
        legacy: 'القواعد الثابتة (التقليدي)',
        ai: 'SOC المعزز بالذكاء (AEGIS)',
      },
      comparisonRows: [
        {
          dimension: 'تغطية Zero-Day / متعدد الأشكال',
          legacy: '~12% (تواقيع)',
          ai: '94.6% (سلوكي)',
        },
        {
          dimension: 'زمن التحقيق والاستجابة',
          legacy: 'ساعات (19.4h / 4.5h)',
          ai: 'ثوانٍ (1.8s / 180ms)',
        },
        {
          dimension: 'ضوضاء الإنذارات الكاذبة',
          legacy: 'مرتفعة (68% – 74%)',
          ai: 'مصفّاة (4.2% · -93%)',
        },
        {
          dimension: 'القدرة على التكيف',
          legacy: 'تحديث يدوي',
          ai: 'تعلم مستمر',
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
      stages: [
        {
          step: '01',
          name: 'السجلات والقياس',
          subNodes: ['تحليل NLP', 'الإنتروبيا الزمنية'],
          formula: 'H(Δt) = -Σ p(Δtᵢ)·log₂ p(Δtᵢ)',
          inputTag: 'auth.log · auditd',
          outputTag: 'متجهات مرمّزة',
          latency: '1.2 ms',
        },
        {
          step: '02',
          name: 'التعلم العميق (Autoencoder)',
          subNodes: ['شذوذ Zero-Day', 'سلوك البرمجيات'],
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          inputTag: 'متجهات مرمّزة',
          outputTag: 'درجة MSE',
          latency: '6.8 ms',
        },
        {
          step: '03',
          name: 'النموذج التسلسلي (LSTM)',
          subNodes: ['الربط الزمني', 'سلسلة الهجوم'],
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          inputTag: 'أحداث متتابعة',
          outputTag: 'مسار MITRE',
          latency: '9.4 ms',
        },
        {
          step: '04',
          name: 'التفسير (XAI / SHAP)',
          subNodes: ['أوزان الخصائص', 'دليل المحلل'],
          formula: 'f(x) = φ₀ + Σ φᵢ (attribution)',
          inputTag: 'الدرجة والتسلسل',
          outputTag: 'أوزان φᵢ واضحة',
          latency: '11.0 ms',
        },
      ],
      shapVisualTitle: 'إسناد XAI / SHAP',
      shapVisualSubtitle: 'أبرز الإشارات المسببة للخطر',
      shapExampleDrivers: [
        { feature: 'polymorphic_elf_entropy', weight: 0.43, tag: '7.84 bits/B' },
        { feature: 'exec_from_tmp_hidden', weight: 0.31, tag: '/tmp/.sysd/' },
        { feature: 'c2_tls_beacon', weight: 0.22, tag: ':8443 C2' },
      ],
    },
    slide5: {
      kicker: 'المحور 3 • الاستجابة والحوكمة',
      title: 'موجّه القرار SOAR مقابل HITL',
      subtitle: 'توازن دقيق بين سرعة الاحتواء الآلي والرقابة البشرية.',
      definitions: [
        {
          acronym: 'SOAR',
          fullName: 'SOAR (Security Orchestration, Automation, and Response)',
        },
        {
          acronym: 'HITL',
          fullName: 'HITL (Human-in-the-Loop)',
        },
      ],
      inputNodeLabel: 'درجة تهديد ذات أولوية',
      inputNodeTag: 'موثقة بـ XAI / SHAP',
      gateQuestion: 'مستوى التأثير والثقة؟',
      soarBranch: {
        condition: 'ثقة عالية · خطر نظامي منخفض',
        action: 'احتواء تلقائي SOAR',
        examples: ['حظر IP القوة الغاشمة', 'عزل مضيف مخترق'],
        command: 'iptables -I INPUT -s 185.220.101.47 -j DROP',
        latency: '< 200 ms',
      },
      hitlBranch: {
        condition: 'ملتبس · أصل حرج',
        gate: 'بوابة موافقة المحلل (HITL)',
        examples: ['دخول إداري غير معتاد', 'عزل خادم حرج'],
        outcomes: ['تنفيذ', 'رفض'],
        command: 'usermod -L svc_ml && quarantine prod-ai-01',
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
      kicker: 'المحور 4 • المخاطر العدائية والحوكمة',
      title: 'مصفوفة المخاطر والضمانات',
      subtitle: 'تقليص إرهاق المحلل مع إبقاء القرار والسلطة بيد الإنسان.',
      riskHeader: 'الخطر / التهديد',
      safeguardHeader: 'الضمان / الحماية',
      matrixRows: [
        {
          id: '01',
          riskTitle: 'الذكاء الهجومي (الاستخدام المزدوج)',
          riskTag: 'هجمات متكيفة',
          safeguardTitle: 'دفاع سلوكي متكيف',
          safeguardTag: 'Autoencoder + LSTM',
        },
        {
          id: '02',
          riskTitle: 'تسميم البيانات والتهرب',
          riskTag: 'إزاحة العتبة τ',
          safeguardTitle: 'سلامة النموذج وتدقيق XAI/SHAP',
          safeguardTag: 'توقيع HMAC + PSI',
        },
        {
          id: '03',
          riskTitle: 'حقن الأوامر النصية (Prompt Injection)',
          riskTag: 'منفصل عن القياس الرقمي',
          safeguardTitle: 'تعقيم المدخلات وعزل القياسات',
          safeguardTag: 'حاجز NLP',
        },
        {
          id: '04',
          riskTitle: 'مخاطر المراقبة والخصوصية',
          riskTag: 'انكشاف البيانات PII',
          safeguardTitle: 'تقليص البيانات ومساءلة HITL',
          safeguardTag: 'تعمية + سجل تدقيق',
        },
      ],
      anchorPill: 'الذكاء يصفي الضوضاء · والإنسان يحتفظ بالقرار',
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
        eventsSub: 'auth.log · auditd · eBPF',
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
        subtitle: 'انقر على أي مجسّ لعرض أوزان SHAP الخاصة به',
        probeCounterUnit: 'مجساً مخبرياً',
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
