# AEGIS AI-SOC — Systèmes de Cybersécurité Améliorés par l'IA

> **Academic Research Presentation & Autonomous AI-Driven Security Operations Center (SOC)**  
> **University of Tissemsilt** • Faculty of Science and Technology • **Master 1 Artificial Intelligence**  
> **Module:** Technologies Émergentes (*Emerging Technologies*)  
> **Team:** Saoula Youcef Abderrazak · Hallali IzzeDdine · Boughna Samir

---

## 1. Project Overview

**AEGIS AI-SOC** is a dual-purpose academic showcase and live SOC laboratory built with **React 18, TypeScript, Vite, Tailwind CSS, and Framer Motion**:

1. **Standalone AI-SOC Laboratory (`/dashboard`, default Vercel entry via `/`)** — A high-density operator workspace simulating a multi-vector Linux intrusion (`SSH Brute-Force → Payload Drop → xmrig Cryptojacking`, `DNS Tunnel + C2 Beacon`, and `Privilege Escalation`) across **36 live security probes**:
   - **Live Telemetry Terminal**: Always-dark (`#0B1120`), strictly LTR (`/var/log/auth.log` + `auditd` + kernel `eBPF`) stream with Play/Pause/Replay, Step, Speed (`1x`/`2x`), Scenario triggers, and **clean stop-on-completion** (no infinite looping).
   - **Explainable AI (`XAI`) & `SHAP` Reasoning Engine**: Real-time Autoencoder normalized reconstruction error gauge ($\tau = 0.720$), inline SVG MSE trajectory sparkline, MITRE ATT&CK mapping, and local **SHAP** feature attribution horizontal bars.
   - **`SOAR` Orchestration & Persistent `HITL` Gate**: Independent per-item **`HITL` Pending Approval Queue** (suspicious admin login verification, critical server isolation, etc.) where unapproved items remain visible in the queue until individually resolved, paired with an immutable audit trail and JSON snapshot export.
   - **36-Probe Security Matrix**: Filterable by status (`Active Threat`, `Contained / Isolated`, `Anomaly Watch`, `Nominal`), domain, severity, or keyword search—clearly displaying **`Contained / Isolated`** remediation status even on high-severity mitigated alerts.
2. **Academic Presentation Deck (`/presentation`)** — A 7-slide projector-optimized deck titled *"Systèmes de Cybersécurité Améliorés par l'IA"* featuring:
   - **Strict Single-Language Trilingual Mode** (`FR` / `EN` / `AR`) with dynamic **LTR / RTL** layout isolation (`dir="rtl"` for Arabic, `dir="ltr"` preserved for terminal logs, commands, and equations).
   - **Projector-Grade Dark / Light Themes** (`Obsidian` / `Porcelain`) and native **Fullscreen** mode (`F` key + header button).
   - **7-Slide Structure**:
     1. **Title & Context** (University of Tissemsilt crest, team attribution, Core *Problématique*, 3-layer stack)
     2. **Early Goal, Value & Strategic Roadmap** (Why we are here, objective, and 3-phase trajectory: AI-Augmented SOC → Fighting AI with AI → Autonomous Agentic SOC & Post-Quantum resilience)
     3. **Causal Threat-to-AI-Fix Tree** (Zero-Day Autoencoder, SSH brute-force temporal entropy, Port 3333 Cryptojacking LSTM+SHAP, Traditional vs. AI comparison)
     4. **Unified AI & Cybersecurity Pipeline** (4 coupled stages: Ingestion/Temporal Entropy → Unsupervised Autoencoder + Isolation Forest → LSTM Sequence Correlation → XAI/SHAP interpretability & methodological boundary)
     5. **`SOAR (Security Orchestration, Automation, and Response)` & `HITL (Human-in-the-Loop)`** (OODA loop and risk-tiered arbitration matrix)
     6. **Live AI-SOC Embedded Preview** (Interactive workspace entry into `/dashboard`)
     7. **Challenges & Governance Matrix** (Data Poisoning & Adversarial Evasion vs. Prompt Injection distinction, Dual-Use offensive AI, anchored in `HITL` & `XAI`/`SHAP` human governance)

---

## 2. Directory Architecture

```text
aegis-ai-soc/
├── public/
│   └── assets/
│       └── univ-tissemsilt-logo.png
├── vercel.json                         # SPA rewrites for direct /dashboard & /presentation entry
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── TopControlBar.tsx       # University crest, /dashboard & /presentation nav, FR/EN/AR, theme, fullscreen (F)
│   │   │   └── SlideNavigation.tsx     # Progress bar, slide counter (01/07), arrow & tab controls
│   │   └── soc/
│   │       ├── LiveTerminal.tsx        # Always-dark (#0B1120), always-LTR finite telemetry terminal
│   │       ├── XaiReasoningPanel.tsx   # Autoencoder gauge, sparkline & SHAP attribution bars
│   │       ├── SoarActionBar.tsx       # Persistent multi-item HITL queue & SOAR audit trail
│   │       ├── ProbeMatrix.tsx         # 36-probe filterable matrix with Contained / Isolated clarity
│   │       └── SocWorkspace.tsx        # Finite simulation state & HITL queue controller
│   ├── context/
│   │   └── AppContext.tsx              # Language (FR/EN/AR), Dir (LTR/RTL), Theme, Active Slide, Fullscreen ('F')
│   ├── data/
│   │   ├── translations.ts             # Strictly single-language trilingual dictionary
│   │   ├── simulationLogs.ts           # Ubuntu SSH Brute-Force + xmrig intrusion sequence
│   │   └── socTelemetry.ts             # 36 probes, attack scenarios & HITL queue definitions
│   ├── slides/
│   │   ├── Slide1_Title.tsx
│   │   ├── Slide2_GoalRoadmap.tsx
│   │   ├── Slide3_ThreatsTree.tsx
│   │   ├── Slide4_Pipeline.tsx
│   │   ├── Slide5_SOAR.tsx
│   │   ├── Slide6_SOCDashboard.tsx
│   │   └── Slide7_ChallengesGovernance.tsx
│   ├── pages/
│   │   ├── PresentationPage.tsx
│   │   └── StandaloneDashboard.tsx
│   └── App.tsx
└── package.json
```

---

## 3. Local Development & Build

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check & create production build
npx tsc --noEmit && npm run build

# Preview production bundle
npm run preview
```

---

## 4. Academic Attribution

- **Institution:** University of Tissemsilt (*Université de Tissemsilt / جامعة تيسمسيلت*)
- **Program:** Master 1 Intelligence Artificielle
- **Module:** Technologies Émergentes
- **Team:**
  - Saoula Youcef Abderrazak (صولة يوسف عبد الرزاق)
  - Hallali IzzeDdine (حلالي عز الدين)
  - Boughna Samir (بوغنة سمير)
