# AEGIS AI-SOC — Systèmes de Cybersécurité Améliorés par l'IA

> **Academic Research Presentation & Autonomous AI-Driven Security Operations Center (SOC)**  
> **University of Tissemsilt** • Faculty of Science and Technology • **Master 1 Artificial Intelligence**  
> **Course (*Module*):** Technologies Émergentes (*Emerging Technologies*)  
> **Author:** Saoula Youcef Abderrazak (صولة يوسف عبد الرزاق)

---

## 1. Project Overview

**AEGIS AI-SOC** is a dual-purpose engineering and academic showcase built with **React 18, TypeScript, Tailwind CSS, and Framer Motion**:

1. **Academic Defense Deck (`/`)** — A 7-slide interactive presentation titled *"Systèmes de Cybersécurité Améliorés par l'IA"* featuring:
   - Full trilingual support (**French**, **English**, **Arabic**) with dynamic **LTR / RTL** layout adaptation (`dir="rtl"` for Arabic, while preserving strictly `dir="ltr"` for Linux logs, commands, and mathematical equations).
   - Dual **Dark / Light** theme architecture (`Obsidian` dark & `Porcelain` light) and **Fullscreen** presentation mode with keyboard navigation (`←`, `→`, `Space`, `Home`, `End`).
   - Interactive comparative benchmarks (Legacy Rule-Based SOC vs. AEGIS AI-SOC), an interactive 4-stage ML/XAI inference pipeline explorer, a risk-tiered SOAR Human-in-the-Loop (HITL) arbitration matrix, and an embedded live SOC simulator on Slide 5.
2. **Standalone Portfolio AI-SOC Console (`/dashboard`)** — A dense operator-grade workspace simulating a real-world Ubuntu 24.04 LTS intrusion (`SSH Brute-Force → Payload Drop → xmrig Cryptojacking`):
   - **Live Telemetry Terminal**: Always-dark (`#0B1120`), always-LTR `/var/log/auth.log` + `auditd` + kernel eBPF log stream with Play/Pause, Step, Speed (`1x`/`2x`), Attack Spike Injection, and Reset controls.
   - **Explainable AI (XAI) Reasoning Engine**: Real-time Autoencoder normalized reconstruction error gauge ($\tau = 0.720$), inline SVG MSE trajectory sparkline, MITRE ATT&CK mapping (`T1110`, `T1059.004`, `T1496`), and local **SHAP** feature attribution horizontal bars.
   - **SOAR Orchestration & HITL Gate**: Switch between **Human-in-the-Loop (HITL)** approval and **Autonomous Mode**, stage remediation playbooks (`iptables DROP` + `SIGKILL PID`), maintain an immutable audit trail, and export forensic incident snapshots as **JSON**.
3. **Forensic & Academic Reports Module (`/reports`)** — Extensible roadmap surface previewing planned `PDF/A-2b`, `LaTeX (.tex)`, and `STIX 2.1` signed export pipelines.

---

## 2. Directory Architecture

```text
aegis-ai-soc/
├── public/
│   └── assets/
│       └── univ-tissemsilt-logo.png
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── TopControlBar.tsx       # University crest, route switcher, FR/EN/AR, theme, fullscreen
│   │   │   └── SlideNavigation.tsx     # Progress bar, slide counter (01/07), arrow & dot controls
│   │   └── soc/
│   │       ├── LiveTerminal.tsx        # Always-dark (#0B1120) & always-LTR Linux telemetry stream
│   │       ├── XaiReasoningPanel.tsx   # Autoencoder gauge, sparkline & SHAP attribution bars
│   │       ├── SoarActionBar.tsx       # Autonomous vs HITL containment gate & audit log
│   │       └── SocWorkspace.tsx        # Shared simulation state controller
│   ├── context/
│   │   └── AppContext.tsx              # Language (FR/EN/AR), Dir (LTR/RTL), Theme, Active Slide
│   ├── data/
│   │   ├── translations.ts             # Complete trilingual academic & operational dictionary
│   │   └── simulationLogs.ts           # Realistic Ubuntu SSH Brute-Force + xmrig attack scenario
│   ├── slides/
│   │   ├── Slide1_Title.tsx
│   │   ├── Slide2_Threats.tsx
│   │   ├── Slide3_Detection.tsx
│   │   ├── Slide4_SOAR.tsx
│   │   ├── Slide5_SOCDashboard.tsx
│   │   ├── Slide6_Challenges.tsx
│   │   └── Slide7_Conclusion.tsx
│   ├── pages/
│   │   ├── PresentationPage.tsx
│   │   ├── StandaloneDashboard.tsx
│   │   └── ReportsPlaceholder.tsx
│   └── App.tsx
└── package.json
```

---

## 3. Local Development & Build

### Prerequisites
- Node.js `>= 18`
- npm `>= 9`

### Commands

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check & create production build
npm run build

# Preview production bundle
npm run preview
```

---

## 4. Git Flow Strategy

This repository follows a clean Git Flow topology:
- `main`: Production-ready, build-verified release branch.
- `develop`: Integration branch merging completed feature branches:
  - `feat/core-setup-i18n-theme`
  - `feat/slides-deck-1-to-4`
  - `feat/ai-soc-dashboard-terminal`
  - `feat/slides-deck-6-to-7-and-docs`

---

## 5. Academic Attribution

- **Institution:** University of Tissemsilt (*Université de Tissemsilt / جامعة تيسمسيلت*)
- **Program:** Master 1 Intelligence Artificielle
- **Module:** Technologies Émergentes
- **Author:** Saoula Youcef Abderrazak (صولة يوسف عبد الرزاق)
