# AEGIS AI-SOC — Systèmes de cybersécurité améliorés par l'IA

> **Academic Research Presentation, Companion Reports & Interactive AI-SOC Laboratory**  
> **University of Tissemsilt** (*Université Ahmed Ben Yahia El-Wancharissi — Tissemsilt*) • Faculty of Science and Technology • **Master 1 Artificial Intelligence**  
> **Module:** *Technologies émergentes* (**Sujet 2** — *Systèmes de cybersécurité améliorés par l'IA*)  
> **Supervisor:** Mr. Safa Benaïssa (*M. Safa Benaïssa* / مستر صافا بن عيسى)  
> **Team:** Saoula Youcef Abderrazak · Hallali IzzeDdine · Boughna Samir

---

## 1. Project Overview

**AEGIS AI-SOC** aligns a visual-first 7-slide **Sujet 2** academic deck, companion FR/AR academic reports, and a synchronized **35-probe** interactive AI-SOC laboratory built with **React 18, TypeScript, Vite, Tailwind CSS, and Framer Motion**:

### 1.1 Interactive AI-SOC Laboratory (`/dashboard`, default entry via `/`)
High-density operator console executing live telemetry across **35 security probes (`5 × 7`)** mapped 1:1 to the report domains:
- *Log Parsing & NLP Signals* (`PRB-01`–`PRB-07`)
- *Temporal Entropy & Auth Anomalies* (`PRB-08`–`PRB-14`)
- *Deep Learning & Polymorphic Malware Behavior* (`PRB-15`–`PRB-21`)
- *Sequential Attack Chains (`LSTM`)* (`PRB-22`–`PRB-28`)
- *`SOAR` Containment, `HITL` Gates & AI Integrity/Privacy* (`PRB-29`–`PRB-35`)

**Live Telemetry & Control Capabilities:**
- **Synchronized 35-Probe Sweep (`Events Analyzed` ↔ `SOC Telemetry Matrix`)**: Every analyzed event maps 1:1 to `PRB-01`–`PRB-35` with live `Scan` / `Tested` / `Queued` badges, `Run 35 / 35` sweep control, and per-probe live test execution.
- **Reactive KPI & XAI Readouts**: Dynamic `Autoencoder Score` / `Normalized MSE Error` with `▲ / ▼` deltas and SVG trajectory sparkline, `Uncontained Threats` incrementing on detection and decrementing on containment, live `Detect → Contain Latency`, and `Follow live stream` toggle.
- **Always-Dark LTR `LiveTerminal` (`#0B1120`)**: Finite playback stopping cleanly upon completion (`COMPLETED`), paired with multi-scenario triggers (`SSH + Polymorphic`, `DNS + C2`, `Privilege Escalation`), persistent multi-item **`HITL` Queue**, explicit **`Contained / Isolated`** state badges, and JSON snapshot export.

### 1.2 Visual-First Presentation Deck (`/presentation`)
7 Data-Show slides titled *"Systèmes de cybersécurité améliorés par l'IA"* with strict single-language `FR` / `EN` / `AR` support, full `RTL` layout symmetry, Dark/Light themes, and `F`-key Fullscreen support:
1. **Title & Academic Context**: University crest, Mr. Safa Benaïssa supervision, 3-column team attribution, and 3-tier system overview.
2. **Objectives & Strategic Progression**: Arrow-connected 3-objective diagram (`Legacy Limits` → `Unified AI Pipeline` → `SOAR + HITL`) paired with the 3-phase Evolution Horizon rail.
3. **Axis 1 Quantitative Proof (`Legacy Rules vs. AI-Enhanced SOC`)**: 5-row comparison table covering *Zero-Day Exploits*, *Polymorphic Malware*, *Automated Brute-Force / Temporal Entropy*, *MTTD / MTTR*, and *False-Positive Alert Noise*.
4. **Axis 2 Unified Detection & XAI Pipeline**: 4 coupled stages (`Logs + NLP + Entropy` → `Autoencoder` → `LSTM` → `XAI / SHAP`) with inline formulas, `28.4 ms < 50 ms SLA` latency waterfall, and animated SHAP attribution chart.
5. **Axis 3 `SOAR` vs. `HITL` Breakdown & Decision Flowchart**: Concept cards decomposing `S·O·A·R` and `H·i·t·L`, followed by a diamond Decision Gate separating automated `SOAR` confinement from `HITL` analyst approval.
6. **Live AI-SOC Lab View**: Embedded interactive `SocWorkspace` preview linking directly to `/dashboard`.
7. **Axis 4 3-Pillar Governance & Ethical Balance**: *Dual-Use Asymmetry (Offensive vs. Defensive AI & Integrity)*, *Privacy & Data Minimization (`Privacy-by-Design` filter)*, and *Accountable Autonomy (`AI Speed + SHAP Transparency + Human Final Decision`)*.

### 1.3 Companion Academic Reports ([Rapport/](./Rapport))
- French Report: `Rapport/Rapport Académique — Systèmes de cybersécurité améliorés par l'IA (FR).pdf`
- Arabic Report: `Rapport/التقرير الأكاديمي — أنظمة الأمن السيبراني المعززة بالذكاء الاصطناعي (AR).pdf`

---

## 2. Local Development & Build

```bash
# Install dependencies
npm install

# Type-check & create production build
npx tsc --noEmit && npm run build

# Run local development server
npm run dev
```
