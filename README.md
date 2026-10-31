# Shibil Das T P — Executive Engineering Portfolio

> **“Engineering systems that scale.”**
> Built with **Angular 22 (Signals & Standalone)**, **Domain-Driven Design (DDD)**, **Brad Frost Atomic Design**, and **100% Bespoke SCSS** (Zero Tailwind CSS).

---

## Architecture Overview: DDD + Atomic Design

```text
src/app/
├── core/                                    # Shared Kernel & Cross-Cutting Infrastructure
│   ├── audio/sound-engine.service.ts        # Web Audio API Tactile Synthesizer
│   └── telemetry/cursor-telemetry.service.ts# Viewport Scroll & Cursor Spotlight Telemetry
│
├── domains/                                 # Domain-Driven Bounded Contexts
│   ├── identity/                            # Executive Profile, Impact KPIs, Education & Socials
│   │   ├── domain/identity.models.ts
│   │   ├── infrastructure/identity.repository.ts
│   │   └── application/identity.facade.ts
│   ├── architecture-lab/                    # Live 4-Stage Distributed Event Pipeline Simulator
│   │   ├── domain/pipeline.models.ts
│   │   └── application/pipeline-simulator.facade.ts
│   ├── systems-catalog/                     # Flagship Production Systems & Open-Source Catalog
│   │   ├── domain/system-project.models.ts
│   │   ├── infrastructure/systems-catalog.repository.ts
│   │   └── application/systems-catalog.facade.ts
│   ├── publications/                        # Published Medium Engineering Papers
│   │   ├── domain/publication.models.ts
│   │   ├── infrastructure/publications.repository.ts
│   │   └── application/publications.facade.ts
│   ├── career-governance/                   # Engineering Leadership Timeline & Skill Repertoire
│   │   ├── domain/career.models.ts
│   │   ├── infrastructure/career.repository.ts
│   │   └── application/career-governance.facade.ts
│   └── command-shell/                       # Interactive ⌘K Architecture CLI Shell
│       ├── domain/shell.models.ts
│       └── application/command-shell.facade.ts
│
└── ui/                                      # Atomic Design Presentation Layer
    ├── atoms/                               # Foundational UI Atoms
    │   ├── section-badge/section-badge.atom.ts
    │   ├── tech-chip/tech-chip.atom.ts
    │   └── progress-meter/progress-meter.atom.ts
    ├── molecules/                           # Composite UI Molecules
    │   ├── section-heading/section-heading.molecule.ts
    │   ├── metric-kpi-card/metric-kpi-card.molecule.ts
    │   ├── holographic-portrait/holographic-portrait.molecule.ts
    │   └── pipeline-stage-card/pipeline-stage-card.molecule.ts
    ├── organisms/                           # Domain-Connected Feature Organisms
    │   ├── navbar-header/navbar-header.organism.ts
    │   ├── hero-banner/hero-banner.organism.ts
    │   ├── event-pipeline-lab/event-pipeline-lab.organism.ts
    │   ├── systems-showcase/systems-showcase.organism.ts
    │   ├── publications-showcase/publications-showcase.organism.ts
    │   ├── career-timeline/career-timeline.organism.ts
    │   ├── repertoire-matrix/repertoire-matrix.organism.ts
    │   ├── contact-vault/contact-vault.organism.ts
    │   └── cli-terminal-modal/cli-terminal-modal.organism.ts
    ├── templates/                           # Layout & Interactive Canvas Templates
    │   └── cosmic-shell/cosmic-shell.template.ts
    └── pages/                               # Composed Route Pages
        └── portfolio-home/portfolio-home.page.ts
```

---

## Quick Start

```bash
cd /Users/shibildas/development/portfolio
npm start
```

Then open `http://localhost:4200` in your browser.
