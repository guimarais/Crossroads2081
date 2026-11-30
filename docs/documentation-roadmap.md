# Documentation roadmap

**Purpose:** make the project understandable without the original conversation, then identify the documents needed to turn the current concepts into designs.

## 1. What has now been written

| Document | Status | Intended reader |
|---|---|---|
| [README](../README.md) | Entry point and reading order | Anyone new to the project. |
| [Project brief](project-brief.md) | Captures intent, accepted working decisions, status and important changes of direction | Creator, designer, writer or collaborator. |
| [Wave 1 descriptions](wave-1-vehicles.md) | Captures five headline entries and the included rover, carrying relationships and accepted feature targets | Product/vehicle designers and illustrators. |
| [Vehicle and base working designs](designs/index.md) | Six separate working documents seeded with requirements, layout work and open decisions; basic designs remain unfinished | Designers developing each vehicle and base/habitat. |
| [Physics and engineering](physics-and-engineering.md) | Extensive rationale with evidence, calculations and unresolved limits | Anyone evaluating plausibility or making design tradeoffs. |
| [Missing design points](open-design-points.md) | Prioritised open work, dependencies and phase-completion criteria | Whoever coordinates the next design stage. |
| [Decision/change log](decision-log.md) | Records changes after the initial baseline, starting with the outpost/rover arrangement | Anyone maintaining the current design record. |
| [Mission architecture draft](mission-architecture.md) | Provisional direct-rendezvous and surface-delivery sequence; exact mission budgets remain open | Vehicle and play-system designers. |
| [Feasibility audit](../research/physical-feasibility.md) | Dated research snapshot underpinning the expanded rationale | Readers checking the evidence or numerical assumptions. |

Together these record the material content of the session. They intentionally do not reconstruct every question or turn an unanswered question into canon. Research recommendations and fictional assumptions remain distinguishable.

## 2. Documents to write next

### A. Mission architecture and operations

**Current file:** [mission-architecture.md](mission-architecture.md) — operating sketch written; numerical and geometric definition still needed.  
**Priority:** develop first.

Define the actual transport routes, staging orbits, surface sites, flight/loiter durations, refuelling sequence and background facilities. Include route diagrams and worked delivery/return missions.

It must answer who supplies the LEO yard, how the carrier reaches the lunar berth and returns, how the lander operates, how Earth-built modules reach and expand the lunar outpost, and how propellant reaches each depot. Explain Earth launch and crew return without requiring another first-wave release.

Use the current constraint of no lunar orbital base. Define direct carrier/lander rendezvous, temporary waiting, surface parking/refuelling and any direct bulk tanker service explicitly. Include the simple surface handler's role from lander unloading to final installation.

This document closes P0-01 and provides inputs to most mass and habitation work.

### B. Container standard and interface specification

**Suggested file:** docs/container-and-interface-standard.md  
**Priority:** first, developed alongside the vehicle layouts.

Define the 4 × 3 × 3 m envelope, actual toy dimensions, reference axes, gross masses, centres of mass, lifting points, restraints and handling clearances. Distinguish primary structural locks, pressure passages, small-tool connections and specialised utilities.

Include a compatibility matrix and diagrams showing permitted orientations. Record prototype-backed dimensions and tolerances only when available. A shared outer frame must not imply universal fluids or unlimited payload mass.

Include surface supports, alignment and service connections for an Earth-built pressure module installed at the lunar outpost.

### C. Vehicle budgets and calculations

**Suggested file:** docs/vehicle-budgets.md  
**Priority:** first.

Give each vehicle an explicit mass, volume, propellant, power and heat-rejection budget where relevant. Record assumed versus calculated values, margins, formulae and source references.

The carrier and lander need worked mission sequences, not just isolated engine performance. Container pickup and delivery must have separate load cases. This document should replace the audit's illustrative masses with actual provisional design budgets.

### D. Dimensioned vehicle layouts

**Current working documents:** [docs/designs/index.md](designs/index.md) links one document for each of the six physical designs. Develop basic silhouettes, major component arrangements, crew/payload layouts, interfaces and core activities there.
**Drawing assets to organise:** docs/layouts/index.md and an organised set of drawing assets
**Priority:** first.

