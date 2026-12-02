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
      badge: string;
    }>;
  };
  slide2: {
    kicker: string;
    title: string;
    subtitle: string;
    treeAttackHeader: string;
    treeFixHeader: string;
    causalMappings: Array<{
      id: string;
      attackTitle: string;
      attackDetail: string;
      fixTitle: string;
      fixDetail: string;
    }>;
    comparisonTitle: string;
    modeLegacy: string;
    modeAi: string;
    comparisonMetrics: Array<{
      label: string;
      legacyValue: string;
      aiValue: string;
    }>;
  };
  slide3: {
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
    policyBadge: string;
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
    topTierLabel: string;
    attackSurfaceLabel: string;
    countermeasureLabel: string;
    topRisks: Array<{
      id: string;
      category: string;
      title: string;
      riskLevel: string;
      threat: string;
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
  slide7: {
    kicker: string;
    title: string;
    subtitle: string;
    timelineTitle: string;
    horizonLabel: string;
    stages: Array<{
      stage: string;
      tag: string;
      title: string;
      desc: string;
      metric: string;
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
      scenariosLabel: string;
      scenarios: {
        ssh_cryptojack: string;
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
      dismissAuditMsg: string;
    };
    matrix: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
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
        score: string;
        status: string;
        latency: string;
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
  reports: {
    kicker: string;
    title: string;
    subtitle: string;
    statusBadge: string;
    plannedTitle: string;
    schemaReady: string;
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
        'Conception d’un Centre d’Opérations de Sécurité (SOC) combinant détection comportementale non supervisée, explicabilité SHAP et confinement SOAR sous supervision humaine.',
      authorLabel: 'Présenté par',
      courseLabel: 'Module',
      institutionLabel: 'Établissement',
      problematiqueLabel: 'Problématique de recherche',
      problematiqueText:
        'Comment dépasser l’aveuglement aux attaques Zero-Day et l’asphyxie par faux positifs (≈ 70 %) des SOC statiques, tout en garantissant l’auditabilité XAI et la maîtrise humaine des actions de confinement ?',
      startDeckBtn: 'Explorer la présentation',
      openSocBtn: 'Lancer le Simulateur SOC',
      archStackTitle: 'Architecture du système en 3 couches',
      archStackSubtitle: 'Pipeline temps réel · Ubuntu 24.04 LTS',
      archLayers: [
        {
          layer: 'L1',
          title: 'Telemetry & Logs',
          detail: 'Flux /var/log/auth.log, auditd & sondes noyau eBPF',
          badge: '1.2 ms ingest',
        },
        {
          layer: 'L2',
          title: 'Unsupervised AI + SHAP',
          detail: 'Deep Autoencoder (MSE > τ) + attribution locale SHAP φᵢ',
          badge: 'τ = 0.720',
        },
        {
          layer: 'L3',
          title: 'SOAR Containment',
          detail: 'Playbooks iptables & SIGKILL sous gouvernance HITL',
          badge: '< 200 ms',
        },
      ],
    },
    slide2: {
      kicker: 'Analyse Causale • Vecteurs d’Attaque → Réponse IA',
      title: 'Paysage des Menaces & Rupture par l’IA',
      subtitle:
        'Les architectures SIEM/IDS à signatures statiques échouent face aux menaces sans empreinte connue. L’IA relie directement chaque vecteur critique à un mécanisme de neutralisation comportementale.',
      treeAttackHeader: 'Vecteur d’attaque critique',
      treeFixHeader: 'Contre-mesure IA & Résolution',
      causalMappings: [
        {
          id: 'V-01',
          attackTitle: 'Zero-Day Exploits (No Signatures)',
          attackDetail:
            'Charges utiles inédites ou polymorphes totalement invisibles aux listes de hachage SHA-256 et règles YARA.',
          fixTitle: 'Unsupervised Autoencoder (Detects behavioral deviation)',
          fixDetail:
            'Modélise exclusivement la ligne de base nominale et signale toute déviation structurelle via L(x, x̂) > τ.',
        },
        {
          id: 'V-02',
          attackTitle: 'Distributed SSH Brute-Force',
          attackDetail:
            'Balayages lents et distribués (low-and-slow) contournant les seuils fixes et saturant les analystes de faux positifs.',
          fixTitle: 'Temporal Entropy Analysis (Spots bot timing & cuts 85% false positives)',
          fixDetail:
            'Mesure l’entropie des intervalles inter-paquets et corrèle les graphes ASN pour isoler les automates.',
        },
        {
          id: 'V-03',
          attackTitle: 'Stealth Cryptojacking (Port 3333 / LotL)',
          attackDetail:
            'Exécution dissimulée (/tmp/.sysd/xmrig) via outils système légitimes (curl, bash) vers des pools Stratum.',
          fixTitle: 'LSTM + SHAP Attribution (Isolates rogue process in milliseconds)',
          fixDetail:
            'Corrèle la chaîne d’appels parent-enfant et attribue un score explicable avant confinement ciblé du PID.',
        },
      ],
      comparisonTitle: 'Synthèse opérationnelle : Règles Statiques vs Défense IA',
      modeLegacy: 'Règles Statiques (Legacy SOC)',
      modeAi: 'Défense Augmentée par l’IA (AEGIS)',
      comparisonMetrics: [
        { label: 'Faux positifs', legacyValue: '68 % – 74 %', aiValue: '4,2 % (-93 %)' },
        { label: 'MTTD (Détection)', legacyValue: '19,4 heures', aiValue: '1,8 sec' },
        { label: 'MTTR (Confinement)', legacyValue: '4,5 heures', aiValue: '180 ms' },
        { label: 'Couverture Zero-Day', legacyValue: '~12 %', aiValue: '94,6 %' },
      ],
    },
    slide3: {
      kicker: 'Architecture de Détection • Pipeline ML & XAI',
      title: 'Détection Comportementale & IA Explicable',
      subtitle:
        'Cliquez sur chaque étage du pipeline pour inspecter la formulation mathématique, la latence d’inférence et le rôle de l’explicabilité dans la prise de décision analytique.',
      pipelineTitle: 'Pipeline d’inférence temps réel (Télémétrie Linux → Décision)',
      budgetLabel: 'Budget d’inférence bout-en-bout',
      budgetSla: '28,4 ms < 50 ms SLA',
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
      policyBadge: 'Matrice de Gouvernance SOAR',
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
      kicker: 'Gouvernance & Risques • Architecture à Deux Niveaux',
      title: 'Défis Adversariaux & Bouclier de Gouvernance Humaine',
      subtitle:
        'Déployer l’IA en cybersécurité expose le défenseur à de nouveaux risques symétriques. La sûreté opérationnelle repose sur un socle unifié de transparence et de contrôle humain.',
      topTierLabel: 'Niveau Supérieur · Menaces Adversariales & Double Usage',
      attackSurfaceLabel: 'Surface d’attaque',
      countermeasureLabel: 'Contre-mesure',
      topRisks: [
        {
          id: 'RISK-01',
          category: 'Surface d’attaque ML',
          title: 'Évasion Adversariale & Empoisonnement des Données',
          riskLevel: 'Critique',
          threat:
            'Des attaquants injectent du bruit calibré (padding, temporisation) ou empoisonnent les journaux d’entraînement pour déplacer le seuil τ.',
          defense:
            'Entraînement adversarial (PGD), surveillance de dérive PSI et validation cryptographique des jeux nominaux.',
        },
        {
          id: 'RISK-02',
          category: 'Asymétrie Offensive',
          title: 'Militarisation de l’IA Offensive (Dual-Use)',
          riskLevel: 'Élevé',
          threat:
            'Les adversaires utilisent des LLM et agents autonomes pour découvrir des failles et générer des charges polymorphes à l’échelle industrielle.',
          defense:
            'Détection comportementale agnostique à la syntaxe et ensembles multi-modèles corrélant syscalls et flux réseau.',
        },
      ],
      foundationLabel: 'Socle Architectural · Le Bouclier de Gouvernance',
      foundationTitle: 'Supervision Human-in-the-Loop & Transparence SHAP',
      foundationSubtitle:
        'L’IA compresse la fatigue d’alerte et accélère le diagnostic sans jamais se substituer au jugement stratégique de l’analyste.',
      foundationPillars: [
        {
          title: 'Supervision Human-in-the-Loop (HITL)',
          badge: 'Zéro Self-DoS',
          desc: 'Toute action à fort rayon d’impact (isolation de nœud critique, révocation root) exige une validation explicite avec rollback en un clic.',
        },
        {
          title: 'Transparence & Auditabilité SHAP',
          badge: 'Conformité Loi 18-07 / RGPD',
          desc: 'Chaque score d’anomalie est décomposé en facteurs techniques vérifiables, avec pseudonymisation locale des identifiants personnels.',
        },
      ],
    },
    slide7: {
      kicker: 'Synthèse Stratégique • Trajectoire Évolutive',
      title: 'Conclusion & Feuille de Route Stratégique',
      subtitle:
        'Face à l’industrialisation des cyberattaques assistées par l’IA, l’intégration d’une défense explicable et gouvernée devient une nécessité structurelle.',
      timelineTitle: 'Progression stratégique en 3 horizons',
      horizonLabel: 'Horizon',
      stages: [
        {
          stage: 'Étape 01',
          tag: 'Impact Principal',
          title: 'SOC Augmenté par l’IA',
          desc: 'Élimination de la fatigue d’alerte (-93 % de faux positifs) et compression du temps de réponse (MTTR) de plusieurs heures à quelques millisecondes.',
          metric: '4,5 h → 180 ms',
        },
        {
          stage: 'Étape 02',
          tag: 'Impératif Marché',
          title: 'Combattre l’IA par l’IA',
          desc: 'Avec l’essor des applications générées par IA et la découverte automatisée de vulnérabilités, seule une défense intelligente égale la vélocité des attaquants.',
          metric: 'Défense vitesse machine',
        },
        {
          stage: 'Étape 03',
          tag: 'Prochaine Frontière',
          title: 'SOC Agentique Autonome & Résilience Post-Quantique',
          desc: 'Apprentissage fédéré inter-organisations, sondes noyau eBPF à faible empreinte et télémétrie signée résistante aux menaces post-quantiques.',
          metric: 'Fédéré + PQC',
        },
      ],
      ctaDashboard: 'Lancer la Démo Live (/dashboard)',
      ctaReports: 'Module Rapports',
      defenseBadge: 'Prêt pour Questions & Démo Jury',
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • Console Autonome de Réponse',
      headerSubtitle: 'Nœud surveillé : prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS • Kernel 6.8)',
      backToDeck: 'Retour à la présentation',
      exportSnapshot: 'Exporter l’état JSON',
      exportedToast: 'Instantané forensique exporté (JSON)',
      scenarioTitle: 'Labo Télémétrie 36 Sondes • SSH Brute-Force, C2 & Cryptojacking',
      controls: {
        play: 'Démarrer',
        pause: 'Pause',
        step: 'Pas suivant',
        reset: 'Réinitialiser',
        speed: 'Vitesse',
        injectAttack: 'Injecter Pic d’Attaque',
        scenariosLabel: 'Scénarios d’attaque :',
        scenarios: {
          ssh_cryptojack: 'SSH + Cryptojacking',
          dns_c2: 'Tunnel DNS + Balise C2',
          priv_esc: 'Escalade de Privilèges',
        },
      },
      kpis: {
        anomalyScore: 'Score d’anomalie Autoencoder',
        anomalySub: 'Seuil critique τ = 0.720',
        eventsAnalyzed: 'Événements analysés',
        eventsSub: 'Flux /var/log/auth.log · auditd',
        activeThreats: 'Menaces actives',
        activeThreatsSubCont: 'Neutralisées via SOAR',
        activeThreatsSubWatch: 'MITRE T1110 / T1496 / T1055',
        mttr: 'Latence détection → action',
        mttrSubCont: 'Playbook #PB-1496 exécuté',
        mttrSubWatch: 'SLA d’inférence < 50 ms',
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
        sparklineLabel: 'Trajectoire MSE',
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
        dismissAuditMsg: 'Alerte d’anomalie classée comme faux positif par l’analyste',
      },
      matrix: {
        title: 'Matrice de Télémétrie SOC en Direct (36 Sondes)',
        subtitle: 'Cliquez sur une sonde pour inspecter ses poids SHAP dans le moteur XAI',
        searchPlaceholder: 'Filtrer par ID, sonde, cible ou MITRE…',
        filters: {
          all: 'Toutes (36)',
          activeThreat: 'Menaces Actives',
          contained: 'Isolées par IA',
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
          target: 'Nœud / Port Cible',
          score: 'Score AE',
          status: 'Statut',
          latency: 'Latence',
        },
        statuses: {
          activeThreat: 'MENACE ACTIVE',
          contained: 'ISOLÉ PAR IA',
          watch: 'SOUS SURVEILLANCE',
          nominal: 'NOMINAL',
        },
        emptyState: 'Aucune sonde ne correspond aux filtres sélectionnés.',
      },
    },
    reports: {
      kicker: 'Module Futur • Architecture Extensible',
      title: 'Générateur de Rapports Forensiques & Académiques',
      subtitle:
        'Espace réservé à l’exportation cryptographiquement signée des journaux d’incidents, preuves SHAP et annexes LaTeX pour l’audit SOC et la documentation académique.',
      statusBadge: 'Feuille de route v2.0 • En cours de spécification',
      plannedTitle: 'Formats d’exportation prévus',
      schemaReady: 'Schéma prêt',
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
        'Engineering a next-generation Security Operations Center (SOC) combining unsupervised behavioral anomaly detection, SHAP explainability, and Human-in-the-Loop SOAR containment.',
      authorLabel: 'Presented by',
      courseLabel: 'Course Module',
      institutionLabel: 'Institution',
      problematiqueLabel: 'Core Research Question (Problématique)',
      problematiqueText:
        'How can we overcome Zero-Day blindness and ~70% false-positive alert fatigue in static rule-based SOCs while preserving XAI auditability and human authority over critical containment?',
      startDeckBtn: 'Explore Presentation',
      openSocBtn: 'Launch Live SOC Simulator',
      archStackTitle: '3-Layer System Architecture',
      archStackSubtitle: 'Real-time Pipeline · Ubuntu 24.04 LTS',
      archLayers: [
        {
          layer: 'L1',
          title: 'Telemetry & Logs',
          detail: 'Live /var/log/auth.log, auditd & eBPF kernel probes',
          badge: '1.2 ms ingest',
        },
        {
          layer: 'L2',
          title: 'Unsupervised AI + SHAP',
          detail: 'Deep Autoencoder (MSE > τ) + local SHAP φᵢ attribution',
          badge: 'τ = 0.720',
        },
        {
          layer: 'L3',
          title: 'SOAR Containment',
          detail: 'iptables & SIGKILL playbooks under HITL governance',
          badge: '< 200 ms',
        },
      ],
    },
    slide2: {
      kicker: 'Causal Mapping • Attack Vectors → AI Countermeasures',
      title: 'Threat Landscape & Causal AI Defense',
      subtitle:
        'Static signature-based SIEM/IDS stacks collapse against unseen payloads. AEGIS directly maps each high-risk attack vector to a targeted behavioral AI countermeasure.',
      treeAttackHeader: 'Specific Attack Vector',
      treeFixHeader: 'AI Countermeasure & Fix',
      causalMappings: [
        {
          id: 'V-01',
          attackTitle: 'Zero-Day Exploits (No Signatures)',
          attackDetail:
            'Novel or polymorphic payloads completely invisible to static SHA-256 blocklists and legacy YARA rules.',
          fixTitle: 'Unsupervised Autoencoder (Detects behavioral deviation)',
          fixDetail:
            'Models nominal server behavior exclusively and surfaces structural anomalies when L(x, x̂) > τ.',
        },
        {
          id: 'V-02',
          attackTitle: 'Distributed SSH Brute-Force',
          attackDetail:
            'Low-and-slow distributed probes that evade fixed rate thresholds and flood analysts with false alerts.',
          fixTitle: 'Temporal Entropy Analysis (Spots bot timing & cuts 85% false positives)',
          fixDetail:
            'Quantifies inter-arrival packet entropy and ASN provenance graphs to isolate automated credential sprays.',
        },
        {
          id: 'V-03',
          attackTitle: 'Stealth Cryptojacking (Port 3333 / LotL)',
          attackDetail:
            'Hidden binary execution (/tmp/.sysd/xmrig) staged via legitimate tools (curl, bash) to Stratum mining pools.',
          fixTitle: 'LSTM + SHAP Attribution (Isolates rogue process in milliseconds)',
          fixDetail:
            'Correlates parent-child syscall chains and delivers SHAP root-cause weights before targeted PID kill.',
        },
      ],
      comparisonTitle: 'Operational Benchmark: Legacy Static Rules vs. AI-Driven Defense',
      modeLegacy: 'Legacy Static Rules',
      modeAi: 'AI-Driven Defense (AEGIS)',
      comparisonMetrics: [
        { label: 'False positive rate', legacyValue: '68% – 74%', aiValue: '4.2% (-93%)' },
        { label: 'MTTD (Detection)', legacyValue: '19.4 hours', aiValue: '1.8 sec' },
        { label: 'MTTR (Containment)', legacyValue: '4.5 hours', aiValue: '180 ms' },
        { label: 'Zero-Day coverage', legacyValue: '~12%', aiValue: '94.6%' },
      ],
    },
    slide3: {
      kicker: 'Detection Architecture • ML & XAI Pipeline',
      title: 'Behavioral Detection & Explainable AI',
      subtitle:
        'Select each stage of the inference pipeline to inspect its mathematical formulation, latency budget, and how XAI bridges model output to SOC analyst trust.',
      pipelineTitle: 'Real-time inference pipeline (Linux Telemetry → Decision)',
      budgetLabel: 'Total End-to-End Inference Budget',
      budgetSla: '28.4 ms < 50 ms SLA',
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
      policyBadge: 'SOAR Governance Matrix',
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
      kicker: 'Governance & Risk • Two-Tier Architecture',
      title: 'Adversarial Risks & Human Governance Shield',
      subtitle:
        'Deploying defensive AI introduces symmetric adversarial risks. Operational safety demands a unified architectural foundation of human oversight and explainable transparency.',
      topTierLabel: 'Top Tier · Adversarial & Dual-Use Threats',
      attackSurfaceLabel: 'Attack Surface',
      countermeasureLabel: 'Countermeasure',
      topRisks: [
        {
          id: 'RISK-01',
          category: 'ML Attack Surface',
          title: 'Adversarial Evasion & Data Poisoning',
          riskLevel: 'Critical',
          threat:
            'Attackers craft low-entropy padding or poison baseline logs to shift the Autoencoder boundary τ and evade detection.',
          defense:
            'Adversarial training (PGD), PSI concept-drift monitoring, and cryptographically verified nominal training sets.',
        },
        {
          id: 'RISK-02',
          category: 'Offensive Asymmetry',
          title: 'Offensive AI Weaponization (Dual-Use)',
          riskLevel: 'High',
          threat:
            'Threat actors leverage LLMs and autonomous agents for rapid vulnerability discovery and polymorphic payload synthesis.',
          defense:
            'Syntax-agnostic behavioral detection and multi-model ensembles correlating kernel syscalls with network flows.',
        },
      ],
      foundationLabel: 'Foundation Tier · The Governance Shield',
      foundationTitle: 'Human-in-the-Loop Oversight & SHAP Transparency',
      foundationSubtitle:
        'AI dramatically reduces analyst workload and alert fatigue without ever replacing human strategic judgment.',
      foundationPillars: [
        {
          title: 'Human-in-the-Loop Oversight (HITL)',
          badge: 'Zero Self-DoS',
          desc: 'High-blast-radius containment (critical node isolation, root revocation) requires explicit operator approval with one-click rollback.',
        },
        {
          title: 'SHAP Transparency & Privacy Compliance',
          badge: 'Law 18-07 / GDPR',
          desc: 'Every anomaly score exposes verifiable mathematical attributions alongside edge pseudonymization of user identifiers.',
        },
      ],
    },
    slide7: {
      kicker: 'Strategic Synthesis • Horizon Timeline',
      title: 'Conclusion & Ascending Strategic Roadmap',
      subtitle:
        'As AI-accelerated software and automated offensive tooling proliferate, explainable and human-governed AI defense becomes a foundational necessity.',
      timelineTitle: '3-Stage Strategic Progression',
      horizonLabel: 'Horizon',
      stages: [
        {
          stage: 'Stage 01',
          tag: 'Core Impact',
          title: 'AI-Augmented SOC',
          desc: 'Eliminating alert fatigue (-93% false positives) and compressing incident response time (MTTR) from hours to milliseconds.',
          metric: '4.5 h → 180 ms',
        },
        {
          stage: 'Stage 02',
          tag: 'Market Imperative',
          title: 'Fighting AI with AI',
          desc: 'With the surge of AI-built applications and AI-powered vulnerability discovery, intelligent defense is mandatory to match attacker speed.',
          metric: 'Machine-Speed Defense',
        },
        {
          stage: 'Stage 03',
          tag: 'Next Frontier',
          title: 'Autonomous Agentic SOC & Post-Quantum Resilience',
          desc: 'Cross-campus federated threat learning, low-overhead eBPF kernel probes, and post-quantum signed forensic telemetry.',
          metric: 'Federated + PQC',
        },
      ],
      ctaDashboard: 'Launch Live Q&A Demo (/dashboard)',
      ctaReports: 'Academic Reports',
      defenseBadge: 'Ready for Jury Questions & Live Demo',
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • Autonomous Response Console',
      headerSubtitle: 'Monitored node: prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS • Kernel 6.8)',
      backToDeck: 'Back to Presentation',
      exportSnapshot: 'Export JSON Snapshot',
      exportedToast: 'Forensic state snapshot exported (JSON)',
      scenarioTitle: '36-Probe Telemetry Lab • SSH Brute-Force, C2 & Cryptojacking',
      controls: {
        play: 'Play Stream',
        pause: 'Pause',
        step: 'Step Event',
        reset: 'Reset',
        speed: 'Speed',
        injectAttack: 'Inject Attack Spike',
        scenariosLabel: 'Attack Scenarios:',
        scenarios: {
          ssh_cryptojack: 'SSH + Cryptojacking',
          dns_c2: 'DNS Tunnel + C2 Beacon',
          priv_esc: 'Privilege Escalation',
        },
      },
      kpis: {
        anomalyScore: 'Autoencoder Anomaly Score',
        anomalySub: 'Critical threshold τ = 0.720',
        eventsAnalyzed: 'Events Analyzed',
        eventsSub: '/var/log/auth.log · auditd stream',
        activeThreats: 'Active Threats',
        activeThreatsSubCont: 'Mitigated via SOAR',
        activeThreatsSubWatch: 'MITRE T1110 / T1496 / T1055',
        mttr: 'Detect → Contain Latency',
        mttrSubCont: 'Playbook #PB-1496 executed',
        mttrSubWatch: 'Inference SLA < 50 ms',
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
        sparklineLabel: 'MSE Trajectory',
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
        dismissAuditMsg: 'Analyst marked anomaly alert as dismissed / suppressed',
      },
      matrix: {
        title: 'Live SOC Telemetry Matrix (36 Security Probes)',
        subtitle: 'Click any probe row to inspect its live SHAP breakdown in the XAI engine',
        searchPlaceholder: 'Filter by ID, probe, target, or MITRE…',
        filters: {
          all: 'All 36 Probes',
          activeThreat: 'Active Threats',
          contained: 'AI Contained',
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
          id: 'Probe ID',
          domain: 'Domain',
          probe: 'Security Probe',
          target: 'Target Node / Port',
          score: 'AE Score',
          status: 'Status',
          latency: 'Latency',
        },
        statuses: {
          activeThreat: 'ACTIVE THREAT',
          contained: 'AI CONTAINED',
          watch: 'ANOMALY WATCH',
          nominal: 'NOMINAL',
        },
        emptyState: 'No telemetry probes match the selected filter.',
      },
    },
    reports: {
      kicker: 'Future Module • Extensible Architecture',
      title: 'Forensic & Academic Report Generator',
      subtitle:
        'Reserved workspace for cryptographically signed incident exports, SHAP evidence bundles, and reproducible LaTeX appendices.',
      statusBadge: 'Roadmap v2.0 • Specification Phase',
      plannedTitle: 'Planned export pipelines',
      schemaReady: 'Schema Ready',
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
        'تصميم مركز عمليات أمني (SOC) يجمع بين الكشف السلوكي غير الخاضع للإشراف، والذكاء القابل للتفسير (SHAP)، والاحتواء المؤتمت SOAR تحت الرقابة البشرية.',
      authorLabel: 'إعداد الطالب',
      courseLabel: 'المقياس',
      institutionLabel: 'المؤسسة الجامعية',
      problematiqueLabel: 'إشكالية البحث',
      problematiqueText:
        'كيف يمكن تجاوز العمى تجاه هجمات اليوم الصفر (Zero-Day) وإرهاق الإنذارات الكاذبة (≈ 70%) في الأنظمة التقليدية، مع ضمان شفافية التفسير XAI والسيادة البشرية على قرارات العزل؟',
      startDeckBtn: 'استعراض البحث',
      openSocBtn: 'تشغيل محاكي SOC',
      archStackTitle: 'معمارية النظام من 3 طبقات',
      archStackSubtitle: 'معالجة لحظية · Ubuntu 24.04 LTS',
      archLayers: [
        {
          layer: 'L1',
          title: 'القياس والسجلات',
          detail: 'تدفق /var/log/auth.log و auditd ومجسات النواة eBPF',
          badge: '1.2 ms استيعاب',
        },
        {
          layer: 'L2',
          title: 'ذكاء غير مُشرف + SHAP',
          detail: 'شبكة Autoencoder (MSE > τ) + تفسير الأوزان SHAP φᵢ',
          badge: 'τ = 0.720',
        },
        {
          layer: 'L3',
          title: 'الاحتواء الذكي SOAR',
          detail: 'بروتوكولات iptables و SIGKILL ضمن حوكمة HITL',
          badge: '< 200 ms',
        },
      ],
    },
    slide2: {
      kicker: 'تحليل سببي • نواقل الهجوم ← الحل الذكي',
      title: 'مشهد التهديدات والرد السلوكي بالذكاء الاصطناعي',
      subtitle:
        'تنهار الأنظمة التقليدية المعتمدة على التواقيع أمام الهجمات غير المعروفة؛ حيث يربط AEGIS كل ناقل هجوم بآلية كشف وعزل ذكية مخصصة.',
      treeAttackHeader: 'ناقل الهجوم الحرج',
      treeFixHeader: 'المعالجة والرد بالذكاء الاصطناعي',
      causalMappings: [
        {
          id: 'V-01',
          attackTitle: 'استغلال اليوم الصفر (دون تواقيع مسبقة)',
          attackDetail:
            'ثغرات وحمولات مستحدثة أو متعددة الأشكال غير مرئية تماماً لقوائم بصمات SHA-256 وقواعد YARA.',
          fixTitle: 'نموذج Autoencoder غير خاضع للإشراف (رصد الانحراف السلوكي)',
          fixDetail:
            'يتعلم السلوك الطبيعي للخادم فقط ويرصد أي انحراف هيكلي فورياً عبر المعادلة L(x, x̂) > τ.',
        },
        {
          id: 'V-02',
          attackTitle: 'هجوم SSH موزع بالقوة الغاشمة',
          attackDetail:
            'هجمات بطيئة وموزعة تتجاوز العتبات الثابتة وتُغرق المحللين بالإنذارات الكاذبة.',
          fixTitle: 'تحليل الإنتروبيا الزمنية (كشف توقيت الروبوتات وخفض 85% من الإنذارات الكاذبة)',
          fixDetail:
            'قياس الإنتروبيا الزمنية بين المحاولات وربطها بمخطط المصادر لفرز الأتمتة الخبيثة بدقة.',
        },
        {
          id: 'V-03',
          attackTitle: 'التعدين الخفي (منفذ 3333 / LotL)',
          attackDetail:
            'تشغيل خفي لبرمجية التعدين (/tmp/.sysd/xmrig) عبر أدوات نظام شرعية والاتصال بمجمع Stratum.',
          fixTitle: 'شبكة LSTM + إسناد SHAP (عزل العملية الخبيثة في أجزاء من الثانية)',
          fixDetail:
            'تتبع تسلسل العمليات الأب-الابن وتقديم تفسير SHAP قبل إنهاء العملية الخبيثة خلال أجزاء من الثانية.',
        },
      ],
      comparisonTitle: 'مقارنة تشغيلية: القواعد الثابتة مقابل الدفاع المعزز بالذكاء الاصطناعي',
      modeLegacy: 'القواعد الثابتة (Legacy SOC)',
      modeAi: 'الدفاع الذكي (AEGIS AI-SOC)',
      comparisonMetrics: [
        { label: 'الإنذارات الكاذبة', legacyValue: '68% – 74%', aiValue: '4.2% (-93%)' },
        { label: 'متوسط زمن الكشف (MTTD)', legacyValue: '19.4 ساعة', aiValue: '1.8 ثانية' },
        { label: 'متوسط زمن العزل (MTTR)', legacyValue: '4.5 ساعة', aiValue: '180 ms' },
        { label: 'تغطية Zero-Day', legacyValue: '~12%', aiValue: '94.6%' },
      ],
    },
    slide3: {
      kicker: 'معمارية الكشف • خط معالجة التعلم العميق',
      title: 'الكشف السلوكي والذكاء الاصطناعي القابل للتفسير',
      subtitle:
        'انقر على كل مرحلة في خط المعالجة لاستعراض الصياغة الرياضية وزمن الاستدلال ودور التفسير في بناء ثقة المحلل الأمني.',
      pipelineTitle: 'خط الاستدلال اللحظي (سجلات لينكس ← القرار الأمني)',
      budgetLabel: 'ميزانية زمن الاستدلال الشامل',
      budgetSla: '28.4 ms < 50 ms SLA',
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
      policyBadge: 'مصفوفة حوكمة SOAR',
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
      kicker: 'الحوكمة والمخاطر • معمارية ثنائية المستويات',
      title: 'التحديات العدائية ودرع الحوكمة البشرية',
      subtitle:
        'يفتح توظيف الذكاء الاصطناعي الدفاعي سطح هجوم متماثلاً. لذا ترتكز السلامة التشغيلية على قاعدة معمارية موحدة تجمع بين الرقابة البشرية والشفافية.',
      topTierLabel: 'المستوى العلوي · المخاطر العدائية والاستخدام المزدوج',
      attackSurfaceLabel: 'سطح الهجوم',
      countermeasureLabel: 'التدبير المضاد',
      topRisks: [
        {
          id: 'RISK-01',
          category: 'أمن نماذج التعلم',
          title: 'التهرب العدائي وتسميم البيانات',
          riskLevel: 'حرج',
          threat:
            'يحاول المهاجمون حقن تشويش محسوب في التوقيت أو تسميم بيانات التدريب لتغيير عتبة الكشف τ.',
          defense:
            'التدريب العدائي (PGD)، ومراقبة انحراف التوزيع (PSI)، والتحقق التشفيري من سجلات الأساس.',
        },
        {
          id: 'RISK-02',
          category: 'عدم التماثل الهجومي',
          title: 'تسليح الذكاء الاصطناعي الهجومي (Dual-Use)',
          riskLevel: 'عالٍ',
          threat:
            'يستخدم المهاجمون النماذج اللغوية والوكلاء الذكيين لاكتشاف الثغرات وتوليد برمجيات خبيثة متغيرة آلياً.',
          defense:
            'كشف سلوكي مستقل عن البصمة النصية ونماذج مجمعة تربط نداءات النواة بتدفقات الشبكة.',
        },
      ],
      foundationLabel: 'القاعدة التأسيسية · درع الحوكمة',
      foundationTitle: 'إشراف الإنسان في الحلقة (HITL) وشفافية SHAP',
      foundationSubtitle:
        'يقلص الذكاء الاصطناعي عبء العمل وإرهاق التنبيهات عن المحلل دون أن يحل محل الحكم البشري الاستراتيجي.',
      foundationPillars: [
        {
          title: 'الرقابة البشرية في الحلقة (HITL)',
          badge: 'منع التعطيل الذاتي',
          desc: 'أي إجراء واسع التأثير (عزل خادم حرج أو تعطيل حساب امتيازات) يتطلب مصادقة المحلل مع إمكانية التراجع الفوري.',
        },
        {
          title: 'شفافية SHAP والامتثال للخصوصية',
          badge: 'القانون 18-07 / GDPR',
          desc: 'كل درجة شذوذ مرفقة بتفكيك رياضي واضح للمؤشرات، مع تعمية معرفات المستخدمين محلياً دون تسريب سحابي.',
        },
      ],
    },
    slide7: {
      kicker: 'الخلاصة الاستراتيجية • خط التطور الزمني',
      title: 'الخاتمة وخارطة الطريق الاستراتيجية',
      subtitle:
        'مع التسارع الهائل في التطبيقات المبنية بالذكاء الاصطناعي واكتشاف الثغرات آلياً، يصبح الدفاع الذكي القابل للتفسير ضرورة حتمية.',
      timelineTitle: 'مسار التطور الاستراتيجي عبر 3 مراحل',
      horizonLabel: 'الأفق',
      stages: [
        {
          stage: 'المرحلة 01',
          tag: 'الأثر الجوهري',
          title: 'مركز عمليات أمني معزز بالذكاء (AI-Augmented SOC)',
          desc: 'القضاء على إرهاق التنبيهات (-93% إنذارات كاذبة) وتقليص زمن الاستجابة (MTTR) من ساعات إلى أجزاء من الثانية.',
          metric: '4.5 ساعة ← 180 ms',
        },
        {
          stage: 'المرحلة 02',
          tag: 'حتمية السوق',
          title: 'مواجهة الذكاء الاصطناعي بالذكاء الاصطناعي',
          desc: 'مع طفرة البرمجيات المولدة بالذكاء الاصطناعي واكتشاف الثغرات آلياً، لا يمكن مجاراة سرعة المهاجمين إلا بدفاع ذكي مماثل.',
          metric: 'دفاع بسرعة الآلة',
        },
        {
          stage: 'المرحلة 03',
          tag: 'الأفق القادم',
          title: 'SOC الوكيل المستقل والصمود ما بعد الكمّي',
          desc: 'تعلم فيدرالي آمن بين المؤسسات، مجسات نواة eBPF خفيفة الوزن، وتدقيق جنائي مقاوم للحوسبة الكمومية.',
          metric: 'تعلّم فيدرالي + PQC',
        },
      ],
      ctaDashboard: 'تشغيل العرض التفاعلي (/dashboard)',
      ctaReports: 'وحدة التقارير',
      defenseBadge: 'جاهز لمناقشة اللجنة والعرض المباشر',
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • منصة الاستجابة الذكية المستقلة',
      headerSubtitle: 'العقدة المراقبة: prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS • Kernel 6.8)',
      backToDeck: 'العودة إلى العرض',
      exportSnapshot: 'تصدير الحالة (JSON)',
      exportedToast: 'تم تصدير اللقطة الجنائية بنجاح (JSON)',
      scenarioTitle: 'مختبر القياس الأمني (36 مجساً) • SSH Brute-Force و C2 والتعدين الخفي',
      controls: {
        play: 'تشغيل',
        pause: 'إيقاف مؤقت',
        step: 'خطوة واحدة',
        reset: 'إعادة ضبط',
        speed: 'السرعة',
        injectAttack: 'حقن ذروة هجوم',
        scenariosLabel: 'سيناريوهات الهجوم:',
        scenarios: {
          ssh_cryptojack: 'SSH + تعدين خفي',
          dns_c2: 'نفق DNS + إشارة C2',
          priv_esc: 'تصعيد الصلاحيات',
        },
      },
      kpis: {
        anomalyScore: 'درجة شذوذ Autoencoder',
        anomalySub: 'العتبة الحرجة τ = 0.720',
        eventsAnalyzed: 'الأحداث المحللة',
        eventsSub: 'تدفق /var/log/auth.log · auditd',
        activeThreats: 'التهديدات النشطة',
        activeThreatsSubCont: 'تم احتواؤها عبر SOAR',
        activeThreatsSubWatch: 'MITRE T1110 / T1496 / T1055',
        mttr: 'زمن الكشف ← الاحتواء',
        mttrSubCont: 'تنفيذ البروتوكول #PB-1496',
        mttrSubWatch: 'سقف الاستدلال < 50 ms',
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
        sparklineLabel: 'مسار خطأ MSE',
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
        dismissAuditMsg: 'صنّف المحلل التنبيه على أنه إنذار كاذب وتم تجاهله',
      },
      matrix: {
        title: 'مصفوفة القياس الأمني الحية (36 مجسّ مراقبة)',
        subtitle: 'انقر على أي مجسّ لعرض تفاصيل أوزان SHAP الخاصة به في محرك التفسير XAI',
        searchPlaceholder: 'تصفية حسب المعرّف، المجس، الهدف أو MITRE…',
        filters: {
          all: 'الكل (36)',
          activeThreat: 'تهديدات نشطة',
          contained: 'معزولة بالذكاء',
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
          target: 'العقدة / المنفذ الهدف',
          score: 'درجة AE',
          status: 'الحالة',
          latency: 'الكمون',
        },
        statuses: {
          activeThreat: 'تهديد نشط',
          contained: 'معزول بالذكاء',
          watch: 'مراقبة شذوذ',
          nominal: 'طبيعي',
        },
        emptyState: 'لا توجد مجسات مطابقة لمعايير التصفية الحالية.',
      },
    },
    reports: {
      kicker: 'وحدة مستقبلية • معمارية قابلة للتوسع',
      title: 'مولد التقارير الجنائية والأكاديمية',
      subtitle:
        'مساحة مخصصة لتصدير تقارير الحوادث الموقعة رقمياً، وأدلة SHAP، وملاحق LaTeX للبحث الأكاديمي والتدقيق الأمني.',
      statusBadge: 'خارطة الطريق v2.0 • قيد التوصيف',
      plannedTitle: 'صيغ التصدير المخطط لها',
      schemaReady: 'المخطط جاهز',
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
