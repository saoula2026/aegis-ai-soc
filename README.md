# AEGIS AI-SOC — Systèmes de cybersécurité améliorés par l'IA

> **Academic Research Presentation & Autonomous AI-Driven Security Operations Center (SOC)**  
> **University of Tissemsilt** (*Université Ahmed Ben Yahia El-Wancharissi — Tissemsilt*) • Faculty of Science and Technology • **Master 1 Artificial Intelligence**  
> **Module:** *Technologies émergentes* (**Sujet 2** — *Systèmes de cybersécurité améliorés par l'IA*)  
> **Supervisor:** Mr. Safa (*M. Safa* / مستر صافا)  
> **Team:** Saoula Youcef Abderrazak · Hallali IzzeDdine · Boughna Samir

---

## 1. Project Overview

**AEGIS AI-SOC** aligns a visual-first 7-slide **Sujet 2** academic deck with an interactive **35-probe** AI-SOC laboratory built using **React 18, TypeScript, Vite, Tailwind CSS, and Framer Motion**:

1. **Standalone AI-SOC Laboratory (`/dashboard`, default Vercel entry via `/`)** — High-density operator console across **35 distinct security probes (`5 × 7`)** mapped to the report's core domains:
   - *Log Parsing & NLP Signals* (`PRB-01`–`PRB-07`)
   - *Temporal Entropy & Auth Anomalies* (`PRB-08`–`PRB-14`)
   - *Deep Learning & Polymorphic Malware Behavior* (`PRB-15`–`PRB-21`)
   - *Sequential Attack Chains (`LSTM`)* (`PRB-22`–`PRB-28`)
   - *`SOAR` Containment, `HITL` Gates & AI Integrity/Privacy* (`PRB-29`–`PRB-35`)
   - Features: always-dark (`#0B1120`), strictly LTR `LiveTerminal` that **stops cleanly at scenario completion** (`COMPLETED`), local **XAI / SHAP** attribution panel, persistent multi-item **`HITL` queue**, unambiguous **`Contained / Isolated`** remediation badges, live `35 / 35 Lab Probes` counter, and JSON snapshot export.
2. **Diagram-First Presentation Deck (`/presentation`)** — 7 visual-first slides titled *"Systèmes de cybersécurité améliorés par l'IA"* with strict single-language `FR` / `EN` / `AR` support, full `RTL` isolation, Dark/Light projector themes, and `F`-key Fullscreen support:
   1. **Title & Academic Context**: University logo, Mr. Safa supervision, spacious 3-column team grid, 3-tier system flow.
   2. **Objectives & Strategic Progression**: Horizontal 3-objective diagram (`Legacy Limits` → `Unified AI Pipeline` → `SOAR + HITL`) and evolution horizon.
   3. **Threat Tree & Numeric Comparison**: Branching tree (`Zero-Day`, `Polymorphic Malware`, `Brute-Force & LotL`) + 4-row numeric comparison table.
   4. **Unified Detection & Explainability Pipeline**: 4-stage flowchart (`Logs + NLP + Entropy` → `Autoencoder` → `LSTM` → `XAI / SHAP` bar chart).
   5. **`SOAR` & `HITL` Decision Router**: Diamond decision gate separating automated `SOAR` containment from `HITL` approval gates.
   6. **Interactive AI-SOC Lab View**: Embedded live workspace preview linking to `/dashboard`.
   7. **Challenges & Safeguards Matrix**: 4-row visual countermeasure diagram (*Offensive AI*, *Data Poisoning & Evasion*, *Prompt Injection*, *Privacy Risk*).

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
