# AEGIS AI-SOC — Systèmes de cybersécurité améliorés par l'IA

> **Academic Research Presentation & Autonomous AI-Driven Security Operations Center (SOC)**  
> **University of Tissemsilt** (*Université Ahmed Ben Yahia El-Wancharissi — Tissemsilt*) • Faculty of Science and Technology • **Master 1 Artificial Intelligence**  
> **Module:** *Technologies émergentes* (**Sujet 2** — *Systèmes de cybersécurité améliorés par l'IA*)  
> **Supervisor:** Mr. Safa (*M. Safa* / مستر صافا)  
> **Team:** Saoula Youcef Abderrazak · Hallali IzzeDdine · Boughna Samir

---

## 1. Project Overview

**AEGIS AI-SOC** combines a 7-slide **Sujet 2** defense deck with a live interactive 36-probe AI-SOC laboratory built using **React 18, TypeScript, Vite, Tailwind CSS, and Framer Motion**:

1. **Standalone AI-SOC Laboratory (`/dashboard`, default Vercel entry via `/`)** — A high-density operator workspace simulating multi-vector Linux intrusions (`SSH Brute-Force → Polymorphic Zero-Day Stager → Encrypted C2`, `DNS Tunnel + C2 Beacon`, and `Privilege Escalation`) across **36 live security probes**:
   - **Live Telemetry Terminal**: Always-dark (`#0B1120`), strictly LTR (`/var/log/auth.log` + `auditd` + kernel `eBPF`) stream with Play/Pause/Replay, Step, Speed (`1x`/`2x`), scenario triggers, and **clean stop-on-completion** (`COMPLETED` state, no infinite looping).
   - **Explainable AI (`XAI`) & `SHAP` Reasoning Engine**: Autoencoder normalized reconstruction error gauge ($\tau = 0.720$), inline SVG MSE trajectory sparkline, MITRE ATT&CK mapping, and local **SHAP** feature attribution horizontal bars.
   - **`SOAR` Orchestration & Persistent `HITL` Queue**: Individual per-item **`HITL` Pending Approval Queue** (suspicious admin login verification, critical server isolation, etc.) where unapproved pending items remain visible until explicitly resolved, paired with an immutable audit trail and JSON snapshot export.
   - **36-Probe Security Matrix**: Filterable by status (`Active Threat`, `Contained / Isolated`, `Anomaly Watch`, `Nominal`), domain, severity, or keyword search—preserving severity indicators while clearly marking mitigated threats as **`Contained / Isolated`**.
2. **Academic Presentation Deck (`/presentation`)** — A 7-slide diagram-first deck titled *"Systèmes de cybersécurité améliorés par l'IA"* featuring:
   - **Strict Single-Language Trilingual Support** (`FR` / `EN` / `AR`) with full **RTL / LTR** adaptation (`dir="rtl"` for Arabic, `dir="ltr"` preserved for terminal logs, commands, and formulas).
   - **Projector-Optimized Dark / Light Themes** (`Obsidian` / `Porcelain`) and native **Fullscreen** mode (`F` key + header button).
   - **7-Slide Sequence (+1 Shift)**:
     1. **Title & Academic Context**: University of Tissemsilt crest, Mr. Safa, 3-member team, Core Problem, and 3-layer stack.
     2. **Objective & Strategic Roadmap (Shifted Early)**: Core gap → target outcome and 3-phase progression (*AI-Augmented SOC* → *Fighting AI with AI* → *Agentic SOC & Post-Quantum Resilience*).
     3. **Legacy Limits, Zero-Day & Comparison Table (Restored from Git)**: Interactive Legacy vs. AI benchmark (`68%–74%` vs `4.2%` false positives, `19.4 h` vs `1.8 s` MTTD, `4.5 h` vs `180 ms` MTTR, `~12%` vs `94.6%` Zero-Day recall) + structured threat vector table (`T1027` Zero-Day & Polymorphic Malware, `T1110` SSH Brute-Force, `T1059` LotL/Scripts).
     4. **Unified Detection & Explainability Pipeline**: Connected 4-stage pipeline (*Log/Temporal Entropy → Autoencoder & Isolation Forest → LSTM Sequence Correlation → XAI / SHAP Feature Attribution*).
     5. **`SOAR (Security Orchestration, Automation, and Response)` & `HITL (Human-in-the-Loop)`**: OODA closed loop and risk-tiered governance flow.
     6. **Interactive AI-SOC Lab View**: Embedded live workspace preview linking to `/dashboard`.
     7. **Challenges & Governance**: Visual matrix mapping *Data Poisoning & Evasion* (distinct from *Prompt Injection*) and *AI-Driven Attacks* to `HITL` oversight and `XAI`/`SHAP` transparency.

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
│   │   ├── simulationLogs.ts           # Ubuntu SSH Brute-Force + Polymorphic Zero-Day C2 sequence
│   │   └── socTelemetry.ts             # 36 probes, attack scenarios & HITL queue definitions
│   ├── slides/
│   │   ├── Slide1_Title.tsx
│   │   ├── Slide2_GoalRoadmap.tsx
│   │   ├── Slide3_ThreatsComparison.tsx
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

- **Institution:** Université Ahmed Ben Yahia El-Wancharissi — Tissemsilt (*University of Tissemsilt / جامعة تيسمسيلت*)
- **Program:** Master 1 Intelligence Artificielle
- **Module:** Technologies émergentes (**Sujet 2**)
- **Supervisor:** Mr. Safa (*M. Safa* / مستر صافا)
- **Team:**
  - Saoula Youcef Abderrazak (صولة يوسف عبد الرزاق)
  - Hallali IzzeDdine (حلالي عز الدين)
  - Boughna Samir (بوغنة سمير)
