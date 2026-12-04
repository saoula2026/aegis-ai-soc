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
    treeRootLabel: string;
    treeAttackHeader: string;
    treeAiHeader: string;
    treeFixHeader: string;
    causalMappings: Array<{
      id: string;
      attackTitle: string;
      attackDetail: string;
      aiLayer: string;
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
    xaiNoteTitle: string;
    xaiNoteBody: string;
    xaiScopeTitle: string;
    xaiScopeBody: string;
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
      university: 'Université de Tissemsilt',
      faculty: 'Faculté des Sciences et de la Technologie',
      degree: 'Master 1 Intelligence Artificielle',
      course: 'Module : Technologies Émergentes',
      teamMembers: ['Saoula Youcef Abderrazak', 'Hallali IzzeDdine', 'Boughna Samir'],
      presentationTitle: 'Systèmes de Cybersécurité Améliorés par l’IA',
      presentationSubtitle:
        'Apprentissage profond non supervisé, IA explicable (SHAP dans XAI) et réponse automatisée SOAR encadrée par HITL.',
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
      { id: 3, shortTitle: 'Arbre Menaces → IA' },
      { id: 4, shortTitle: 'Pipeline Unifié IA & XAI' },
      { id: 5, shortTitle: 'SOAR & Supervision HITL' },
      { id: 6, shortTitle: 'Labo AI-SOC en Direct' },
      { id: 7, shortTitle: 'Défis & Gouvernance' },
    ],
    slide1: {
      kicker: 'Soutenance Académique • Master 1 Intelligence Artificielle',
      title: 'Systèmes de Cybersécurité Améliorés par l’IA',
      subtitle:
        'Architecture de défense combinant apprentissage profond non supervisé, IA explicable (attribution SHAP au sein de la couche XAI) et réponse automatisée SOAR sous supervision humaine HITL.',
      teamLabel: 'Équipe de recherche',
      courseLabel: 'Module',
      institutionLabel: 'Établissement',
      problematiqueLabel: 'Problématique centrale',
      problematiqueText:
        'Comment dépasser l’aveuglement aux attaques Zero-Day et la fatigue liée aux faux positifs (~70 %) des SOC statiques, tout en assurant la transparence XAI et le contrôle humain sur les décisions critiques ?',
      startDeckBtn: 'Explorer la présentation',
      openSocBtn: 'Ouvrir le Labo SOC',
      archStackTitle: 'Architecture du système en 3 couches',
      archStackSubtitle: 'Pipeline temps réel · Ubuntu 24.04 LTS',
      archLayers: [
        {
          layer: 'C1',
          title: 'Télémétrie & Journaux',
          detail: 'Flux /var/log/auth.log, auditd et sondes noyau eBPF',
          metricValue: '1,2 ms',
          metricLabel: 'ingestion',
        },
        {
          layer: 'C2',
          title: 'IA Non Supervisée + XAI (SHAP)',
          detail: 'Autoencoder profond (MSE > τ) et attribution locale SHAP',
          metricValue: 'τ = 0,720',
          metricLabel: 'seuil',
        },
        {
          layer: 'C3',
          title: 'Confinement SOAR + HITL',
          detail: 'Playbooks iptables et SIGKILL sous gouvernance humaine',
          metricValue: '< 200 ms',
          metricLabel: 'action',
        },
      ],
    },
    slide2: {
      kicker: 'Vision & Cap Stratégique • Pourquoi ce projet',
      title: 'Objectif, Valeur & Feuille de Route',
      subtitle:
        'Passer d’une supervision réactive submergée d’alertes manuelles à une défense intelligente, explicable et gouvernée par l’analyste.',
      whyLabel: 'Pourquoi nous sommes ici',
      whyText:
        'Les équipes SOC traditionnelles consacrent la majorité de leur temps à trier manuellement des faux positifs pendant que les attaques automatisées progressent en quelques secondes.',
      goalLabel: 'Objectif du système',
      goalText:
        'Réduire drastiquement la fatigue d’alerte, détecter les déviations comportementales inédites et automatiser le confinement sûr sans jamais retirer le jugement humain sur les actifs critiques.',
      timelineTitle: 'Trajectoire stratégique en 3 horizons',
      horizonLabel: 'Horizon',
      stages: [
        {
          stage: 'Phase 01',
          tag: 'Impact immédiat',
          title: 'SOC Augmenté par l’IA',
          desc: 'Filtrage comportemental réduisant fortement les faux positifs et compression du temps moyen de réponse (MTTR) de plusieurs heures à quelques millisecondes.',
          metric: '4,5 h → 180 ms',
        },
        {
          stage: 'Phase 02',
          tag: 'Impératif opérationnel',
          title: 'Combattre l’IA par l’IA',
          desc: 'Avec l’essor des logiciels générés par IA et la découverte automatisée de vulnérabilités, seule une défense intelligente soutient la cadence des attaquants.',
          metric: 'Défense à vitesse machine',
        },
        {
          stage: 'Phase 03',
          tag: 'Horizon émergent',
          title: 'SOC Agentique Autonome & Résilience Post-Quantique',
          desc: 'Apprentissage fédéré inter-établissements, télémétrie noyau eBPF à faible empreinte et journaux forensiques signés résistants au post-quantique.',
          metric: 'Fédéré + Post-Quantique',
        },
      ],
      ctaNext: 'Voir l’arbre causal Menaces → IA',
      ctaDashboard: 'Accéder au Labo SOC',
    },
    slide3: {
      kicker: 'Cartographie Causale • Vecteurs d’Attaque → Réponse IA',
      title: 'Arbre Causal des Menaces & Rupture par l’IA',
      subtitle:
        'Chaque menace majeure est reliée directement au mécanisme d’IA qui la détecte et à sa voie de neutralisation, dépassant les limites des règles statiques.',
      treeRootLabel: 'Flux Télémétrie',
      treeAttackHeader: 'Vecteur d’attaque critique',
      treeAiHeader: 'Mécanisme de détection IA',
      treeFixHeader: 'Voie de remédiation',
      causalMappings: [
        {
          id: 'V-01',
          attackTitle: 'Exploits Zero-Day (Sans signature)',
          attackDetail:
            'Charges utiles inédites ou polymorphes totalement invisibles aux listes de hachage et règles statiques.',
          aiLayer: 'Autoencoder Non Supervisé',
          fixTitle: 'Détection d’écart comportemental',
          fixDetail:
            'Apprend la ligne de base normale et isole immédiatement toute anomalie dès que L(x, x̂) > τ.',
        },
        {
          id: 'V-02',
          attackTitle: 'Force Brute SSH Distribuée',
          attackDetail:
            'Sondes lentes ou distribuées contournant les compteurs fixes et générant des vagues de faux positifs.',
          aiLayer: 'Entropie Temporelle',
          fixTitle: 'Distinction automates vs humains',
          fixDetail:
            'Mesure la régularité temporelle des intervalles pour bloquer les scripts tout en coupant les faux positifs.',
        },
        {
          id: 'V-03',
          attackTitle: 'Cryptojacking Furtif (Port 3333 / Processus)',
          attackDetail:
            'Exécution dissimulée (/tmp/.sysd/xmrig) consommant le CPU et communiquant vers un pool Stratum :3333.',
          aiLayer: 'Corrélation LSTM + SHAP',
          fixTitle: 'Isolation chirurgicale du processus',
          fixDetail:
            'Relie la lignée d’appels suspects, explique les facteurs clés via SHAP et termine le PID ciblé.',
        },
      ],
      comparisonTitle: 'Comparaison directe : Approche Traditionnelle vs Défense IA',
      modeLegacy: 'SOC Traditionnel (Signatures & Tri Manuel)',
      modeAi: 'SOC Amélioré par l’IA (AEGIS)',
      comparisonMetrics: [
        { label: 'Faux positifs', legacyValue: '~70 % (fatigue)', aiValue: '~4,2 % (-93 %)' },
        { label: 'Détection (MTTD)', legacyValue: 'Lente (heures)', aiValue: 'Rapide (~1,8 s)' },
        { label: 'Réponse (MTTR)', legacyValue: 'Manuelle (heures)', aiValue: 'Automatisée (~180 ms)' },
        { label: 'Couverture Zero-Day', legacyValue: 'Limitée aux signatures', aiValue: 'Comportementale (94,6 %)' },
      ],
    },
    slide4: {
      kicker: 'Architecture Unifiée • De la Télémétrie Brute à la Décision',
      title: 'Pipeline Unifié IA & Cybersécurité',
      subtitle:
        'Un enchaînement continu en quatre étages corrélés — et non des outils isolés — transformant les journaux Linux en preuves explicables en moins de 30 ms.',
      pipelineTitle: 'Flux unifié de bout en bout (cliquez sur un étage)',
      budgetLabel: 'Latence totale du pipeline',
      budgetSla: '28,4 ms < 50 ms SLA',
      stages: [
        {
          step: '01',
          name: 'Ingestion & Encodage des Caractéristiques',
          model: 'Parseur Syslog / Auditd + Fenêtres Temporelles',
          formula: 'H(Δt) = -Σ p(Δtᵢ)·log₂ p(Δtᵢ)',
          detail:
            'Analyse les journaux système par fenêtres glissantes et calcule l’entropie temporelle afin de distinguer la régularité mécanique des robots de la variabilité humaine.',
          outputTag: 'Vecteurs normalisés',
          latency: '1,2 ms',
        },
        {
          step: '02',
          name: 'Détection Non Supervisée & Zero-Day',
          model: 'Autoencoder + Isolation Forest',
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          detail:
            'L’Autoencoder est entraîné uniquement sur le comportement nominal : toute déviation structurelle (Zero-Day) provoque une forte erreur de reconstruction, complétée par Isolation Forest.',
          outputTag: 'Score d’anomalie',
          latency: '6,8 ms',
        },
        {
          step: '03',
          name: 'Corrélation Séquentielle Temporelle',
          model: 'Réseau Séquentiel LSTM',
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          detail:
            'Suit l’ordre chronologique des événements faibles (échecs SSH → connexion → téléchargement /tmp → socket :3333) pour reconstituer la chaîne d’attaque.',
          outputTag: 'Chaîne d’attaque',
          latency: '9,4 ms',
        },
        {
          step: '04',
          name: 'Explicabilité (XAI & SHAP)',
          model: 'Couche XAI · Attribution Locale SHAP',
          formula: 'f(x) = φ₀ + Σ φᵢ (attribution des variables)',
          detail:
            'XAI fournit la couche d’interprétabilité ; SHAP attribue la contribution exacte de chaque variable à la hausse du score d’anomalie pour l’audit forensique et la confiance de l’analyste.',
          outputTag: 'Preuve forensique',
          latency: '11,0 ms',
        },
      ],
      xaiNoteTitle: 'Rôle forensique de XAI et SHAP',
      xaiNoteBody:
        'SHAP explique précisément pourquoi l’alerte a monté (ex. +0,43 port Stratum :3333, +0,31 binaire caché dans /tmp), permettant une décision rapide et justifiée.',
      xaiScopeTitle: 'Précision méthodologique essentielle',
      xaiScopeBody:
        'XAI et SHAP constituent exclusivement une couche d’interprétabilité et d’attribution de variables : ce ne sont ni un paradigme d’entraînement ML, ni une validation croisée, ni une réduction de dimension par ACP (PCA).',
    },
    slide5: {
      kicker: 'Orchestration & Décision • Réponse Rapide sous Contrôle',
      title: 'SOAR & Supervision HITL',
      subtitle:
        'Associer la vitesse d’exécution de SOAR (Security Orchestration, Automation, and Response) à la gouvernance HITL (Human-in-the-Loop) pour éviter toute coupure critique injustifiée.',
      definitions: [
        {
          acronym: 'SOAR',
          fullName: 'SOAR (Security Orchestration, Automation, and Response)',
          role: 'Orchestre et automatise les actions rapides de confinement (pare-feu, arrêt de processus) en quelques millisecondes.',
        },
        {
          acronym: 'HITL',
          fullName: 'HITL (Human-in-the-Loop)',
          role: 'Maintient la validation humaine pour les événements ambigus ou critiques, comme une connexion administrateur suspecte ou l’isolation d’un serveur vital.',
        },
      ],
      loopTitle: 'Boucle cybernétique OODA augmentée',
      loopSteps: [
        {
          phase: '01 · Observer',
          title: 'Télémétrie continue',
          detail: 'Corrélation en direct de auth.log, des appels système eBPF et des flux réseau.',
        },
        {
          phase: '02 · Expliquer',
          title: 'Diagnostic XAI',
          detail: 'Score Autoencoder accompagné des facteurs SHAP justifiant l’anomalie.',
        },
        {
          phase: '03 · Arbitrer',
          title: 'Matrice de risque',
          detail: 'Exécution SOAR autonome vs validation HITL selon le rayon d’impact.',
        },
        {
          phase: '04 · Contenir',
          title: 'Action & Traçabilité',
          detail: 'Application réversible du confinement et journal d’audit immuable.',
        },
      ],
      policyTitle: 'Politique d’arbitrage : Automatisation SOAR vs Porte HITL',
      policyBadge: 'Matrice de Risque',
      tiers: [
        {
          tier: 'Niveau 1 · Impact Faible',
          confidence: 'Confiance ≥ 0,92',
          blastRadius: 'IP externe non critique',
          mode: 'SOAR Autonome (< 200 ms)',
          example: 'Blocage immédiat d’une source externe de force brute SSH.',
          command: 'iptables -I INPUT -s 185.220.101.47 -j DROP',
        },
        {
          tier: 'Niveau 2 · Impact Modéré',
          confidence: 'Confiance 0,75 – 0,91',
          blastRadius: 'Processus utilisateur isolé',
          mode: 'SOAR Autonome + Alerte',
          example: 'Arrêt du binaire illégitime de minage dans /tmp et purge du répertoire.',
          command: 'kill -9 48219 && rm -rf /tmp/.sysd',
        },
        {
          tier: 'Niveau 3 · Critique ou Ambigu (HITL)',
          confidence: 'Enjeu Production Élevé',
          blastRadius: 'Connexion admin suspecte / Serveur critique',
          mode: 'Approbation HITL Obligatoire',
          example: 'Vérifier une session administrateur suspecte ou isoler le serveur prod-ai-01 avant exécution.',
          command: 'usermod -L svc_ml && quarantine prod-ai-tissemsilt-01',
        },
      ],
    },
    slide6: {
      kicker: 'Démonstration Opérationnelle • Télémétrie & Remédiation',
      title: 'Aperçu du Labo AEGIS AI-SOC',
      subtitle:
        'Simulation interactive d’intrusion Linux : observez le terminal, l’attribution SHAP, la matrice de 36 sondes, les playbooks SOAR et la file HITL.',
      expandBtn: 'Ouvrir le Labo SOC complet (/dashboard)',
    },
    slide7: {
      kicker: 'Limites, Attaques Adversariales & Gouvernance',
      title: 'Défis & Matrice de Gouvernance',
      subtitle:
        'L’IA réduit la charge de travail et la fatigue d’alerte des analystes, sans jamais remplacer le jugement humain face aux risques adversariaux.',
      topTierLabel: 'Menaces contre l’IA et usage dual → Contre-mesures dédiées',
      attackSurfaceLabel: 'Risque identifié',
      countermeasureLabel: 'Garde-fou & Défense',
      topRisks: [
        {
          id: 'R-01',
          category: 'Sécurité des modèles de télémétrie',
          title: 'Empoisonnement des Données & Évasion Adversariale',
          riskLevel: 'Critique',
          threat:
            'Corruption des journaux d’entraînement nominaux (Data Poisoning) ou perturbation calibrée des variables (Evasion) pour abaisser le score sous le seuil τ.',
          distinctionNote:
            'Distinct de l’injection de prompt (Prompt Injection), qui cible les LLM textuels et agents à instructions plutôt que les modèles de télémétrie numérique.',
          defense:
            'Signature cryptographique HMAC des journaux, surveillance de dérive PSI et ré-entraînement adversarial contrôlé.',
        },
        {
          id: 'R-02',
          category: 'Asymétrie offensive',
          title: 'Usage Dual & Attaques Pilotées par l’IA',
          riskLevel: 'Élevé',
          threat:
            'Utilisation offensive de l’IA pour automatiser la découverte de failles et générer des charges polymorphes à grande vitesse.',
          distinctionNote:
            'L’asymétrie temporelle rend l’analyse manuelle insuffisante lorsque les variantes mutent à chaque exécution.',
          defense:
            'Détection comportementale agnostique à la syntaxe corrélant appels noyau eBPF, Autoencoder et séquences LSTM.',
        },
      ],
      foundationLabel: 'Socle de Gouvernance Humaine',
      foundationTitle: 'Supervision HITL & Transparence XAI / SHAP',
      foundationSubtitle:
        'L’IA assiste et accélère le SOC tout en préservant la responsabilité humaine sur les décisions critiques.',
      foundationPillars: [
        {
          title: 'Validation HITL sur les actions critiques',
          badge: 'Jugement humain préservé',
          desc: 'Toute décision à fort impact (isolation d’un serveur critique, blocage d’un compte administrateur) requiert l’approbation explicite de l’analyste.',
        },
        {
          title: 'Auditabilité XAI & SHAP',
          badge: 'Traçabilité & Confiance',
          desc: 'Chaque alerte expose les variables SHAP déterminantes afin que l’analyste comprenne, vérifie et valide la décision avant ou après confinement.',
        },
      ],
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • Console Opérationnelle',
      headerSubtitle: 'Nœud surveillé : prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS • Noyau 6.8)',
      backToDeck: 'Voir la présentation',
      exportSnapshot: 'Exporter l’état JSON',
      exportedToast: 'Instantané forensique exporté (JSON)',
      scenarioTitle: 'Labo Télémétrie 36 Sondes • SSH Brute-Force, C2 & Cryptojacking',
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
          ssh_cryptojack: 'SSH + Cryptojacking',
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
        activeThreatsSubWatch: 'MITRE T1110 / T1496 / T1055',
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
      university: 'University of Tissemsilt',
      faculty: 'Faculty of Science and Technology',
      degree: 'Master 1 Artificial Intelligence',
      course: 'Course: Emerging Technologies',
      teamMembers: ['Saoula Youcef Abderrazak', 'Hallali IzzeDdine', 'Boughna Samir'],
      presentationTitle: 'AI-Enhanced Cybersecurity Systems',
      presentationSubtitle:
        'Unsupervised Deep Learning, Explainable AI (SHAP inside XAI), and Automated Response (SOAR) governed by HITL.',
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
      { id: 3, shortTitle: 'Causal Threats → AI Tree' },
      { id: 4, shortTitle: 'Unified AI & XAI Pipeline' },
      { id: 5, shortTitle: 'SOAR & HITL Governance' },
      { id: 6, shortTitle: 'Live AI-SOC Lab' },
      { id: 7, shortTitle: 'Challenges & Governance' },
    ],
    slide1: {
      kicker: 'Academic Defense • Master 1 Artificial Intelligence',
      title: 'AI-Enhanced Cybersecurity Systems',
      subtitle:
        'Defensive architecture uniting Unsupervised Deep Learning, Explainable AI (SHAP inside XAI), and Automated Response (SOAR) with HITL oversight.',
      teamLabel: 'Research Team',
      courseLabel: 'Course Module',
      institutionLabel: 'Institution',
      problematiqueLabel: 'Core Research Question (Problématique)',
      problematiqueText:
        'How can we eliminate Zero-Day blindness and ~70% false-positive alert fatigue in static rule-based SOCs while guaranteeing XAI auditability and human authority over critical containment?',
      startDeckBtn: 'Explore Presentation',
      openSocBtn: 'Launch SOC Lab',
      archStackTitle: '3-Layer System Architecture',
      archStackSubtitle: 'Real-time Pipeline · Ubuntu 24.04 LTS',
      archLayers: [
        {
          layer: 'L1',
          title: 'Telemetry & Logs',
          detail: 'Live /var/log/auth.log, auditd, and eBPF kernel probes',
          metricValue: '1.2 ms',
          metricLabel: 'ingest',
        },
        {
          layer: 'L2',
          title: 'Unsupervised AI + XAI (SHAP)',
          detail: 'Deep Autoencoder (MSE > τ) + local SHAP feature attribution',
          metricValue: 'τ = 0.720',
          metricLabel: 'threshold',
        },
        {
          layer: 'L3',
          title: 'SOAR Containment + HITL',
          detail: 'iptables & SIGKILL playbooks under human-in-the-loop governance',
          metricValue: '< 200 ms',
          metricLabel: 'action',
        },
      ],
    },
    slide2: {
      kicker: 'Vision & Strategic Direction • Why We Are Here',
      title: 'Core Goal, Value & Strategic Roadmap',
      subtitle:
        'Moving upfront from reactive manual alert fatigue to intelligent, explainable, human-governed defense.',
      whyLabel: 'Why we are here',
      whyText:
        'Traditional SOC analysts drown in manual triage of repetitive false positives while automated threats pivot across hosts in seconds.',
      goalLabel: 'System Objective',
      goalText:
        'Compress alert fatigue, catch novel behavioral deviations in real time, and automate safe containment while keeping human judgment in control of critical assets.',
      timelineTitle: '3-Phase Strategic Roadmap',
      horizonLabel: 'Horizon',
      stages: [
        {
          stage: 'Phase 01',
          tag: 'Immediate Value',
          title: 'AI-Augmented SOC',
          desc: 'Behavioral filtering slashes false positives (-93%) and compresses incident containment (MTTR) from hours to milliseconds.',
          metric: '4.5 h → 180 ms',
        },
        {
          stage: 'Phase 02',
          tag: 'Escalating Threat',
          title: 'Fighting AI with AI',
          desc: 'As AI-built software and automated vulnerability discovery accelerate, intelligent machine-speed defense becomes essential to match adversaries.',
          metric: 'Machine-Speed Defense',
        },
        {
          stage: 'Phase 03',
          tag: 'Next Frontier',
          title: 'Autonomous Agentic SOC & Post-Quantum Resilience',
          desc: 'Federated threat intelligence, ultra-low-overhead eBPF kernel sensors, and post-quantum signed forensic telemetry.',
          metric: 'Federated + PQC',
        },
      ],
      ctaNext: 'Inspect Threat-to-AI Tree',
      ctaDashboard: 'Open Live SOC Lab',
    },
    slide3: {
      kicker: 'Causal Threat Tree • Attack Vectors → AI Remediation',
      title: 'Causal Threat-to-AI-Fix Tree',
      subtitle:
        'A direct causal mapping connecting each critical threat vector to its AI detection mechanism and surgical remediation path.',
      treeRootLabel: 'Telemetry Stream',
      treeAttackHeader: 'Threat Vector',
      treeAiHeader: 'AI Detection Mechanism',
      treeFixHeader: 'Remediation Path',
      causalMappings: [
        {
          id: 'V-01',
          attackTitle: 'Zero-Day Exploits (No Signatures)',
          attackDetail:
            'Novel or polymorphic payloads completely invisible to static SHA-256 blocklists and YARA signatures.',
          aiLayer: 'Unsupervised Autoencoder',
          fixTitle: 'Behavioral deviation detection',
          fixDetail:
            'Learns nominal baseline behavior exclusively and isolates structural anomalies when L(x, x̂) > τ.',
        },
        {
          id: 'V-02',
          attackTitle: 'Distributed SSH Brute-Force',
          attackDetail:
            'Low-and-slow credential probes bypassing fixed rate limits and flooding operators with noisy alerts.',
          aiLayer: 'Temporal Entropy Analysis',
          fixTitle: 'Bot timing vs. human variability',
          fixDetail:
            'Quantifies inter-arrival timing regularity to suppress false positives and block automated sprays.',
        },
        {
          id: 'V-03',
          attackTitle: 'Stealth Cryptojacking (Port 3333 / Process)',
          attackDetail:
            'Hidden binary execution (/tmp/.sysd/xmrig) saturating CPU and opening outbound Stratum :3333 sockets.',
          aiLayer: 'LSTM + SHAP Attribution',
          fixTitle: 'Surgical process isolation',
          fixDetail:
            'Correlates process lineage, surfaces SHAP drivers, and terminates the rogue PID in milliseconds.',
        },
      ],
      comparisonTitle: 'Traditional SOC vs. AI-Enhanced Defense',
      modeLegacy: 'Traditional SOC (Signatures & Manual Triage)',
      modeAi: 'AI-Enhanced SOC (AEGIS)',
      comparisonMetrics: [
        { label: 'False positives', legacyValue: '~70% (alert fatigue)', aiValue: '4.2% (-93%)' },
        { label: 'Detection (MTTD)', legacyValue: 'Slow (hours)', aiValue: 'Fast (~1.8 sec)' },
        { label: 'Response (MTTR)', legacyValue: 'Manual (hours)', aiValue: 'Automated (~180 ms)' },
        { label: 'Zero-Day coverage', legacyValue: 'Signature-bound', aiValue: 'Behavioral (94.6%)' },
      ],
    },
    slide4: {
      kicker: 'Unified Architecture • End-to-End Inference Flow',
      title: 'Unified AI & Cybersecurity Pipeline',
      subtitle:
        'Four tightly coupled stages operating inside one unified pipeline—converting raw Linux telemetry into verifiable decisions under 30 ms.',
      pipelineTitle: 'Unified End-to-End Pipeline (select any stage)',
      budgetLabel: 'Total End-to-End Pipeline Latency',
      budgetSla: '28.4 ms < 50 ms SLA',
      stages: [
        {
          step: '01',
          name: 'Ingestion & Feature Encoding',
          model: 'Syslog / Auditd Parser + Sliding Windows',
          formula: 'H(Δt) = -Σ p(Δtᵢ)·log₂ p(Δtᵢ)',
          detail:
            'Parses system logs into time-windowed feature vectors and computes temporal entropy to distinguish mechanical bot timing regularity from natural human variability.',
          outputTag: 'Normalized vectors',
          latency: '1.2 ms',
        },
        {
          step: '02',
          name: 'Unsupervised Anomaly & Zero-Day Detection',
          model: 'Autoencoder + Isolation Forest',
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          detail:
            'Autoencoder trains exclusively on normal baseline traffic so reconstruction error flags unseen/Zero-Day deviations, reinforced by Isolation Forest outlier scoring.',
          outputTag: 'Anomaly score',
          latency: '6.8 ms',
        },
        {
          step: '03',
          name: 'Sequential Correlation',
          model: 'LSTM Sequence Encoder',
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          detail:
            'Tracks event ordering across time—linking SSH failures, credential access, /tmp drops, and port 3333 connections into a single attack chain.',
          outputTag: 'Attack chain',
          latency: '9.4 ms',
        },
        {
          step: '04',
          name: 'Explainability (XAI & SHAP)',
          model: 'XAI Layer · Local SHAP Attribution',
          formula: 'f(x) = φ₀ + Σ φᵢ (feature attribution)',
          detail:
            'XAI serves as the interpretability layer while SHAP attributes exact feature contributions explaining why an anomaly score rose—delivering forensic clarity and analyst trust.',
          outputTag: 'Forensic proof',
          latency: '11.0 ms',
        },
      ],
      xaiNoteTitle: 'Forensic clarity & analyst trust',
      xaiNoteBody:
        'SHAP decomposes every alert into concrete drivers (e.g., +0.43 Stratum :3333, +0.31 hidden /tmp binary) so operators verify causes in seconds.',
      xaiScopeTitle: 'Methodological Boundary Note',
      xaiScopeBody:
        'XAI and SHAP are strictly an interpretability and feature-attribution layer—NOT an ML training paradigm, NOT cross-validation, and NOT PCA dimensionality reduction.',
    },
    slide5: {
      kicker: 'Response & Governance • Speed Paired with Accountability',
      title: 'SOAR & Human-in-the-Loop (HITL)',
      subtitle:
        'Combining SOAR (Security Orchestration, Automation, and Response) speed with HITL (Human-in-the-Loop) supervision prevents automated self-denial-of-service.',
      definitions: [
        {
          acronym: 'SOAR',
          fullName: 'SOAR (Security Orchestration, Automation, and Response)',
          role: 'Automates rapid containment actions such as blocking malicious IPs and terminating rogue processes in milliseconds.',
        },
        {
          acronym: 'HITL',
          fullName: 'HITL (Human-in-the-Loop)',
          role: 'Keeps human supervision and explicit approval over high-stakes or ambiguous events, such as a suspicious admin login or isolating a critical server.',
        },
      ],
      loopTitle: 'Augmented OODA Response Loop',
      loopSteps: [
        {
          phase: '01 · Observe',
          title: 'Live telemetry',
          detail: 'auth.log streams, eBPF syscalls, and network counters ingested continuously.',
        },
        {
          phase: '02 · Explain',
          title: 'XAI diagnostics',
          detail: 'Autoencoder score paired with ranked SHAP feature attributions.',
        },
        {
          phase: '03 · Arbitrate',
          title: 'Blast-radius gate',
          detail: 'Routes low-risk containment to SOAR and high-stakes decisions to HITL.',
        },
        {
          phase: '04 · Contain',
          title: 'Enforce & Audit',
          detail: 'Applies reversible containment with an immutable forensic audit trail.',
        },
      ],
      policyTitle: 'Decision Policy: Automated SOAR vs. HITL Approval Gate',
      policyBadge: 'Risk-Tiered Matrix',
      tiers: [
        {
          tier: 'Tier 1 · Low Blast Radius',
          confidence: 'Confidence ≥ 0.92',
          blastRadius: 'External untrusted IP',
          mode: 'Automated SOAR (< 200 ms)',
          example: 'Immediately block external SSH brute-force IP at host firewall.',
          command: 'iptables -I INPUT -s 185.220.101.47 -j DROP',
        },
        {
          tier: 'Tier 2 · Moderate Impact',
          confidence: 'Confidence 0.75 – 0.91',
          blastRadius: 'Isolated rogue binary',
          mode: 'Automated SOAR + Alert',
          example: 'Terminate unauthorized /tmp cryptojacker process and purge staging artifact.',
          command: 'kill -9 48219 && rm -rf /tmp/.sysd',
        },
        {
          tier: 'Tier 3 · High-Stakes / Ambiguous (HITL)',
          confidence: 'Critical Production Impact',
          blastRadius: 'Suspicious admin login / Critical server',
          mode: 'HITL Approval Required',
          example: 'Review suspicious admin login or isolate critical server prod-ai-01 before action.',
          command: 'usermod -L svc_ml && quarantine prod-ai-tissemsilt-01',
        },
      ],
    },
    slide6: {
      kicker: 'Interactive Lab • Telemetry, XAI & Containment',
      title: 'AEGIS AI-SOC Live Lab Preview',
      subtitle:
        'Live Ubuntu intrusion simulation: inspect streaming logs, SHAP attributions, 36 security probes, SOAR playbooks, and the HITL approval queue.',
      expandBtn: 'Open Full SOC Console (/dashboard)',
    },
    slide7: {
      kicker: 'Adversarial Resilience & Governance',
      title: 'Challenges & Governance Matrix',
      subtitle:
        'AI dramatically reduces analyst workload and alert fatigue without ever replacing human judgment across adversarial risk surfaces.',
      topTierLabel: 'Threat Vectors Against Defensive AI → Targeted Safeguards',
      attackSurfaceLabel: 'Risk Vector',
      countermeasureLabel: 'Safeguard & Defense',
      topRisks: [
        {
          id: 'R-01',
          category: 'Telemetry ML Security',
          title: 'Data Poisoning & Adversarial Evasion',
          riskLevel: 'Critical',
          threat:
            'Adversaries corrupt baseline training logs (Data Poisoning) or craft padded telemetry (Evasion) to slip beneath threshold τ.',
          distinctionNote:
            'Distinct from Prompt Injection, which targets text/instruction-driven LLMs and agents rather than numeric telemetry detectors.',
          defense:
            'HMAC-signed telemetry pipelines, PSI drift monitoring, and adversarial training hardening.',
        },
        {
          id: 'R-02',
          category: 'Offensive Asymmetry',
          title: 'Dual-Use & AI-Driven Attacks',
          riskLevel: 'High',
          threat:
            'Offensive AI accelerates automated vulnerability discovery and polymorphic payload generation at machine speed.',
          distinctionNote:
            'Static signature authoring cannot keep pace when exploits mutate per target.',
          defense:
            'Syntax-agnostic behavioral detection uniting eBPF kernel telemetry, Autoencoders, and LSTM sequences.',
        },
      ],
      foundationLabel: 'Governance Foundation',
      foundationTitle: 'HITL Oversight & XAI / SHAP Safeguards',
      foundationSubtitle:
        'AI compresses noise and accelerates triage while human operators retain ultimate authority.',
      foundationPillars: [
        {
          title: 'HITL Supervision on Critical Decisions',
          badge: 'Human Judgment Preserved',
          desc: 'Ambiguous or high-blast-radius actions—such as locking an admin account or isolating a core server—require explicit operator approval.',
        },
        {
          title: 'XAI / SHAP Auditability',
          badge: 'Forensic Transparency',
          desc: 'Every anomaly score surfaces verifiable SHAP attributions so analysts audit model reasoning rather than trusting a black box.',
        },
      ],
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • Autonomous Response Console',
      headerSubtitle: 'Monitored host: prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS • Kernel 6.8)',
      backToDeck: 'Presentation Slides',
      exportSnapshot: 'Export JSON Snapshot',
      exportedToast: 'Forensic state snapshot exported (JSON)',
      scenarioTitle: '36-Probe Telemetry Lab • SSH Brute-Force, C2 & Cryptojacking',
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
        activeThreats: 'Uncontained Active Threats',
        activeThreatsSubCont: 'All critical threats contained',
        activeThreatsSubWatch: 'MITRE T1110 / T1496 / T1055',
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
      university: 'جامعة تيسمسيلت',
      faculty: 'كلية العلوم والتكنولوجيا',
      degree: 'ماستر 1 ذكاء اصطناعي',
      course: 'المقياس: التكنولوجيات الناشئة',
      teamMembers: ['صولة يوسف عبد الرزاق', 'حلالي عز الدين', 'بوغنة سمير'],
      presentationTitle: 'أنظمة الأمن السيبراني المعززة بالذكاء الاصطناعي',
      presentationSubtitle:
        'التعلم العميق غير الخاضع للإشراف، والذكاء القابل للتفسير (SHAP ضمن XAI)، والاستجابة المؤتمتة SOAR تحت إشراف HITL.',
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
      { id: 3, shortTitle: 'شجرة التهديدات والذكاء' },
      { id: 4, shortTitle: 'خط المعالجة الموحد' },
      { id: 5, shortTitle: 'SOAR وحوكمة HITL' },
      { id: 6, shortTitle: 'المختبر الحي AI-SOC' },
      { id: 7, shortTitle: 'التحديات والحوكمة' },
    ],
    slide1: {
      kicker: 'عرض أكاديمي • ماستر 1 ذكاء اصطناعي',
      title: 'أنظمة الأمن السيبراني المعززة بالذكاء الاصطناعي',
      subtitle:
        'معمارية دفاعية تدمج التعلم العميق غير الخاضع للإشراف، والذكاء القابل للتفسير (إسناد SHAP ضمن طبقة XAI)، والاستجابة المؤتمتة SOAR تحت رقابة HITL.',
      teamLabel: 'فريق البحث',
      courseLabel: 'المقياس',
      institutionLabel: 'المؤسسة الجامعية',
      problematiqueLabel: 'إشكالية البحث',
      problematiqueText:
        'كيف نتجاوز العمى تجاه هجمات اليوم الصفر (Zero-Day) وإرهاق الإنذارات الكاذبة (~70%) في المراكز التقليدية، مع ضمان شفافية XAI والسلطة البشرية على قرارات العزل الحرجة؟',
      startDeckBtn: 'استعراض العرض التقديمي',
      openSocBtn: 'تشغيل مختبر SOC',
      archStackTitle: 'معمارية النظام من 3 طبقات',
      archStackSubtitle: 'معالجة لحظية · Ubuntu 24.04 LTS',
      archLayers: [
        {
          layer: 'ط1',
          title: 'القياس والسجلات',
          detail: 'تدفق /var/log/auth.log و auditd ومجسات النواة eBPF',
          metricValue: '1.2 ms',
          metricLabel: 'استيعاب',
        },
        {
          layer: 'ط2',
          title: 'ذكاء غير مُشرف + XAI (SHAP)',
          detail: 'شبكة Autoencoder (MSE > τ) وإسناد الخصائص SHAP',
          metricValue: 'τ = 0.720',
          metricLabel: 'عتبة',
        },
        {
          layer: 'ط3',
          title: 'الاحتواء SOAR + HITL',
          detail: 'إجراءات iptables و SIGKILL ضمن حوكمة الإشراف البشري',
          metricValue: '< 200 ms',
          metricLabel: 'استجابة',
        },
      ],
    },
    slide2: {
      kicker: 'الرؤية والمسار الاستراتيجي • لماذا نحن هنا',
      title: 'الهدف والقيمة وخارطة الطريق الاستراتيجية',
      subtitle:
        'الانتقال من الفرز اليدوي المرهق بالإنذارات الكاذبة إلى دفاع ذكي قابل للتفسير وخاضع لحوكمة الإنسان.',
      whyLabel: 'لماذا هذا المشروع',
      whyText:
        'تقضي فرق المراقبة التقليدية معظم وقتها في فرز إنذارات كاذبة متكررة، بينما تنتشر الهجمات المؤتمتة داخل الأنظمة خلال ثوانٍ معدودة.',
      goalLabel: 'الهدف الجوهري',
      goalText:
        'تقليص إرهاق التنبيهات، ورصد الانحرافات السلوكية غير المسبوقة لحظياً، وأتمتة العزل الآمن مع إبقاء الحكم البشري حاسماً للأصول الحساسة.',
      timelineTitle: 'التطور الاستراتيجي عبر 3 مراحل',
      horizonLabel: 'الأفق',
      stages: [
        {
          stage: 'المرحلة 01',
          tag: 'الأثر الفوري',
          title: 'مركز عمليات أمني معزز بالذكاء (AI-Augmented SOC)',
          desc: 'الفرز السلوكي يخفض الإنذارات الكاذبة (-93%) ويقلص زمن الاحتواء (MTTR) من ساعات إلى أجزاء من الثانية.',
          metric: '4.5 h → 180 ms',
        },
        {
          stage: 'المرحلة 02',
          tag: 'حتمية المرحلة',
          title: 'مواجهة الذكاء الاصطناعي بالذكاء الاصطناعي',
          desc: 'مع التسارع الكبير في البرمجيات المبنية بالذكاء الاصطناعي واكتشاف الثغرات آلياً، يصبح الدفاع الذكي ضرورة لمجاراة سرعة المهاجمين.',
          metric: 'دفاع بسرعة الآلة',
        },
        {
          stage: 'المرحلة 03',
          tag: 'الأفق المستقبلي',
          title: 'SOC الوكيل المستقل والصمود ما بعد الكمّي',
          desc: 'تعلم فيدرالي آمن بين المؤسسات، ومجسات نواة eBPF خفيفة، وسجلات جنائية موقعة مقاومة للحوسبة الكمومية.',
          metric: 'فيدرالي + PQC',
        },
      ],
      ctaNext: 'استكشاف شجرة التهديدات',
      ctaDashboard: 'فتح مختبر SOC الحي',
    },
    slide3: {
      kicker: 'الخريطة السببية • نواقل الهجوم ← المعالجة الذكية',
      title: 'شجرة ربط التهديدات بحلول الذكاء الاصطناعي',
      subtitle:
        'ربط مباشر بين كل تهديد حرج وآلية الكشف الذكية ومسار العزل الدقيق، مع مقارنة حاسمة ضد القواعد التقليدية.',
      treeRootLabel: 'بيانات القياس',
      treeAttackHeader: 'ناقل الهجوم',
      treeAiHeader: 'آلية الكشف الذكية',
      treeFixHeader: 'مسار الاحتواء',
      causalMappings: [
        {
          id: 'V-01',
          attackTitle: 'هجمات اليوم الصفر (دون تواقيع)',
          attackDetail:
            'حمولات مستحدثة أو متغيرة الشكل لا تكتشفها قوائم التواقيع الثابتة أو قواعد YARA.',
          aiLayer: 'نموذج Autoencoder غير المُشرف',
          fixTitle: 'كشف الانحراف السلوكي',
          fixDetail:
            'يتعلم السلوك الطبيعي للخادم فقط ويعزل أي شذوذ هيكلي فور تجاوز L(x, x̂) > τ.',
        },
        {
          id: 'V-02',
          attackTitle: 'هجوم القوة الغاشمة الموزع على SSH',
          attackDetail:
            'محاولات بطيئة وموزعة تتحايل على العتبات الثابتة وتُغرق المحلل بإنذارات كاذبة.',
          aiLayer: 'تحليل الإنتروبيا الزمنية',
          fixTitle: 'تمييز الروبوتات عن البشر',
          fixDetail:
            'يقيس انتظام الفواصل الزمنية للاتصالات لحظر السكربتات الآلية وخفض الإنذارات الكاذبة.',
        },
        {
          id: 'V-03',
          attackTitle: 'التعدين الخفي (منفذ 3333 / سلوك العمليات)',
          attackDetail:
            'تشغيل ملف مخفي (/tmp/.sysd/xmrig) يستهلك المعالج ويتصل بمجمع تعدين عبر المنفذ 3333.',
          aiLayer: 'شبكة LSTM + إسناد SHAP',
          fixTitle: 'عزل جراحي للعملية الخبيثة',
          fixDetail:
            'يربط سلسلة العمليات، ويبرز العوامل المسببة عبر SHAP، وينهي العملية PID في أجزاء من الثانية.',
        },
      ],
      comparisonTitle: 'المقارنة المباشرة: الأنظمة التقليدية مقابل الدفاع المعزز بالذكاء',
      modeLegacy: 'SOC تقليدي (تواقيع وفرز يدوي)',
      modeAi: 'SOC معزز بالذكاء (AEGIS)',
      comparisonMetrics: [
        { label: 'الإنذارات الكاذبة', legacyValue: '~70% (إرهاق)', aiValue: '4.2% (-93%)' },
        { label: 'زمن الكشف (MTTD)', legacyValue: 'بطيء (ساعات)', aiValue: 'سريع (~1.8 ثا)' },
        { label: 'زمن الاستجابة (MTTR)', legacyValue: 'يدوي (ساعات)', aiValue: 'مؤتمت (~180 ms)' },
        { label: 'تغطية Zero-Day', legacyValue: 'مقيدة بالتواقيع', aiValue: 'سلوكية (94.6%)' },
      ],
    },
    slide4: {
      kicker: 'المعمارية الموحدة • خط معالجة متكامل',
      title: 'خط المعالجة الموحد للذكاء والأمن السيبراني',
      subtitle:
        'أربع مراحل متصلة في مسار تحليلي واحد يحوّل سجلات لينكس الخام إلى قرارات قابلة للتدقيق في أقل من 30 مللي ثانية.',
      pipelineTitle: 'المسار الموحد من البداية للنهاية (اختر مرحلة)',
      budgetLabel: 'الكمون الإجمالي لمسار المعالجة',
      budgetSla: '28.4 ms < 50 ms SLA',
      stages: [
        {
          step: '01',
          name: 'الاستيعاب وترميز الخصائص',
          model: 'محلل Syslog / Auditd + النوافذ الزمنية',
          formula: 'H(Δt) = -Σ p(Δtᵢ)·log₂ p(Δtᵢ)',
          detail:
            'تحليل السجلات ضمن نوافذ زمنية وحساب الإنتروبيا الزمنية لقياس انتظام توقيت الروبوتات مقارنة بالتنوع البشري الطبيعي.',
          outputTag: 'متجهات معيارية',
          latency: '1.2 ms',
        },
        {
          step: '02',
          name: 'كشف الشذوذ غير المُشرف و Zero-Day',
          model: 'Autoencoder + Isolation Forest',
          formula: 'L(x, x̂) = ||x − Dec(Enc(x))||₂² > τ',
          detail:
            'يُدرّب Autoencoder على السلوك الطبيعي فقط، فيرفع خطأ إعادة البناء أي شذوذ غير مسبوق (Zero-Day) بدعم من خوارزمية Isolation Forest.',
          outputTag: 'درجة الشذوذ',
          latency: '6.8 ms',
        },
        {
          step: '03',
          name: 'الربط التسلسلي الزمني',
          model: 'نموذج التسلسل LSTM',
          formula: 'P(aₜ | e₁…eₜ₋₁) = softmax(W·hₜ)',
          detail:
            'يتتبع الترتيب الزمني للأحداث (فشل SSH ثم دخول ثم تحميل في /tmp ثم اتصال المنفذ 3333) لكشف سلسلة الهجوم الكاملة.',
          outputTag: 'سلسلة الهجوم',
          latency: '9.4 ms',
        },
        {
          step: '04',
          name: 'التفسير (XAI و SHAP)',
          model: 'طبقة XAI · إسناد SHAP المحلي',
          formula: 'f(x) = φ₀ + Σ φᵢ (إسناد المساهمات)',
          detail:
            'تمثل XAI طبقة التفسير، بينما يحدد SHAP مساهمة كل خاصية في ارتفاع درجة الشذوذ لتوضيح السبب الجنائي وبناء ثقة المحلل.',
          outputTag: 'دليل جنائي',
          latency: '11.0 ms',
        },
      ],
      xaiNoteTitle: 'الوضوح الجنائي وثقة المحلل',
      xaiNoteBody:
        'يفكك SHAP كل تنبيه إلى مؤشرات واضحة (+0.43 لمنفذ Stratum 3333 و+0.31 لتنفيذ ملف في /tmp) لتسريع التحقق البشري.',
      xaiScopeTitle: 'توضيح منهجي دقيق',
      xaiScopeBody:
        'تُعد XAI و SHAP طبقة تفسير وإسناد للخصائص فقط؛ وليست نموذج تدريب تعلم آلي، ولا تحققاً متقاطعاً (Cross-Validation)، ولا تقليص أبعاد عبر PCA.',
    },
    slide5: {
      kicker: 'الاستجابة والحوكمة • السرعة مع المسؤولية',
      title: 'أتمتة SOAR والإشراف البشري (HITL)',
      subtitle:
        'الجمع بين سرعة SOAR (Security Orchestration, Automation, and Response) ورقابة HITL (Human-in-the-Loop) يمنع تعطيل الخدمات الحرجة بالخطأ.',
      definitions: [
        {
          acronym: 'SOAR',
          fullName: 'SOAR (Security Orchestration, Automation, and Response)',
          role: 'ينسق وينفذ إجراءات الاحتواء السريعة تلقائياً مثل حظر العناوين الخبيثة وإنهاء العمليات الضارة خلال أجزاء من الثانية.',
        },
        {
          acronym: 'HITL',
          fullName: 'HITL (Human-in-the-Loop)',
          role: 'يُبقي الإشراف والموافقة البشرية إلزامية للحالات الحساسة أو الملتبسة، مثل تسجيل دخول إداري مشبوه أو عزل خادم حيوي.',
        },
      ],
      loopTitle: 'حلقة الاستجابة المعززة OODA',
      loopSteps: [
        {
          phase: '01 · الرصد',
          title: 'قياس مستمر',
          detail: 'تدفق سجلات auth.log ونداءات eBPF ومقاييس الشبكة لحظياً.',
        },
        {
          phase: '02 · التفسير',
          title: 'تشخيص XAI',
          detail: 'درجة شذوذ Autoencoder مرفقة بأهم مؤشرات SHAP المسببة.',
        },
        {
          phase: '03 · التحكيم',
          title: 'بوابة المخاطر',
          detail: 'تنفيذ SOAR آلياً للمخاطر المحدودة وإحالة القرارات الحرجة إلى HITL.',
        },
        {
          phase: '04 · الاحتواء',
          title: 'التنفيذ والتدقيق',
          detail: 'احتواء قابل للتراجع مع سجل تدقيق جنائي موثق.',
        },
      ],
      policyTitle: 'سياسة القرار: التنفيذ الآلي SOAR مقابل بوابة HITL',
      policyBadge: 'مصفوفة المخاطر',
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
          blastRadius: 'عملية معزولة غير مصرح بها',
          mode: 'SOAR تلقائي + تنبيه',
          example: 'إنهاء برمجية التعدين المخفية في /tmp وتنظيف مجلدها.',
          command: 'kill -9 48219 && rm -rf /tmp/.sysd',
        },
        {
          tier: 'المستوى 3 · حساس أو ملتبس (HITL)',
          confidence: 'تأثير إنتاجي حرج',
          blastRadius: 'دخول إداري مشبوه / خادم رئيسي',
          mode: 'موافقة HITL إلزامية',
          example: 'التحقق من دخول إداري مشبوه أو عزل خادم الإنتاج الحرج قبل التنفيذ.',
          command: 'usermod -L svc_ml && quarantine prod-ai-tissemsilt-01',
        },
      ],
    },
    slide6: {
      kicker: 'المختبر التفاعلي • التتبع والتفسير والاحتواء',
      title: 'معاينة مختبر AEGIS AI-SOC الحي',
      subtitle:
        'محاكاة عملية لاختراق خادم لينكس: راقب الطرفية الحية، وإسناد SHAP، ومصفوفة 36 مجساً، واستجابة SOAR وقائمة انتظار HITL.',
      expandBtn: 'فتح منصة SOC الكاملة (/dashboard)',
    },
    slide7: {
      kicker: 'المرونة العدائية والحوكمة',
      title: 'التحديات ومصفوفة الحوكمة',
      subtitle:
        'يقلص الذكاء الاصطناعي عبء العمل وإرهاق التنبيهات عن المحلل دون أن يحل محل الحكم البشري أبداً.',
      topTierLabel: 'التهديدات الموجهة للذكاء الدفاعي ← الضمانات المعمارية',
      attackSurfaceLabel: 'نقطة الخطر',
      countermeasureLabel: 'التدبير والحماية',
      topRisks: [
        {
          id: 'R-01',
          category: 'أمن نماذج القياس',
          title: 'تسميم البيانات والتهرب العدائي',
          riskLevel: 'حرج',
          threat:
            'إفساد سجلات الأساس التدريبية (Data Poisoning) أو حشو المدخلات (Evasion) للبقاء دون عتبة الكشف τ.',
          distinctionNote:
            'يختلف عن حقن الأوامر (Prompt Injection) الذي يستهدف النماذج اللغوية النصية والوكلاء وليس نماذج القياس الرقمية.',
          defense:
            'توقيع السجلات تشفيرياً عبر HMAC، ومراقبة انحراف التوزيع PSI، والتدريب العدائي.',
        },
        {
          id: 'R-02',
          category: 'عدم التماثل الهجومي',
          title: 'الاستخدام المزدوج وهجمات الذكاء الاصطناعي',
          riskLevel: 'عالٍ',
          threat:
            'توظيف الذكاء الهجومي لاكتشاف الثغرات آلياً وتوليد حمولات خبيثة متغيرة بسرعة الآلة.',
          distinctionNote:
            'لا يمكن للتواقيع الثابتة ملاحقة الطفرات البرمجية المولدة آلياً.',
          defense:
            'كشف سلوكي مستقل عن النص يجمع بين مجسات النواة eBPF و Autoencoder و LSTM.',
        },
      ],
      foundationLabel: 'أساس الحوكمة البشرية',
      foundationTitle: 'إشراف HITL وشفافية XAI / SHAP',
      foundationSubtitle:
        'الذكاء الاصطناعي يدعم المحلل ويختصر الضجيج بينما تبقى السيادة البشرية على القرار النهائي.',
      foundationPillars: [
        {
          title: 'رقابة HITL للقرارات الحساسة',
          badge: 'حفظ الحكم البشري',
          desc: 'كل إجراء ذي أثر حرج كتعطيل حساب إداري أو عزل خادم رئيسي يتطلب مصادقة بشرية صريحة.',
        },
        {
          title: 'قابلية التدقيق عبر XAI و SHAP',
          badge: 'شفافية جنائية',
          desc: 'يعرض كل تنبيه أوزان SHAP المفسّرة ليتحقق المحلل من الدليل التقني بدل الوثوق بصندوق أسود.',
        },
      ],
    },
    soc: {
      headerTitle: 'AEGIS AI-SOC • منصة العمليات الأمنية',
      headerSubtitle: 'العقدة المراقبة: prod-ai-tissemsilt-01 (Ubuntu 24.04 LTS • Kernel 6.8)',
      backToDeck: 'العرض التقديمي',
      exportSnapshot: 'تصدير الحالة (JSON)',
      exportedToast: 'تم تصدير اللقطة الجنائية بنجاح (JSON)',
      scenarioTitle: 'مختبر القياس الأمني (36 مجساً) • SSH Brute-Force و C2 والتعدين الخفي',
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
        activeThreats: 'التهديدات النشطة غير المعزولة',
        activeThreatsSubCont: 'تم احتواء جميع التهديدات الحرجة',
        activeThreatsSubWatch: 'MITRE T1110 / T1496 / T1055',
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
