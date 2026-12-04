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
    problematiqueLabel: string;
    problematiqueText: string;
    startDeckBtn: string;
    openSocBtn: string;
    archStackTitle: string;
    archStackSubtitle: string;
    archLayers: Array<{
      layer: string;
      title: string;
      detail: string;
      metricValue: string;
      metricLabel: string;
    }>;
  };
  slide2: {
    kicker: string;
    title: string;
    subtitle: string;
    whyLabel: string;
    whyText: string;
    goalLabel: string;
    goalText: string;
    timelineTitle: string;
    horizonLabel: string;
    stages: Array<{
      stage: string;
      tag: string;
      title: string;
      desc: string;
      metric: string;
    }>;
    ctaNext: string;
    ctaDashboard: string;
  };
  slide3: {
    kicker: string;
    title: string;
    subtitle: string;
    compareAriaLabel: string;
    modeLegacy: string;
    modeAi: string;
    metrics: Array<{
      label: string;
      legacyValue: string;
      aiValue: string;
      delta: string;
    }>;
    vectorsTitle: string;
    tableHeaders: {
      id: string;
      vector: string;
      legacy: string;
      ai: string;
    };
    vectors: Array<{
      code: string;
      name: string;
      legacyGap: string;
      aiAdvantage: string;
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
      model: string;
      formula: string;
      detail: string;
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
    xaiNoteTitle: string;
    xaiNoteBody: string;
  };
  slide5: {
    kicker: string;
    title: string;
    subtitle: string;
    definitions: Array<{
      acronym: string;
      fullName: string;
      role: string;
    }>;
    loopTitle: string;
    loopSteps: Array<{
      phase: string;
      title: string;
      detail: string;
    }>;
    policyTitle: string;
    policyBadge: string;
    tiers: Array<{
      tier: string;
      confidence: string;
      blastRadius: string;
      mode: string;
      example: string;
      command: string;
    }>;
  };
  slide6: {
    kicker: string;
    title: string;
    subtitle: string;
    expandBtn: string;
  };
  slide7: {
    kicker: string;
    title: string;
    subtitle: string;
    topTierLabel: string;
    attackSurfaceLabel: string;
    countermeasureLabel: string;
    topRisks: Array<{
      id: string;
      category: string;
      title: string;
      riskLevel: string;
      threat: string;
      distinctionNote: string;
      defense: string;
    }>;
    foundationLabel: string;
    foundationTitle: string;
    foundationSubtitle: string;
    foundationPillars: Array<{
      title: string;
      badge: string;
      desc: string;
    }>;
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
        auth: string;
        network: string;
        process: string;
        integrity: string;
        ai_sec: string;
        cloud: string;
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
      course: 'Module : Technologies émergentes',
      professorLabel: 'Encadré par',
      professorName: 'M. Safa',
      teamMembers: ['Saoula Youcef Abderrazak', 'Hallali IzzeDdine', 'Boughna Samir'],
      presentationTitle: 'Systèmes de cybersécurité améliorés par l’IA',
      presentationSubtitle:
        'Détection comportementale temps réel, explicabilité SHAP (XAI) et réponse SOAR encadrée par HITL.',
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
      { id: 1, shortTitle: 'Titre & Contexte' },
      { id: 2, shortTitle: 'Objectif & Feuille de Route' },
      { id: 3, shortTitle: 'Limites & Tableau Comparatif' },
      { id: 4, shortTitle: 'Pipeline Unifié IA & XAI' },
      { id: 5, shortTitle: 'SOAR & Supervision HITL' },
      { id: 6, shortTitle: 'Labo AI-SOC en Direct' },
      { id: 7, shortTitle: 'Défis & Gouvernance' },
    ],
    slide1: {
      kicker: 'Sujet 2 • Master 1 Intelligence Artificielle',
      title: 'Systèmes de cybersécurité améliorés par l’IA',
      subtitle:
        'Détection comportementale en temps réel (Zero-Day & malwares polymorphes), couche explicable XAI (SHAP) et réponse automatisée SOAR gouvernée par HITL.',
      teamLabel: 'Équipe',
      problematiqueLabel: 'Problématique',
      problematiqueText:
        'Comment détecter les attaques Zero-Day et réduire ~70 % de faux positifs des SOC statiques tout en gardant le contrôle humain sur les décisions critiques ?',
      startDeckBtn: 'Explorer la présentation',
      openSocBtn: 'Ouvrir le Labo SOC',
      archStackTitle: 'Architecture unifiée en 3 couches',
      archStackSubtitle: 'Télémétrie temps réel · Ubuntu 24.04 LTS',
      archLayers: [
        {
          layer: 'C1',
          title: 'Télémétrie & Journaux',
          detail: 'Flux auth.log, auditd & sondes noyau eBPF',
          metricValue: '1,2 ms',
          metricLabel: 'ingestion',
        },
        {
          layer: 'C2',
          title: 'IA Comportementale + XAI (SHAP)',
          detail: 'Autoencoder (MSE > τ), LSTM & attribution SHAP',
          metricValue: 'τ = 0,720',
          metricLabel: 'seuil',
        },
        {
          layer: 'C3',
          title: 'Réponse SOAR + HITL',
          detail: 'Confinement gradué sous validation humaine',
          metricValue: '< 200 ms',
          metricLabel: 'action',
        },
      ],
    },
    slide2: {
      kicker: 'Objectif & Trajectoire • Sujet 2',
      title: 'Pourquoi l’IA & Feuille de Route',
      subtitle:
        'Passer d’un tri manuel saturé d’alertes à une défense comportementale rapide, explicable et maîtrisée.',
      whyLabel: 'Constat initial',
      whyText:
        'Les règles statiques laissent passer les charges polymorphes et saturent les analystes de faux positifs.',
      goalLabel: 'Objectif clé',
      goalText:
        'Détecter les menaces Zero-Day en temps réel, réduire la fatigue d’alerte et encadrer l’automatisation par HITL.',
      timelineTitle: 'Évolution stratégique en 3 horizons',
      horizonLabel: 'Horizon',
      stages: [
        {
          stage: 'Phase 01',
          tag: 'SOC Augmenté',
          title: 'Filtrage & Vitesse IA',
          desc: 'Réduction massive des faux positifs et compression du confinement de plusieurs heures à quelques millisecondes.',
          metric: '4,5 h → 180 ms',
        },
        {
          stage: 'Phase 02',
          tag: 'Symétrie IA',
          title: 'Contrer l’IA par l’IA',
          desc: 'Face aux logiciels générés par IA et aux attaques automatisées, la défense à vitesse machine devient indispensable.',
          metric: 'Défense temps réel',
        },
        {
          stage: 'Phase 03',
          tag: 'Prochaine Étape',
          title: 'SOC Agentique & Résilience',
          desc: 'Apprentissage fédéré inter-sites, sondes eBPF légères et télémétrie signée résistante au post-quantique.',
          metric: 'Fédéré + PQC',
        },
      ],
      ctaNext: 'Voir les limites & comparatif',
      ctaDashboard: 'Accéder au Labo SOC',
    },
    slide3: {
      kicker: 'Analyse Comparative • Limites des SOC Traditionnels',
      title: 'Limites Classiques, Zero-Day & Tableau Comparatif',
      subtitle:
        'Les SIEM/IDS basés sur des signatures fixes échouent face aux malwares polymorphes et aux attaques inédites (Zero-Day).',
      compareAriaLabel: 'Mode de comparaison SOC',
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
          delta: 'Confinement SOAR',
        },
        {
          label: 'Couverture Zero-Day',
          legacyValue: '~12 %',
          aiValue: '94,6 %',
          delta: 'Ligne de base comportementale',
        },
      ],
      vectorsTitle: 'Vecteurs avancés : Signatures Statiques vs Défense IA',
      tableHeaders: {
        id: 'ID',
        vector: 'Vecteur de menace',
        legacy: 'SOC Traditionnel (Règles & Signatures)',
        ai: 'SOC Augmenté par l’IA (AEGIS)',
      },
      vectors: [
        {
          code: 'T1027',
          name: 'Zero-Day & Malwares Polymorphes',
          legacyGap: 'Les empreintes SHA-256 et règles YARA échouent sur toute charge mutée ou inédite.',
          aiAdvantage: 'Autoencoder + Isolation Forest repèrent la déviation comportementale (L(x, x̂) > τ).',
        },
        {
          code: 'T1110',
          name: 'Force Brute SSH & Bourrage d’Identifiants',
          legacyGap: 'Les seuils fixes sont contournés par des sondes lentes distribuées et créent des faux positifs.',
          aiAdvantage: 'L’entropie temporelle isole la cadence des robots de la variabilité humaine.',
        },
        {
          code: 'T1059',
          name: 'Living-off-the-Land (LotL) & Scripts',
          legacyGap: 'L’usage légitime de curl, bash ou systemd génère peu d’alertes isolées.',
          aiAdvantage: 'Corrélation séquentielle LSTM sur les chaînes d’appels parent-enfant.',
        },
      ],
    },
    slide4: {
      kicker: 'Pipeline Unifié • Détection & Explicabilité',
      title: 'Pipeline Unifié IA & XAI (SHAP)',
      subtitle:
        'Quatre étapes couplées dans une chaîne unique — des journaux bruts jusqu’à l’attribution explicable en moins de 30 ms.',
      pipelineTitle: 'Flux unifié de bout en bout (sélectionnez une étape)',
      budgetLabel: 'Latence totale du pipeline',
      budgetSla: '28,4 ms < 50 ms SLA',
      stages: [
        {
          step: '01',
          name: 'Journaux & Entropie Temporelle',
          model: 'Parseur Syslog / Auditd + Fenêtres',
          formula: 'H(Δt) = -Σ p(Δtᵢ)·log₂ p(Δtᵢ)',
          detail:
            'Normalise les journaux et mesure la régularité temporelle des événements pour distinguer les automates du trafic humain.',
          outputTag: 'Signaux encodés',
          latency: '1,2 ms',
        },
        {
          step: '02',
          name: 'Détection Non Supervisée & Zero-Day',
          model: 'Autoencoder + Isolation Forest',
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          detail:
            'Entraîné sur le trafic nominal : l’erreur de reconstruction signale toute déviation structurelle inconnue (Zero-Day / polymorphe).',
          outputTag: 'Score d’anomalie',
          latency: '6,8 ms',
        },
        {
          step: '03',
          name: 'Corrélation Séquentielle',
          model: 'Encodeur Séquentiel LSTM',
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          detail:
            'Relie l’ordre temporel des signaux faibles (échecs SSH → session → charge en /tmp → canal C2) en une séquence cohérente.',
          outputTag: 'Chaîne d’attaque',
          latency: '9,4 ms',
        },
        {
          step: '04',
          name: 'Explicabilité (XAI & SHAP)',
          model: 'Couche XAI · Attribution SHAP',
          formula: 'f(x) = φ₀ + Σ φᵢ (attribution)',
          detail:
            'Quantifie la contribution de chaque variable à la hausse du score d’anomalie pour offrir une justification lisible à l’analyste.',
          outputTag: 'Preuve auditable',
          latency: '11,0 ms',
        },
      ],
      shapVisualTitle: 'Exemple d’attribution SHAP (pourquoi le score a augmenté)',
      shapVisualSubtitle: 'Contributions positives au score d’anomalie',
      shapExampleDrivers: [
        { feature: 'polymorphic_elf_entropy', weight: 0.43, tag: '7,84 bits/B' },
        { feature: 'exec_from_tmp_hidden', weight: 0.31, tag: '/tmp/.sysd/' },
        { feature: 'outbound_c2_tls_beacon', weight: 0.22, tag: ':8443 C2' },
      ],
      xaiNoteTitle: 'Confiance & Auditabilité',
      xaiNoteBody:
        'XAI et SHAP expliquent chaque alerte par des preuves techniques concrètes avant toute action de confinement.',
    },
    slide5: {
      kicker: 'Gouvernance de Réponse • Vitesse & Contrôle Humain',
      title: 'SOAR & Supervision HITL',
      subtitle:
        'Unifier l’exécution rapide de SOAR (Security Orchestration, Automation, and Response) et la validation HITL (Human-in-the-Loop).',
      definitions: [
        {
          acronym: 'SOAR',
          fullName: 'SOAR (Security Orchestration, Automation, and Response)',
          role: 'Automatise les actions de confinement rapides et sûres (blocage IP, arrêt de processus isolé) en millisecondes.',
        },
        {
          acronym: 'HITL',
          fullName: 'HITL (Human-in-the-Loop)',
          role: 'Maintient la validation humaine pour les cas sensibles ou ambigus : connexion administrateur suspecte ou isolation d’un serveur critique.',
        },
      ],
      loopTitle: 'Boucle décisionnelle OODA',
      loopSteps: [
        {
          phase: '01 · Observer',
          title: 'Télémétrie continue',
          detail: 'Flux auth.log, appels système eBPF et métriques réseau.',
        },
        {
          phase: '02 · Expliquer',
          title: 'Diagnostic XAI',
          detail: 'Score d’anomalie couplé aux variables SHAP dominantes.',
        },
        {
          phase: '03 · Arbitrer',
          title: 'Seuil d’impact',
          detail: 'Exécution SOAR rapide ou mise en attente HITL.',
        },
        {
          phase: '04 · Contenir',
          title: 'Action & Audit',
          detail: 'Remédiation réversible avec journalisation immuable.',
        },
      ],
      policyTitle: 'Arbre d’arbitrage : SOAR Automatique vs Porte HITL',
      policyBadge: 'Matrice d’impact',
      tiers: [
        {
          tier: 'Niveau 1 · Impact Faible',
          confidence: 'Confiance ≥ 0,92',
          blastRadius: 'IP externe non critique',
          mode: 'SOAR Automatique (< 200 ms)',
          example: 'Blocage immédiat d’une source externe de force brute SSH.',
          command: 'iptables -I INPUT -s 185.220.101.47 -j DROP',
        },
        {
          tier: 'Niveau 2 · Impact Modéré',
          confidence: 'Confiance 0,75 – 0,91',
          blastRadius: 'Binaire isolé en /tmp',
          mode: 'SOAR Automatique + Alerte',
          example: 'Arrêt de la charge polymorphe non signée et suppression du dossier caché.',
          command: 'kill -9 48219 && rm -rf /tmp/.sysd',
        },
        {
          tier: 'Niveau 3 · Sensible / Ambigu (HITL)',
          confidence: 'Enjeu Production Élevé',
          blastRadius: 'Connexion admin suspecte / Serveur critique',
          mode: 'Validation HITL Obligatoire',
          example: 'Vérifier une session administrateur suspecte ou isoler le serveur critique.',
          command: 'usermod -L svc_ml && quarantine prod-ai-tissemsilt-01',
        },
      ],
    },
    slide6: {
      kicker: 'Démonstration Live • Labo AI-SOC',
      title: 'Console Interactive AEGIS AI-SOC',
      subtitle:
        'Flux temps réel, attribution SHAP, matrice de 36 sondes, playbooks SOAR et file d’attente HITL en action.',
      expandBtn: 'Ouvrir le Labo SOC complet (/dashboard)',
    },
    slide7: {
      kicker: 'Défis Adversariaux & Gouvernance',
      title: 'Risques, Limites & Garde-Fous',
      subtitle:
        'L’IA réduit la fatigue d’alerte et accélère l’analyse sans jamais remplacer le jugement humain.',
      topTierLabel: 'Menaces émergentes → Contre-mesures dédiées',
      attackSurfaceLabel: 'Risque',
      countermeasureLabel: 'Défense',
      topRisks: [
        {
          id: 'R-01',
          category: 'Sécurité des modèles de télémétrie',
          title: 'Empoisonnement des Données & Évasion',
          riskLevel: 'Critique',
          threat:
            'Altération des journaux de base (Data Poisoning) ou perturbation calibrée des variables (Evasion) sous le seuil τ.',
          distinctionNote:
            'Distinct de l’injection de prompt (Prompt Injection), qui cible les LLM textuels plutôt que les modèles numériques.',
          defense:
            'Signature HMAC des journaux, surveillance de dérive PSI et entraînement adversarial.',
        },
        {
          id: 'R-02',
          category: 'Menace offensive',
          title: 'Cyberattaques Pilotées par l’IA',
          riskLevel: 'Élevé',
          threat:
            'Découverte automatisée de vulnérabilités et génération de malwares polymorphes adaptatifs.',
          distinctionNote:
            'Les signatures statiques deviennent obsolètes dès la première mutation de la charge.',
          defense:
            'Détection comportementale agnostique à la syntaxe (eBPF + Autoencoder + LSTM).',
        },
      ],
      foundationLabel: 'Socle de Gouvernance Humaine',
      foundationTitle: 'Supervision HITL & Transparence XAI / SHAP',
      foundationSubtitle:
        'Réduction de la charge analytique tout en préservant la responsabilité humaine.',
      foundationPillars: [
        {
          title: 'Validation HITL sur les actions critiques',
          badge: 'Décision humaine',
          desc: 'Toute action sensible (compte privilégié, isolation de serveur) exige l’approbation explicite de l’analyste.',
        },
        {
          title: 'Transparence XAI / SHAP',
          badge: 'Audit complet',
          desc: 'Chaque score expose ses variables déterminantes afin de vérifier l’alerte plutôt que subir une boîte noire.',
        },
      ],
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • Console Opérationnelle',
      headerSubtitle: 'Nœud surveillé : prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS • Noyau 6.8)',
      backToDeck: 'Voir la présentation',
      exportSnapshot: 'Exporter l’état JSON',
      exportedToast: 'Instantané forensique exporté (JSON)',
      scenarioTitle: 'Labo Télémétrie 36 Sondes • SSH Brute-Force, Polymorphe Zero-Day & C2',
      controls: {
        play: 'Démarrer',
        pause: 'Pause',
        replay: 'Rejouer',
        step: 'Pas suivant',
        reset: 'Réinitialiser',
        speed: 'Vitesse',
        injectAttack: 'Injecter Pic d’Attaque',
        scenariosLabel: 'Scénarios :',
        scenarios: {
          ssh_polymorphic: 'SSH + Charge Polymorphe',
          dns_c2: 'Tunnel DNS + Balise C2',
          priv_esc: 'Escalade de Privilèges',
        },
      },
      kpis: {
        anomalyScore: 'Score d’anomalie Autoencoder',
        anomalySub: 'Seuil critique τ = 0,720',
        eventsAnalyzed: 'Événements analysés',
        eventsSub: 'Flux /var/log/auth.log · auditd',
        activeThreats: 'Menaces actives non isolées',
        activeThreatsSubCont: 'Toutes les menaces actives sont confinées',
        activeThreatsSubWatch: 'MITRE T1110 / T1027 / T1055',
        mttr: 'Latence détection → action',
        mttrSubCont: 'Actions SOAR journalisées',
        mttrSubWatch: 'SLA d’inférence < 50 ms',
        modelThreshold: 'Seuil décisionnel τ',
      },
      terminal: {
        title: 'Flux Télémétrie Temps Réel',
        source: '/var/log/auth.log + auditd',
        liveBadge: 'FLUX ACTIF',
        pausedBadge: 'EN PAUSE',
        completedBadge: 'TERMINÉ',
        completedNotice: 'Scénario terminé proprement — flux arrêté sans boucle infinie.',
        waiting: 'En attente de télémétrie… Lancez la simulation.',
        linesUnit: 'lignes',
      },
      xai: {
        title: 'Moteur d’Inférence & XAI (SHAP)',
        subtitle: 'Reconstruction Autoencoder + Attribution locale SHAP',
        autoencoderLabel: 'Erreur de reconstruction (MSE normalisée)',
        thresholdLabel: 'Seuil τ',
        sparklineLabel: 'Trajectoire MSE',
        classificationLabel: 'État comportemental',
        mitreLabel: 'Techniques MITRE ATT&CK',
        shapTitle: 'Attribution SHAP (Contribution au score)',
        reasoningTitle: 'Synthèse forensique pour l’analyste',
        normalState: 'Comportement Nominal',
        suspiciousState: 'Anomalie Détectée',
        criticalState: 'Menace Active Critique',
        containedState: 'Confiné / Isolé',
        severityBadgePrefix: 'Sévérité initiale',
        fallbackDiagnostic:
          'Système nominal. L’Autoencoder analyse les journaux entrants en temps réel.',
      },
      soar: {
        title: 'Orchestration SOAR & File HITL',
        governanceAriaLabel: 'Mode de gouvernance SOAR',
        modeAuto: 'SOAR Autonome',
        modeHitl: 'HITL',
        statusIdle: 'Surveillance active — aucune action en attente.',
        statusPending: 'Éléments HITL en attente de décision de l’analyste.',
        statusExecuting: 'Exécution du confinement SOAR en cours…',
        statusContained: 'Menaces ciblées confinées et isolées avec journal d’audit.',
        queueTitle: 'File d’attente HITL',
        queueEmpty: 'Aucune validation HITL en attente.',
        pendingBadge: 'en attente',
        hitlGateTag: 'HITL Requis',
        soarAutoTag: 'SOAR Prêt',
        approveBtn: 'Approuver',
        dismissBtn: 'Ignorer',
        executeManualBtn: 'Exécuter SOAR',
        playbookLabel: 'Playbook SOAR sélectionné',
        targetLabel: 'Cibles identifiées',
        auditLogTitle: 'Journal d’audit SOAR / HITL',
        dismissAuditMsg: 'Alerte classée comme faux positif par l’analyste',
        approvedOutcome: 'Confiné / Isolé',
        dismissedOutcome: 'Ignoré',
      },
      matrix: {
        title: 'Matrice de Télémétrie SOC (36 Sondes)',
        subtitle: 'Cliquez sur une sonde pour inspecter ses poids SHAP dans le moteur XAI',
        searchPlaceholder: 'Filtrer par ID, sonde, cible ou MITRE…',
        resetFilters: 'Réinitialiser',
        filters: {
          all: 'Toutes',
          activeThreat: 'Menaces Actives',
          contained: 'Confinées / Isolées',
          watch: 'Surveillance',
          nominal: 'Nominales',
        },
        domains: {
          all: 'Tous Domaines',
          auth: 'Auth & Identité',
          network: 'Réseau & Périmètre',
          process: 'Processus & Syscalls',
          integrity: 'Intégrité Noyau',
          ai_sec: 'Sécurité de l’IA',
          cloud: 'Conteneurs & Cloud',
        },
        columns: {
          id: 'ID',
          domain: 'Domaine',
          probe: 'Sonde de Sécurité',
          target: 'Cible / Port',
          severity: 'Sévérité',
          score: 'Score AE',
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
        emptyState: 'Aucune sonde ne correspond aux filtres sélectionnés.',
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
      course: 'Course: Emerging Technologies',
      professorLabel: 'Supervised by',
      professorName: 'Mr. Safa',
      teamMembers: ['Saoula Youcef Abderrazak', 'Hallali IzzeDdine', 'Boughna Samir'],
      presentationTitle: 'AI-Enhanced Cybersecurity Systems',
      presentationSubtitle:
        'Real-time behavioral detection, SHAP explainability (XAI), and SOAR response governed by HITL.',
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
      { id: 1, shortTitle: 'Title & Context' },
      { id: 2, shortTitle: 'Goal & Strategic Roadmap' },
      { id: 3, shortTitle: 'Legacy Limits & Comparison' },
      { id: 4, shortTitle: 'Unified AI & XAI Pipeline' },
      { id: 5, shortTitle: 'SOAR & HITL Governance' },
      { id: 6, shortTitle: 'Live AI-SOC Lab' },
      { id: 7, shortTitle: 'Challenges & Governance' },
    ],
    slide1: {
      kicker: 'Topic 2 • Master 1 Artificial Intelligence',
      title: 'AI-Enhanced Cybersecurity Systems',
      subtitle:
        'Real-time behavioral detection (Zero-Day & polymorphic malware), XAI explainability (SHAP), and automated SOAR containment under HITL oversight.',
      teamLabel: 'Team',
      problematiqueLabel: 'Core Research Question',
      problematiqueText:
        'How can we catch Zero-Day threats and eliminate ~70% false-positive alert fatigue in static SOCs while preserving human authority over critical actions?',
      startDeckBtn: 'Explore Presentation',
      openSocBtn: 'Launch SOC Lab',
      archStackTitle: '3-Layer Unified Architecture',
      archStackSubtitle: 'Real-time Telemetry · Ubuntu 24.04 LTS',
      archLayers: [
        {
          layer: 'L1',
          title: 'Telemetry & Logs',
          detail: 'Live auth.log, auditd & eBPF kernel probes',
          metricValue: '1.2 ms',
          metricLabel: 'ingest',
        },
        {
          layer: 'L2',
          title: 'Behavioral AI + XAI (SHAP)',
          detail: 'Autoencoder (MSE > τ), LSTM & SHAP attribution',
          metricValue: 'τ = 0.720',
          metricLabel: 'threshold',
        },
        {
          layer: 'L3',
          title: 'SOAR Containment + HITL',
          detail: 'Risk-tiered playbooks under human approval',
          metricValue: '< 200 ms',
          metricLabel: 'action',
        },
      ],
    },
    slide2: {
      kicker: 'Objective & Direction • Topic 2',
      title: 'Why AI Defense & Strategic Roadmap',
      subtitle:
        'Shifting from alert-fatigued manual triage to fast, explainable, human-governed cyber defense.',
      whyLabel: 'Core Problem',
      whyText:
        'Static signature rules miss polymorphic exploits and bury analysts under repetitive false positives.',
      goalLabel: 'Target Outcome',
      goalText:
        'Detect Zero-Day deviations in real time, cut alert fatigue, and pair automated containment with HITL oversight.',
      timelineTitle: '3-Phase Strategic Progression',
      horizonLabel: 'Horizon',
      stages: [
        {
          stage: 'Phase 01',
          tag: 'AI-Augmented SOC',
          title: 'Noise Reduction & Speed',
          desc: 'Behavioral filtering slashes false positives and shrinks containment from hours to milliseconds.',
          metric: '4.5 h → 180 ms',
        },
        {
          stage: 'Phase 02',
          tag: 'AI Symmetry',
          title: 'Fighting AI with AI',
          desc: 'As AI-built software and automated attacks accelerate, machine-speed defense is mandatory to keep pace.',
          metric: 'Machine-Speed Defense',
        },
        {
          stage: 'Phase 03',
          tag: 'Next Frontier',
          title: 'Agentic SOC & Resilience',
          desc: 'Federated threat learning, lightweight eBPF kernel sensors, and post-quantum signed telemetry.',
          metric: 'Federated + PQC',
        },
      ],
      ctaNext: 'Inspect Limits & Comparison',
      ctaDashboard: 'Open Live SOC Lab',
    },
    slide3: {
      kicker: 'Comparative Benchmark • Legacy SOC Limits',
      title: 'Traditional Limits, Zero-Day & Comparison Table',
      subtitle:
        'Rule-based SIEM and signature IDS/IPS stacks fail against polymorphic malware and unseen Zero-Day threats.',
      compareAriaLabel: 'SOC comparison mode',
      modeLegacy: 'Traditional SOC (Rules & Signatures)',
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
          delta: 'Behavioral baseline',
        },
      ],
      vectorsTitle: 'Advanced Threat Vectors: Static Rules vs. AI Defense',
      tableHeaders: {
        id: 'ID',
        vector: 'Threat Vector',
        legacy: 'Traditional SOC (Rules & Signatures)',
        ai: 'AI-Augmented SOC (AEGIS)',
      },
      vectors: [
        {
          code: 'T1027',
          name: 'Zero-Day & Polymorphic Malware',
          legacyGap: 'Static SHA-256 hashes and YARA rules fail on mutated or previously unseen payloads.',
          aiAdvantage: 'Autoencoder + Isolation Forest detect behavioral deviation (L(x, x̂) > τ).',
        },
        {
          code: 'T1110',
          name: 'Distributed SSH Brute-Force & Credential Stuffing',
          legacyGap: 'Fixed thresholds are evaded by low-and-slow probes and create high false positives.',
          aiAdvantage: 'Temporal entropy separates automated bot cadence from human variability.',
        },
        {
          code: 'T1059',
          name: 'Living-off-the-Land (LotL) & Fileless Scripts',
          legacyGap: 'Legitimate binaries (curl, bash, systemd) trigger few isolated signature alerts.',
          aiAdvantage: 'LSTM sequence correlation tracks parent-child execution chains across time.',
        },
      ],
    },
    slide4: {
      kicker: 'Unified Architecture • Detection & Explainability',
      title: 'Unified AI & XAI (SHAP) Pipeline',
      subtitle:
        'Four tightly connected stages under one system umbrella—from raw Linux logs to verifiable decisions under 30 ms.',
      pipelineTitle: 'Unified End-to-End Flow (select any stage)',
      budgetLabel: 'Total End-to-End Pipeline Latency',
      budgetSla: '28.4 ms < 50 ms SLA',
      stages: [
        {
          step: '01',
          name: 'Log & Temporal Entropy Encoding',
          model: 'Syslog / Auditd Parser + Sliding Windows',
          formula: 'H(Δt) = -Σ p(Δtᵢ)·log₂ p(Δtᵢ)',
          detail:
            'Normalizes system logs and quantifies inter-arrival timing regularity to separate bot bursts from human behavior.',
          outputTag: 'Encoded vectors',
          latency: '1.2 ms',
        },
        {
          step: '02',
          name: 'Unsupervised Anomaly & Zero-Day Detection',
          model: 'Autoencoder + Isolation Forest',
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          detail:
            'Trained exclusively on normal baselines so reconstruction error flags unseen Zero-Day and polymorphic deviations.',
          outputTag: 'Anomaly score',
          latency: '6.8 ms',
        },
        {
          step: '03',
          name: 'Temporal Sequence Correlation',
          model: 'LSTM Sequence Encoder',
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          detail:
            'Tracks event order over time (SSH failures → session → /tmp payload → C2 beacon) to expose multi-step attacks.',
          outputTag: 'Attack chain',
          latency: '9.4 ms',
        },
        {
          step: '04',
          name: 'Explainability (XAI & SHAP)',
          model: 'XAI Layer · Local SHAP Attribution',
          formula: 'f(x) = φ₀ + Σ φᵢ (attribution)',
          detail:
            'Attributes exact feature contributions explaining why an alert score spiked for forensic clarity and operator trust.',
          outputTag: 'Auditable proof',
          latency: '11.0 ms',
        },
      ],
      shapVisualTitle: 'Sample SHAP Feature Attribution (Why the score rose)',
      shapVisualSubtitle: 'Positive risk contributions to anomaly score',
      shapExampleDrivers: [
        { feature: 'polymorphic_elf_entropy', weight: 0.43, tag: '7.84 bits/B' },
        { feature: 'exec_from_tmp_hidden', weight: 0.31, tag: '/tmp/.sysd/' },
        { feature: 'outbound_c2_tls_beacon', weight: 0.22, tag: ':8443 C2' },
      ],
      xaiNoteTitle: 'Forensic Clarity & Trust',
      xaiNoteBody:
        'XAI and SHAP turn opaque anomaly scores into transparent feature evidence before containment runs.',
    },
    slide5: {
      kicker: 'Response Governance • Speed with Accountability',
      title: 'SOAR & Human-in-the-Loop (HITL)',
      subtitle:
        'Pairing SOAR (Security Orchestration, Automation, and Response) speed with HITL (Human-in-the-Loop) supervision.',
      definitions: [
        {
          acronym: 'SOAR',
          fullName: 'SOAR (Security Orchestration, Automation, and Response)',
          role: 'Automates rapid, low-risk containment actions (firewall IP blocks, isolated process termination) in milliseconds.',
        },
        {
          acronym: 'HITL',
          fullName: 'HITL (Human-in-the-Loop)',
          role: 'Preserves explicit human approval for sensitive or ambiguous events, such as a suspicious admin login or isolating a critical server.',
        },
      ],
      loopTitle: 'OODA Decision Loop',
      loopSteps: [
        {
          phase: '01 · Observe',
          title: 'Live telemetry',
          detail: 'auth.log streams, eBPF syscalls, and socket counters.',
        },
        {
          phase: '02 · Explain',
          title: 'XAI diagnostics',
          detail: 'Autoencoder score paired with top SHAP drivers.',
        },
        {
          phase: '03 · Arbitrate',
          title: 'Risk gate',
          detail: 'Routes low-risk containment to SOAR and critical actions to HITL.',
        },
        {
          phase: '04 · Contain',
          title: 'Enforce & Audit',
          detail: 'Reversible containment logged to immutable audit trail.',
        },
      ],
      policyTitle: 'Decision Flow: Automated SOAR vs. HITL Approval Gate',
      policyBadge: 'Blast-radius matrix',
      tiers: [
        {
          tier: 'Tier 1 · Low Impact',
          confidence: 'Confidence ≥ 0.92',
          blastRadius: 'External untrusted IP',
          mode: 'Automated SOAR (< 200 ms)',
          example: 'Immediately block external SSH brute-force IP at host firewall.',
          command: 'iptables -I INPUT -s 185.220.101.47 -j DROP',
        },
        {
          tier: 'Tier 2 · Moderate Impact',
          confidence: 'Confidence 0.75 – 0.91',
          blastRadius: 'Isolated /tmp payload',
          mode: 'Automated SOAR + Alert',
          example: 'Terminate unsigned polymorphic payload and purge staging folder.',
          command: 'kill -9 48219 && rm -rf /tmp/.sysd',
        },
        {
          tier: 'Tier 3 · Sensitive / Ambiguous (HITL)',
          confidence: 'High Production Stakes',
          blastRadius: 'Suspicious admin login / Critical server',
          mode: 'HITL Approval Required',
          example: 'Review suspicious admin login or isolate critical server before execution.',
          command: 'usermod -L svc_ml && quarantine prod-ai-tissemsilt-01',
        },
      ],
    },
    slide6: {
      kicker: 'Live Demonstration • AI-SOC Lab',
      title: 'AEGIS AI-SOC Operational Console',
      subtitle:
        'Live telemetry stream, SHAP attributions, 36 security probes, SOAR playbooks, and the HITL approval queue.',
      expandBtn: 'Open Full SOC Console (/dashboard)',
    },
    slide7: {
      kicker: 'Adversarial Risks & Governance',
      title: 'Challenges & Safeguard Matrix',
      subtitle:
        'AI compresses analyst workload and alert fatigue without ever replacing human judgment.',
      topTierLabel: 'Emerging Risks → Targeted Safeguards',
      attackSurfaceLabel: 'Risk',
      countermeasureLabel: 'Defense',
      topRisks: [
        {
          id: 'R-01',
          category: 'Telemetry ML Security',
          title: 'Data Poisoning & Adversarial Evasion',
          riskLevel: 'Critical',
          threat:
            'Corrupting baseline training logs (Data Poisoning) or crafting padded inputs (Evasion) below threshold τ.',
          distinctionNote:
            'Distinct from Prompt Injection, which targets text/instruction LLMs rather than numeric telemetry detectors.',
          defense:
            'HMAC-signed telemetry logs, PSI drift checks, and adversarial hardening.',
        },
        {
          id: 'R-02',
          category: 'Offensive AI',
          title: 'AI-Driven & Polymorphic Attacks',
          riskLevel: 'High',
          threat:
            'Automated exploit discovery and adaptive polymorphic payloads evolving at machine speed.',
          distinctionNote:
            'Static signatures fail as soon as payloads mutate per target.',
          defense:
            'Syntax-agnostic behavioral detection (eBPF + Autoencoder + LSTM).',
        },
      ],
      foundationLabel: 'Governance Foundation',
      foundationTitle: 'HITL Oversight & XAI / SHAP Transparency',
      foundationSubtitle:
        'Cutting noise and response latency while keeping humans accountable for critical actions.',
      foundationPillars: [
        {
          title: 'HITL Validation on High-Stakes Actions',
          badge: 'Human Judgment',
          desc: 'Sensitive decisions—locking admin accounts or isolating core servers—always require operator approval.',
        },
        {
          title: 'XAI / SHAP Auditability',
          badge: 'Full Traceability',
          desc: 'Every score surfaces clear SHAP drivers so analysts inspect evidence rather than trusting a black box.',
        },
      ],
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • Autonomous Response Console',
      headerSubtitle: 'Monitored host: prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS • Kernel 6.8)',
      backToDeck: 'Presentation Slides',
      exportSnapshot: 'Export JSON Snapshot',
      exportedToast: 'Forensic state snapshot exported (JSON)',
      scenarioTitle: '36-Probe Telemetry Lab • SSH Brute-Force, Polymorphic Zero-Day & C2',
      controls: {
        play: 'Play Stream',
        pause: 'Pause',
        replay: 'Replay',
        step: 'Step Event',
        reset: 'Reset',
        speed: 'Speed',
        injectAttack: 'Inject Attack Spike',
        scenariosLabel: 'Scenarios:',
        scenarios: {
          ssh_polymorphic: 'SSH + Polymorphic Zero-Day',
          dns_c2: 'DNS Tunnel + C2 Beacon',
          priv_esc: 'Privilege Escalation',
        },
      },
      kpis: {
        anomalyScore: 'Autoencoder Anomaly Score',
        anomalySub: 'Critical threshold τ = 0.720',
        eventsAnalyzed: 'Events Analyzed',
        eventsSub: '/var/log/auth.log · auditd stream',
        activeThreats: 'Uncontained Active Threats',
        activeThreatsSubCont: 'All critical threats contained',
        activeThreatsSubWatch: 'MITRE T1110 / T1027 / T1055',
        mttr: 'Detect → Contain Latency',
        mttrSubCont: 'SOAR actions verified in audit trail',
        mttrSubWatch: 'Inference SLA < 50 ms',
        modelThreshold: 'Decision Threshold τ',
      },
      terminal: {
        title: 'Live Telemetry Stream',
        source: '/var/log/auth.log + auditd',
        liveBadge: 'STREAMING',
        pausedBadge: 'PAUSED',
        completedBadge: 'COMPLETED',
        completedNotice: 'Scenario finished cleanly — terminal stream halted.',
        waiting: 'Awaiting telemetry… Press Play or Step to begin.',
        linesUnit: 'lines',
      },
      xai: {
        title: 'Inference & XAI (SHAP) Engine',
        subtitle: 'Autoencoder Reconstruction Error + Local SHAP Weights',
        autoencoderLabel: 'Reconstruction Error (Normalized MSE)',
        thresholdLabel: 'Threshold τ',
        sparklineLabel: 'MSE Trajectory',
        classificationLabel: 'Behavioral State',
        mitreLabel: 'MITRE ATT&CK Mapping',
        shapTitle: 'SHAP Feature Attribution Weights',
        reasoningTitle: 'Analyst Forensic Diagnostic',
        normalState: 'Nominal Baseline',
        suspiciousState: 'Anomaly Flagged',
        criticalState: 'Active Critical Threat',
        containedState: 'Contained / Isolated',
        severityBadgePrefix: 'Initial Severity',
        fallbackDiagnostic:
          'System operating within nominal baseline. Autoencoder scores every incoming event.',
      },
      soar: {
        title: 'SOAR Orchestration & HITL Queue',
        governanceAriaLabel: 'SOAR governance mode',
        modeAuto: 'Auto SOAR',
        modeHitl: 'HITL',
        statusIdle: 'Monitoring active — no pending approvals.',
        statusPending: 'HITL approvals awaiting operator decision.',
        statusExecuting: 'Executing SOAR containment playbook…',
        statusContained: 'Targeted threats contained and isolated with audit verification.',
        queueTitle: 'Pending HITL Queue',
        queueEmpty: 'No pending HITL items remaining.',
        pendingBadge: 'pending',
        hitlGateTag: 'HITL Required',
        soarAutoTag: 'SOAR Staged',
        approveBtn: 'Approve',
        dismissBtn: 'Dismiss',
        executeManualBtn: 'Execute SOAR',
        playbookLabel: 'Selected SOAR Playbook',
        targetLabel: 'Identified Targets',
        auditLogTitle: 'SOAR / HITL Audit Trail',
        dismissAuditMsg: 'Operator dismissed alert as false positive',
        approvedOutcome: 'Contained / Isolated',
        dismissedOutcome: 'Dismissed',
      },
      matrix: {
        title: 'Live SOC Telemetry Matrix (36 Probes)',
        subtitle: 'Click any probe row to inspect its live SHAP breakdown in the XAI engine',
        searchPlaceholder: 'Filter by ID, probe, target, or MITRE…',
        resetFilters: 'Reset filters',
        filters: {
          all: 'All',
          activeThreat: 'Active Threats',
          contained: 'Contained / Isolated',
          watch: 'Monitoring',
          nominal: 'Nominal',
        },
        domains: {
          all: 'All Domains',
          auth: 'Auth & Identity',
          network: 'Network & Perimeter',
          process: 'Process & Syscall',
          integrity: 'File & Kernel Integrity',
          ai_sec: 'AI & Model Security',
          cloud: 'Container & Cloud',
        },
        columns: {
          id: 'ID',
          domain: 'Domain',
          probe: 'Security Probe',
          target: 'Target / Port',
          severity: 'Severity',
          score: 'AE Score',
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
        emptyState: 'No telemetry probes match the selected filter.',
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
      course: 'المقياس: التكنولوجيات الناشئة',
      professorLabel: 'إشراف',
      professorName: 'مستر صافا',
      teamMembers: ['صولة يوسف عبد الرزاق', 'حلالي عز الدين', 'بوغنة سمير'],
      presentationTitle: 'أنظمة الأمن السيبراني المعززة بالذكاء الاصطناعي',
      presentationSubtitle:
        'كشف سلوكي لحظي، وتفسير SHAP ضمن طبقة XAI، واستجابة SOAR بإشراف HITL.',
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
      keyboardHint: 'استخدم الأسهم ← → أو مسافة أو F لملء الشاشة',
    },
    slidesMeta: [
      { id: 1, shortTitle: 'العنوان والسياق' },
      { id: 2, shortTitle: 'الهدف وخارطة الطريق' },
      { id: 3, shortTitle: 'القيود والجدول المقارن' },
      { id: 4, shortTitle: 'خط المعالجة الموحد' },
      { id: 5, shortTitle: 'SOAR وحوكمة HITL' },
      { id: 6, shortTitle: 'المختبر الحي AI-SOC' },
      { id: 7, shortTitle: 'التحديات والحوكمة' },
    ],
    slide1: {
      kicker: 'الموضوع 2 • ماستر 1 ذكاء اصطناعي',
      title: 'أنظمة الأمن السيبراني المعززة بالذكاء الاصطناعي',
      subtitle:
        'رصد سلوكي لحظي (هجمات اليوم الصفر والبرمجيات متعددة الأشكال)، وتفسير XAI (SHAP)، واحتواء SOAR تحت رقابة HITL.',
      teamLabel: 'فريق العمل',
      problematiqueLabel: 'الإشكالية',
      problematiqueText:
        'كيف نكتشف هجمات اليوم الصفر ونخفض ~70% من الإنذارات الكاذبة للأنظمة التقليدية مع إبقاء القرار الحساس بيد الإنسان؟',
      startDeckBtn: 'استعراض العرض',
      openSocBtn: 'تشغيل مختبر SOC',
      archStackTitle: 'معمارية موحدة من 3 طبقات',
      archStackSubtitle: 'قياس لحظي · Ubuntu 24.04 LTS',
      archLayers: [
        {
          layer: 'ط1',
          title: 'القياس والسجلات',
          detail: 'تدفق auth.log و auditd ومجسات eBPF',
          metricValue: '1.2 ms',
          metricLabel: 'استيعاب',
        },
        {
          layer: 'ط2',
          title: 'ذكاء سلوكي + XAI (SHAP)',
          detail: 'Autoencoder (MSE > τ) و LSTM وإسناد SHAP',
          metricValue: 'τ = 0.720',
          metricLabel: 'عتبة',
        },
        {
          layer: 'ط3',
          title: 'الاحتواء SOAR + HITL',
          detail: 'استجابة متدرجة تحت الموافقة البشرية',
          metricValue: '< 200 ms',
          metricLabel: 'استجابة',
        },
      ],
    },
    slide2: {
      kicker: 'الهدف والمسار • الموضوع 2',
      title: 'لماذا الدفاع الذكي وخارطة الطريق',
      subtitle:
        'الانتقال من الفرز اليدوي المرهق إلى دفاع سلوكي سريع قابل للتفسير وخاضع لحوكمة الإنسان.',
      whyLabel: 'المشكلة الراهنة',
      whyText:
        'القواعد الثابتة تعجز عن صد البرمجيات متعددة الأشكال وتُغرق المحللين بالإنذارات الكاذبة.',
      goalLabel: 'الهدف الرئيسي',
      goalText:
        'رصد هجمات اليوم الصفر لحظياً، وتقليص ضوضاء التنبيهات، وتأطير الاستجابة الآلية عبر HITL.',
      timelineTitle: 'مسار التطور الاستراتيجي عبر 3 مراحل',
      horizonLabel: 'الأفق',
      stages: [
        {
          stage: 'المرحلة 01',
          tag: 'SOC معزز',
          title: 'الفرز السلوكي والسرعة',
          desc: 'تقليص الإنذارات الكاذبة وضغط زمن الاحتواء من ساعات طويلة إلى أجزاء من الثانية.',
          metric: '4.5 h → 180 ms',
        },
        {
          stage: 'المرحلة 02',
          tag: 'توازن القوى',
          title: 'مواجهة الذكاء بالذكاء',
          desc: 'مع تسارع البرمجيات والهجمات المولدة بالذكاء الاصطناعي يصبح الدفاع بسرعة الآلة ضرورة حتمية.',
          metric: 'دفاع بسرعة الآلة',
        },
        {
          stage: 'المرحلة 03',
          tag: 'الأفق المستقبلي',
          title: 'SOC الوكيل والصمود',
          desc: 'تعلم فيدرالي آمن، ومجسات eBPF خفيفة، وسجلات جنائية مقاومة للحوسبة الكمومية.',
          metric: 'فيدرالي + PQC',
        },
      ],
      ctaNext: 'استعراض القيود والمقارنة',
      ctaDashboard: 'فتح مختبر SOC الحي',
    },
    slide3: {
      kicker: 'تحليل مقارن • قصور الأنظمة التقليدية',
      title: 'حدود الأنظمة التقليدية، اليوم الصفر والجدول المقارن',
      subtitle:
        'تفشل أنظمة SIEM و IDS القائمة على التواقيع أمام البرمجيات متعددة الأشكال وهجمات اليوم الصفر (Zero-Day).',
      compareAriaLabel: 'وضع مقارنة SOC',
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
          aiValue: '180 ms',
          delta: 'تنفيذ آلي عبر SOAR',
        },
        {
          label: 'تغطية هجمات Zero-Day',
          legacyValue: '~12%',
          aiValue: '94.6%',
          delta: 'خط أساس سلوكي',
        },
      ],
      vectorsTitle: 'نواقل الهجوم المتقدمة: التواقيع الثابتة مقابل الدفاع الذكي',
      tableHeaders: {
        id: 'الرمز',
        vector: 'ناقل التهديد',
        legacy: 'SOC تقليدي (قواعد وتواقيع)',
        ai: 'SOC معزز بالذكاء (AEGIS)',
      },
      vectors: [
        {
          code: 'T1027',
          name: 'اليوم الصفر والبرمجيات متعددة الأشكال',
          legacyGap: 'بصمات SHA-256 وقواعد YARA تفشل أمام أي حمولة متغيرة أو غير معروفة مسبقاً.',
          aiAdvantage: 'يرصد Autoencoder و Isolation Forest الانحراف السلوكي دون تواقيع.',
        },
        {
          code: 'T1110',
          name: 'القوة الغاشمة الموزعة على SSH',
          legacyGap: 'العتبات الثابتة تُتجاوز بالهجمات البطيئة وتُنتج إنذارات كاذبة متكررة.',
          aiAdvantage: 'تميز الإنتروبيا الزمنية وتيرة الروبوتات الآلية عن السلوك البشري.',
        },
        {
          code: 'T1059',
          name: 'استغلال أدوات النظام (LotL)',
          legacyGap: 'استخدام أدوات شرعية مثل curl و bash لا يثير قواعد التواقيع المنفردة.',
          aiAdvantage: 'يتتبع نموذج LSTM تسلسل تنفيذ العمليات عبر الزمن.',
        },
      ],
    },
    slide4: {
      kicker: 'المعمارية الموحدة • الكشف والتفسير',
      title: 'خط المعالجة الموحد IA و XAI (SHAP)',
      subtitle:
        'أربع مراحل مترابطة في مسار واحد يحوّل السجلات الخام إلى أدلة مفسرة في أقل من 30 مللي ثانية.',
      pipelineTitle: 'المسار الموحد من البداية للنهاية (اختر مرحلة)',
      budgetLabel: 'الكمون الإجمالي لمسار المعالجة',
      budgetSla: '28.4 ms < 50 ms SLA',
      stages: [
        {
          step: '01',
          name: 'السجلات والإنتروبيا الزمنية',
          model: 'محلل Syslog / Auditd + النوافذ الزمنية',
          formula: 'H(Δt) = -Σ p(Δtᵢ)·log₂ p(Δtᵢ)',
          detail:
            'توحيد السجلات وحساب انتظام التوقيت الزمني لتمييز الأتمتة الخبيثة عن السلوك البشري.',
          outputTag: 'إشارات مرمّزة',
          latency: '1.2 ms',
        },
        {
          step: '02',
          name: 'الكشف غير المُشرف و Zero-Day',
          model: 'Autoencoder + Isolation Forest',
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          detail:
            'يتعلم السلوك الطبيعي فقط؛ فيكشف خطأ إعادة البناء أي انحراف غير مسبوق أو حمولة متعددة الأشكال.',
          outputTag: 'درجة الشذوذ',
          latency: '6.8 ms',
        },
        {
          step: '03',
          name: 'الربط التسلسلي الزمني',
          model: 'نموذج التسلسل LSTM',
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          detail:
            'يربط الترتيب الزمني للأحداث (فشل SSH ثم دخول ثم تحميل في /tmp ثم قناة C2) لكشف مسار الهجوم.',
          outputTag: 'سلسلة الهجوم',
          latency: '9.4 ms',
        },
        {
          step: '04',
          name: 'التفسير (XAI و SHAP)',
          model: 'طبقة XAI · إسناد SHAP',
          formula: 'f(x) = φ₀ + Σ φᵢ (إسناد)',
          detail:
            'يحدد مساهمة كل متغير في ارتفاع درجة الشذوذ لتقديم تبرير جنائي واضح يبني ثقة المحلل.',
          outputTag: 'دليل قابل للتدقيق',
          latency: '11.0 ms',
        },
      ],
      shapVisualTitle: 'نموذج إسناد SHAP (لماذا ارتفعت درجة الخطر)',
      shapVisualSubtitle: 'المساهمات الإيجابية في درجة الشذوذ',
      shapExampleDrivers: [
        { feature: 'polymorphic_elf_entropy', weight: 0.43, tag: '7.84 bits/B' },
        { feature: 'exec_from_tmp_hidden', weight: 0.31, tag: '/tmp/.sysd/' },
        { feature: 'outbound_c2_tls_beacon', weight: 0.22, tag: ':8443 C2' },
      ],
      xaiNoteTitle: 'الوضوح الجنائي والثقة',
      xaiNoteBody:
        'يحوّل XAI و SHAP درجات الشذوذ إلى أدلة تقنية واضحة قبل تنفيذ أي إجراء عزل.',
    },
    slide5: {
      kicker: 'حوكمة الاستجابة • السرعة مع المساءلة',
      title: 'أتمتة SOAR والإشراف البشري (HITL)',
      subtitle:
        'الجمع بين سرعة SOAR (Security Orchestration, Automation, and Response) ورقابة HITL (Human-in-the-Loop).',
      definitions: [
        {
          acronym: 'SOAR',
          fullName: 'SOAR (Security Orchestration, Automation, and Response)',
          role: 'ينسق وينفذ إجراءات الاحتواء السريعة منخفضة المخاطر (حظر IP، إيقاف عملية معزولة) في أجزاء من الثانية.',
        },
        {
          acronym: 'HITL',
          fullName: 'HITL (Human-in-the-Loop)',
          role: 'يُبقي الموافقة البشرية إلزامية للحالات الحساسة أو الملتبسة مثل دخول إداري مشبوه أو عزل خادم حرج.',
        },
      ],
      loopTitle: 'حلقة القرار OODA',
      loopSteps: [
        {
          phase: '01 · الرصد',
          title: 'قياس مستمر',
          detail: 'تدفق auth.log ونداءات eBPF ومقاييس الشبكة.',
        },
        {
          phase: '02 · التفسير',
          title: 'تشخيص XAI',
          detail: 'درجة Autoencoder مرفقة بأبرز مؤشرات SHAP.',
        },
        {
          phase: '03 · التحكيم',
          title: 'بوابة المخاطر',
          detail: 'توجيه الحالات البسيطة إلى SOAR والحرجة إلى HITL.',
        },
        {
          phase: '04 · الاحتواء',
          title: 'التنفيذ والتدقيق',
          detail: 'احتواء قابل للتراجع مع سجل تدقيق ثابت.',
        },
      ],
      policyTitle: 'مسار التحكيم: SOAR التلقائي مقابل بوابة HITL',
      policyBadge: 'مصفوفة التأثير',
      tiers: [
        {
          tier: 'المستوى 1 · تأثير منخفض',
          confidence: 'ثقة ≥ 0.92',
          blastRadius: 'عنوان IP خارجي غير موثوق',
          mode: 'SOAR تلقائي (< 200 ms)',
          example: 'حظر مصدر هجوم القوة الغاشمة على SSH مباشرة عبر الجدار الناري.',
          command: 'iptables -I INPUT -s 185.220.101.47 -j DROP',
        },
        {
          tier: 'المستوى 2 · تأثير متوسط',
          confidence: 'ثقة 0.75 – 0.91',
          blastRadius: 'حمولة معزولة في /tmp',
          mode: 'SOAR تلقائي + تنبيه',
          example: 'إنهاء الحمولة متعددة الأشكال غير الموقعة وتنظيف المجلد المخفي.',
          command: 'kill -9 48219 && rm -rf /tmp/.sysd',
        },
        {
          tier: 'المستوى 3 · حساس أو ملتبس (HITL)',
          confidence: 'رهان إنتاجي عالٍ',
          blastRadius: 'دخول إداري مشبوه / خادم حرج',
          mode: 'موافقة HITL إلزامية',
          example: 'مراجعة دخول إداري مشبوه أو عزل الخادم الحرج قبل التنفيذ.',
          command: 'usermod -L svc_ml && quarantine prod-ai-tissemsilt-01',
        },
      ],
    },
    slide6: {
      kicker: 'عرض حي • مختبر AI-SOC',
      title: 'منصة عمليات الأمن السيبراني AEGIS AI-SOC',
      subtitle:
        'تدفق السجلات اللحظي، وإسناد SHAP، ومصفوفة 36 مجساً، واستجابة SOAR وقائمة انتظار HITL.',
      expandBtn: 'فتح منصة SOC الكاملة (/dashboard)',
    },
    slide7: {
      kicker: 'التحديات العدائية والحوكمة',
      title: 'المخاطر والضمانات المعمارية',
      subtitle:
        'يقلص الذكاء الاصطناعي عبء العمل وإرهاق التنبيهات دون أن يحل محل الحكم البشري أبداً.',
      topTierLabel: 'المخاطر الناشئة ← الضمانات الموجهة',
      attackSurfaceLabel: 'الخطر',
      countermeasureLabel: 'الحماية',
      topRisks: [
        {
          id: 'R-01',
          category: 'أمن نماذج القياس',
          title: 'تسميم البيانات والتهرب العدائي',
          riskLevel: 'حرج',
          threat:
            'إفساد سجلات التدريب (Data Poisoning) أو تعديل المدخلات (Evasion) للبقاء تحت العتبة τ.',
          distinctionNote:
            'يختلف عن حقن الأوامر (Prompt Injection) الذي يستهدف النماذج اللغوية النصية لا نماذج القياس الرقمية.',
          defense:
            'توقيع السجلات بـ HMAC، ومراقبة الانحراف PSI، والتدريب العدائي.',
        },
        {
          id: 'R-02',
          category: 'التهديد الهجومي',
          title: 'الهجمات المدعومة بالذكاء الاصطناعي',
          riskLevel: 'عالٍ',
          threat:
            'اكتشاف الثغرات آلياً وتوليد برمجيات خبيثة متعددة الأشكال تتكيف بسرعة الآلة.',
          distinctionNote:
            'تفشل التواقيع الثابتة فور أول طفرة برمجية للحمولة الخبيثة.',
          defense:
            'كشف سلوكي مستقل عن النص يدمج مجسات eBPF و Autoencoder و LSTM.',
        },
      ],
      foundationLabel: 'أساس الحوكمة البشرية',
      foundationTitle: 'إشراف HITL وشفافية XAI / SHAP',
      foundationSubtitle:
        'تقليص الضوضاء وتسريع التحليل مع بقاء المسؤولية البشرية على القرارات الحساسة.',
      foundationPillars: [
        {
          title: 'مصادقة HITL للقرارات الحرجة',
          badge: 'حكم بشري',
          desc: 'أي إجراء حساس مثل تعطيل حساب إداري أو عزل خادم رئيسي يتطلب موافقة المحلل.',
        },
        {
          title: 'شفافية XAI و SHAP',
          badge: 'تدقيق كامل',
          desc: 'يعرض كل تنبيه أوزان SHAP المفسّرة ليتحقق المحلل من الدليل بدل الثقة بصندوق أسود.',
        },
      ],
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • منصة العمليات الأمنية',
      headerSubtitle: 'العقدة المراقبة: prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS • Kernel 6.8)',
      backToDeck: 'العرض التقديمي',
      exportSnapshot: 'تصدير الحالة (JSON)',
      exportedToast: 'تم تصدير اللقطة الجنائية بنجاح (JSON)',
      scenarioTitle: 'مختبر القياس الأمني (36 مجساً) • SSH Brute-Force واليوم الصفر متعدد الأشكال و C2',
      controls: {
        play: 'تشغيل',
        pause: 'إيقاف مؤقت',
        replay: 'إعادة العرض',
        step: 'خطوة واحدة',
        reset: 'إعادة ضبط',
        speed: 'السرعة',
        injectAttack: 'حقن ذروة هجوم',
        scenariosLabel: 'السيناريوهات:',
        scenarios: {
          ssh_polymorphic: 'SSH + حمولة متعددة الأشكال',
          dns_c2: 'نفق DNS + إشارة C2',
          priv_esc: 'تصعيد الصلاحيات',
        },
      },
      kpis: {
        anomalyScore: 'درجة شذوذ Autoencoder',
        anomalySub: 'العتبة الحرجة τ = 0.720',
        eventsAnalyzed: 'الأحداث المحللة',
        eventsSub: 'تدفق /var/log/auth.log · auditd',
        activeThreats: 'التهديدات النشطة غير المعزولة',
        activeThreatsSubCont: 'تم احتواء جميع التهديدات الحرجة',
        activeThreatsSubWatch: 'MITRE T1110 / T1027 / T1055',
        mttr: 'زمن الكشف ← الاحتواء',
        mttrSubCont: 'إجراءات SOAR موثقة في سجل التدقيق',
        mttrSubWatch: 'سقف الاستدلال < 50 ms',
        modelThreshold: 'عتبة القرار τ',
      },
      terminal: {
        title: 'تدفق السجلات اللحظي',
        source: '/var/log/auth.log + auditd',
        liveBadge: 'بث مباشر',
        pausedBadge: 'متوقف مؤقتاً',
        completedBadge: 'مكتمل',
        completedNotice: 'انتهى السيناريو بنجاح — توقف البث تلقائياً دون تكرار.',
        waiting: 'في انتظار تدفق السجلات… اضغط تشغيل أو خطوة للبدء.',
        linesUnit: 'سطر',
      },
      xai: {
        title: 'محرك الاستدلال و XAI (SHAP)',
        subtitle: 'خطأ إعادة البناء Autoencoder + أوزان SHAP المحلية',
        autoencoderLabel: 'خطأ إعادة البناء (MSE المعياري)',
        thresholdLabel: 'العتبة τ',
        sparklineLabel: 'مسار خطأ MSE',
        classificationLabel: 'الحالة السلوكية',
        mitreLabel: 'تصنيف MITRE ATT&CK',
        shapTitle: 'أوزان إسناد الخصائص SHAP',
        reasoningTitle: 'التشخيص الجنائي للمحلل',
        normalState: 'سلوك طبيعي',
        suspiciousState: 'شذوذ مرصود',
        criticalState: 'تهديد نشط حرج',
        containedState: 'مُحتوى / معزول',
        severityBadgePrefix: 'الخطورة الأولية',
        fallbackDiagnostic:
          'النظام ضمن السلوك الطبيعي. يحلل نموذج Autoencoder كل سجل وارد لحظياً.',
      },
      soar: {
        title: 'أتمتة SOAR وقائمة انتظار HITL',
        governanceAriaLabel: 'وضع حوكمة SOAR',
        modeAuto: 'SOAR تلقائي',
        modeHitl: 'HITL',
        statusIdle: 'المراقبة نشطة — لا توجد موافقات معلقة.',
        statusPending: 'عناصر HITL بانتظار قرار المحلل البشري.',
        statusExecuting: 'جارٍ تنفيذ إجراء الاحتواء عبر SOAR…',
        statusContained: 'تم احتواء التهديدات المستهدفة وعزلها مع توثيق التدقيق.',
        queueTitle: 'قائمة انتظار موافقات HITL',
        queueEmpty: 'لا توجد عناصر HITL معلقة.',
        pendingBadge: 'قيد الانتظار',
        hitlGateTag: 'يتطلب HITL',
        soarAutoTag: 'SOAR جاهز',
        approveBtn: 'اعتماد',
        dismissBtn: 'تجاهل',
        executeManualBtn: 'تنفيذ SOAR',
        playbookLabel: 'إجراء SOAR المحدد',
        targetLabel: 'الأهداف المرصودة',
        auditLogTitle: 'سجل تدقيق SOAR / HITL',
        dismissAuditMsg: 'تجاهل المحلل التنبيه باعتباره إنذاراً كاذباً',
        approvedOutcome: 'مُحتوى / معزول',
        dismissedOutcome: 'تم التجاهل',
      },
      matrix: {
        title: 'مصفوفة القياس الأمني (36 مجساً)',
        subtitle: 'انقر على أي مجسّ لعرض أوزان SHAP الخاصة به في محرك XAI',
        searchPlaceholder: 'تصفية حسب المعرّف، المجس، الهدف أو MITRE…',
        resetFilters: 'إعادة ضبط التصفية',
        filters: {
          all: 'الكل',
          activeThreat: 'تهديدات نشطة',
          contained: 'مُحتوى / معزول',
          watch: 'قيد المراقبة',
          nominal: 'طبيعية',
        },
        domains: {
          all: 'كل المجالات',
          auth: 'المصادقة والهوية',
          network: 'الشبكة والمحيط',
          process: 'العمليات ونداءات النظام',
          integrity: 'سلامة الملفات والنواة',
          ai_sec: 'أمن نماذج الذكاء',
          cloud: 'الحاويات والسحابة',
        },
        columns: {
          id: 'المعرّف',
          domain: 'المجال',
          probe: 'المجسّ الأمني',
          target: 'الهدف / المنفذ',
          severity: 'الخطورة',
          score: 'درجة AE',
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
        emptyState: 'لا توجد مجسات مطابقة لمعايير التصفية الحالية.',
      },
    },
  },
};