Provide side, front and top views at the common scale. Show crew, pressure vessels, cargo, tanks, engine/shield regions, radiators, arrays, deployed/stowed positions and handling paths.

Include joined configurations and the largest practical display footprint. Mark which shapes are conceptual packaging allowances and which dimensions have been frozen.

Cover all six physical designs: the two bases, carrier, tug, lander and included rover. These are drawings supported by text; prose alone cannot validate fit and access.

### E. Wave 1 contents and play specification

**Suggested file:** docs/wave-1-product-contents.md  
**Priority:** before retail bundles or mechanism detail are frozen.

Specify each actual retail release: main designs, figures, modules, cradles, tools, adapters and deployment equipment. Demonstrate a complete out-of-box activity and the additional activities created by combining releases.

Preserve the confirmed lunar outpost/rover bundle. Include sequences for construction, transfer, inspection, installing Earth-built outpost additions, rover deployment and local rescue. Distinguish five headline entries from six physical designs and the final number of retail products.

### F. Prototype and verification log

**Suggested file:** docs/prototype-validation.md  
**Priority:** begin with the first physical mock-up.

Record versions, photographs, scale/access checks, figure poses, connector trials, magnet retention, moving-arm holding strength, hoist operation, stability and repeated assembly.

Keep failed attempts and the resulting changes. Physical observations should be traceable to updated dimensions and requirements; this document is not a substitute for later manufacturing or product testing.

## 3. Supporting documents needed as the project grows

| Proposed document | What it should contain | When to write it |
|---|---|---|
| **Visual design guide** — docs/visual-design-guide.md | Shape language, finishes, colours, organisation markings, suits and typography. Carry forward the six accepted design names in the [Wave 1 naming roster](wave-1-vehicles.md#naming-roster). Preserve Crossroads 2081 for the line. | After rough packaging and silhouettes work; before detailed illustration. |
| **Setting and organisation guide** — docs/setting-guide.md | Earth–Moon geography, civilian organisations, industrial economy, Mars programme, background vehicles and operational tone. | Expand only enough to support the first-wave missions, then grow with the line. |
| **Terminology glossary** — docs/glossary.md | Container, pressure module, carrier, tug, lander, docking, berthing, fuel, propellant, reactor, RTG and the chosen vehicle names. | Before several people write specs or story material. |
| **Source register** — research/sources.md | Primary document titles, authors, dates, sections/pages, access dates and which claims rely on them. | When the bibliography becomes hard to maintain inside the physics document. |
| **Production and commercial brief** — docs/product-development-brief.md | Price targets, quantities, materials, manufacturing process, assembly, finishes, repairability, packaging and testing plans. | After the concept and play system have survived rough prototyping. |
| **Future-wave roadmap** — docs/future-waves.md | Candidate expansions and the genuine new activities they enable, including any Earth launcher or larger infrastructure. | After Wave 1 has a clear identity and contents. |

These are proposed future documents, not claims that their specifications have already been decided.

The decision/change log already exists and should be updated when further choices or baseline values change.

## 4. Keeping a stranger's understanding complete

Use one home for each kind of information:

- **Intent and accepted scope:** project brief.
- **Current vehicle behaviour and configuration:** vehicle descriptions.
- **Basic design development and layout decisions:** individual vehicle/base working documents.
- **Physical reasoning and evidence:** physics document and source register.
- **Actual numbers and geometry:** budgets, interface standard and drawings.
- **Task completion:** [TASKS.md](../TASKS.md); detailed unresolved questions and dependencies remain in the open-design-points list.
- **Retail inventory and play:** product-contents specification.
- **What changed and why:** decision/change log.

When a value changes, update its authoritative document and the affected summaries. Preserve old research as a dated snapshot instead of silently rewriting its assumptions.

Every future specification should distinguish requirement, assumption, calculation, recommendation and tested result. A new reader should be able to discover both the current answer and how confident the project is in it.
