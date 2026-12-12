# Missing design points and decision gates

**Baseline:** 29 November 2026. This explains the project's unresolved design questions and gates, not a new set of approved answers. Track actionable completion in [TASKS.md](../TASKS.md).

**Current direction:** The [7 December toy draft](wave-1-toy-draft.md) supplies provisional toy packaging and magnet assumptions. The [paused geometry interview](container-geometry-handoff.md) separately explores engineering alternatives, including sizes beyond the toy envelope. Earlier descriptions below are historical where they conflict; neither study establishes validated dimensions or mechanisms.

The line has a coherent purpose and five headline entries, including a lunar outpost supplied with its rover. Six physical designs now need believable masses, layouts and enjoyable physical play. The work should alternate between mission analysis and simple physical layouts; it should not turn into an attempt to certify imaginary spacecraft before testing the play system.

## 1. Status of the current design

The [project brief](project-brief.md) records accepted working requirements. The [vehicle descriptions](wave-1-vehicles.md) describe the concepts. The [physics rationale](physics-and-engineering.md) and [feasibility audit](../research/physical-feasibility.md) explain constraints.

All choices can be revised. In particular:

- Carrier main propulsion and propellant are not finally selected.
- No vehicle or container has an approved mass rating.
- The lunar staging orbit is not selected.
- The surface-reactor architecture is a candidate.
- The nuclear-servicing boundary at the LEO base is not resolved.
- The outpost includes the rover, replacing its former standalone entry. Five headline entries do not establish every retail bundle or the complete included-parts list.
- No lunar orbital base exists in the current setting. Direct rendezvous is the proposed handoff, with the lander's temporary support functions still to be sized.
- The outpost includes simple ground container handling. A low trolley and manual winch are proposed; their engineering details are open.
- The audit's numerical cases are examples, not product specifications.

## Design process — toy-first gates (30 November 2026)

The aim is a fun, modular toyline with vehicles that could hypothetically work. Work in short cycles: define a provisional container and load case, sketch the joined toys, check the most consequential physical constraints, prototype the play, and revise. Fictional masses and physical toy weights are separate. Keep assumptions visible rather than waiting for complete flight engineering.

### Minimal Viable Designs

- **P0-01 reviewed and complete for Minimal Viable Designs.** The [mission architecture](mission-architecture.md) supplies roles, carrying relationships and representative operations. Use provisional direct rendezvous and the later [Heron handoff](heron-bottleneck-handoff.md)'s Earth-supplied initial fuel case for layouts. Exact orbits and dates are not a gate for sketches or prototypes. Reopen an assumption if a basic sizing check makes it untenable.
- **Container first (P0-02):** retain the provisional 4 × 3 × 3 m envelope as a starting point, not a proven final size. Compare intended contents and plausible gross masses, including the container, with Heron's delivery, pickup and repeated-flight cases. Select provisional figures and centre-of-mass/handling assumptions sufficient to draw and compare alternatives. Verify toy-scale size, accessible mechanisms and physical toy weight separately.
- **Heron and Kestrel together (P0-05/P0-03):** make rough layouts and an order-of-magnitude mass and propellant check for lunar flights, with explicit fuel supply and reserves. Assess later surface refuelling separately. Define the load rating as a working target, not a certified capability. Check the assembled lander's flight layout as well as its transport configuration.
- **Containerised Heron:** design Heron so its components fit into multiple standard containers for shipment by Kestrel and assembly in lunar orbit before first use. Draw a plausible assembly sequence, interfaces and handling tools; count containers and Kestrel trips given its four provisional cargo positions. Assess whether several Herons can be transported across multiple missions without assuming an unproven capacity. Treat loose components, container packing, assembly access, fuel and commissioning as explicit open design checks.
- **Play and prototype:** demonstrate positive locks, loading, unloading, assembly, Heron's hoist and stability, figure access, Scout deployment and standalone core play using simple mock-ups. Establish a first-wave contents and compatibility matrix. Iterate container and vehicle dimensions as a system.
- **Minimal supporting assumptions:** identify a plausible power and habitat concept, crew access, reactor operating boundary and landing separation to the extent they affect visible layouts or safe fictional interactions. Mark unresolved choices and revisit those that would change an interface or silhouette materially.

### Future Design Refinements

Detailed orbit and site selection; complete trajectory and launch-window analysis; propulsion down-selection and full mass, thermal and shielding margins; nuclear servicing and reactor separation studies; detailed refuelling logistics, emergency response timing and site-specific radiation/ejecta analysis; life-support sizing, industrial throughput, manufacturing tolerances and production certification. Pull any refinement forward if a concrete design or prototype depends on it.

The legacy priority IDs below remain traceable: they are **not** all prerequisites for beginning design. Their required outputs should be read through the two gates above.

## 2. Existing priority 0 points — apply the toy-first gates

### P0-01. Reference missions and operating orbits — reviewed for Minimal Viable Designs

**Confirmed direction (30 November 2026):** Normally continuous two-person Haven occupation with 28-day rotations and temporary vacancy allowed for field excursions, surface handover, a seven-day four-person emergency target, and 2–5-day Earth-orbit-to-lunar-orbit transit target. See the [mission architecture](mission-architecture.md). Unattended operations during excursions need analysis. These targets do not establish feasibility.

**Missing:** exact Earth-side berth and lunar rendezvous orbit; lunar operating sites; transfer durations; lander parking/loiter endurance; refuelling and direct-transfer sequences; normal delivery/return loads; expected crew stays. There is no lunar orbital base to supply missing storage, accommodation or transfer capability.

**Why it matters:** these set propulsion demand, tankage, accommodation and the lander's load capability. A lunar-orbit label is insufficient: low lunar orbit and a halo orbit imply different surface-transfer requirements.

**Next output:** the existing mission architecture supplies the minimum mission basis; refine its route diagram and worked missions when needed for design. Include an ordinary direct ship-to-lander delivery, a return/pickup and a local assistance task. Document Earth launch, surface production and any background bulk tanker functions. A permanent lunar orbital depot is not a default assumption.

**Decision versus analysis:** the creator chooses desired mission character and acceptable duration; analysis establishes the propulsion consequences.

### P0-02. Container gross mass and load cases

**Missing:** maximum gross mass including the container, permitted centre-of-mass region, lifting and restraint points, orientation limits and intended contents.

**Why it matters:** 4 × 3 × 3 m is an external envelope. A partly filled water tank, rover carrier, pressure module and metal-stock load impose different demands.

**Next output:** a standard-load table for each first-wave module. Compare ordinary and heavier loads, then choose a justified common compatibility policy. A 2 t or 5 t example must remain labelled as an example until adopted.

**Required cases:** carrier departure/arrival; lander delivery; lander pickup; hoisting while standing; transport of an empty carrier; and any returned cargo.

**Study started:** [Heron, fuel containers and first-wave logistics](designs/heron-logistics-study.md) compares provisional loads and fuel-delivery cycles. Ratings, actual load budgets and interfaces remain open. First-wave propellant is supplied from Earth via Kestrel; lunar ice production is a later iteration.

### P0-03. Carrier propulsion, mass and packaging

**Missing:** a selected engine/propellant architecture; retained mass estimate; engine and shielding allowances; tank geometry; reserves; cooling; refurbishment interval; normal payload.

**Why it matters:** compactness, high thrust, low propellant consumption and simple supply do not all improve together. The accepted width helps, but has not proved that the whole carrier fits.

**Next output:** compare complete hydrogen-NTP and ammonia-NTP configurations using the same reference mission and load. Retain NEP as a separately identified mission alternative if longer low-thrust transfers are acceptable. Include engine, tank, power-conversion and radiator changes rather than comparing liquids alone.

**Acceptance test at concept level:** a labelled layout and internally consistent order-of-magnitude budget, with room for four provisional container positions, the tug, crew, shield, propellant and handling clearance.

### P0-04. Nuclear transport operations near the LEO base

**Missing:** where the reactor operates; approach and docking geometry; shutdown/cooling assumptions; treatment of a previously operated engine; the base's service boundary; and any additional Earth-orbit transfer function.

**Why it matters:** chemical docking jets do not automatically provide a large orbit change. A shadow shield does not protect all directions, and engine shutdown is not the same as removing radiation or decay heat.

**Next output:** a simple nuclear operating concept. Show the crew-protected direction, external handling zones, engine-clearance directions and permitted service activities. If a remote berth or chemical transfer stage is used, give it an explicit role and mass budget.

**Scope boundary:** nuclear fuel manufacture stays on Earth and outside the line's subject matter. That does not, by itself, decide how finished nuclear-powered hardware is received or serviced.

### P0-05. Lander mission, propulsion and lifting layout

**Missing:** chemical propellant; dry-mass estimate; descent/ascent reserves; surface-refuelling policy; delivery and pickup ratings; landing footprint; engine placement; hoist and guides; overall dimensions.

**Why it matters:** a single container can still require a substantial fuelled vehicle. Its upright 3 m height constrains belly clearance, and different contents move the centre of mass.

**Next output:** front/side/top layouts with container installed, container lowered and lander empty. Add a mission mass sequence covering delivery and return separately. Assess plume paths, ground ejecta and prepared-pad assumptions.

**Concept requirement:** use flight restraints rather than leaving the container suspended on a swinging cable. The vehicle must stand and operate without a load.

### P0-06. Lunar outpost starting configuration and expansion

**Accepted:** a compact two-person short-stay outpost with a habitat container, a separate two-suited-person EVA airlock container, and the included rover with carrier; expansion modules are manufactured on Earth and delivered through the orbital transport network and lunar lander.

**Missing:** initial footprint, exact stay duration, interior functions, detailed ingress/airlock layout, power source, life support, thermal/radiation provisions, surface supports, module alignment/connection geometry and the equipment needed for a complete standalone playset. Develop these in the [outpost working design](designs/lunar-outpost.md).

**Why it matters:** each pressure container must accommodate its assigned functions within the provisional envelope. Surface gravity requires supports; lunar surface power and thermal conditions differ from the orbital base. Each added module must meet the lander's mass/centre-of-mass limits.

**Next output:** a minimum outpost layout with its included rover, a delivery/installation sequence and an expanded layout using additional Earth-built modules. Identify which services the starter unit supplies and which additions are self-contained. Keep the landing/unloading position separate from occupied modules in the fictional operating plan.

**Ground handling:** provide a simple transport mechanism. Compare the proposed low trolley/manual winch with a guided sliding cradle if useful. Define the prepared route, load/centre of mass, guides and restraint, winch anchoring, final alignment, support transfer and reuse for subsequent modules. Do not assign towing to the rover without analysis.

## 3. Priority 1 — close while developing basic layouts and play prototypes

| ID | Missing point | Required output or evidence |
|---|---|---|
| P1-01 | **Orbital base, lunar outpost and carrier habitation** | Crew-stay duration, usable internal layouts, sleep/privacy, hygiene, exercise, stowage, life support, cooling, access and emergency egress. State maximum supported occupants separately from normal operating crew. |
| P1-02 | **Pressure-module integration** | Identify which berth accepts an occupied module, the passage/vestibule arrangement, isolation hatches and utilities. Establish whether occupants can remain aboard during handling; do not assume this from mount compatibility. |
| P1-03 | **Interface architecture** | Define structural locks, pressure interfaces, grapple points, small-tool mounts and keyed fluid/power/data connections. Include adapters and permitted orientations. |
| P1-04 | **Utility-tug capability** | Actual dimensions, cockpit/enclosure, chemical propellant, local manoeuvre budget, tools, grapple arrangement, tow capability and casualty accommodation. |
| P1-05 | **Rover envelope and duty cycle** | Wheelbase, packed height, restraint/unloading method, suit clearance, battery energy, terrain limits, charging, tools and walkback/rescue arrangements. Long darkness and deep-shadow capability need separate decisions. |
| P1-06 | **First-wave module inventory** | Preserve the confirmed outpost/rover bundle. List remaining modules, carriers, cradles, tools and instruments for each entry; define which Earth-built additions create useful surface-base functions. |
| P1-07 | **Crew and access system** | A figure drawing and physical mock-up, seated/standing/working poses, helmet allowances, reachable interior openings and magnetic standing positions. Decide included figure counts and any additional rescue positions. |
| P1-08 | **Toy structural connections** | Prototype locking/release geometry, tolerances, hand clearance, repeated assembly, stability and normal handling of joined products. |
| P1-09 | **Moving mechanisms** | Manipulator range and holding strength; hoist control and load retention; ramp/cradle clearance; useful deployed and stowed positions. |
| P1-10 | **Power and thermal layout** | Solar-array/radiator placement, eclipse storage, active equipment loads, heat-rejection paths and interference between cargo, crew, docking and deployed structures. |
| P1-11 | **Background logistics scale** | Propellant output, industrial power, surface storage, bulk surface-to-orbit transport and direct tanker/customer transfer. The small lander is not automatically the sole tanker; no lunar orbital base is available as an implicit service provider. |
| P1-12 | **Mission demonstration** | Storyboards showing orbital assembly, Earth-to-outpost module delivery/installation, rover deployment, science-package deployment and a bounded rescue/repair scenario. |

These are not all questions for the creator. Many are engineering tasks: calculate, draw or prototype first, then present a concrete trade when a creative decision is required.

## 4. Priority 2 — needed for product development and a stable setting

### Retail and collection

- How the five headline entries and six physical designs are bundled and released beyond the confirmed lunar outpost/rover inclusion.
- Which carried craft and containers are included with their parent products.
- Target prices, total collection budget, production quantity and manufacturing route.
- Display/storage requirements, packaging dimensions and transport protection.
- Whether additional modules or figures are sold separately.
- Desired materials, finish quality, repairability and replaceable wear parts.
- Actual toy masses and achievable durability targets.

The standalone-completeness requirement is already accepted. The inventory is needed to verify it.

### Visual identity

The selected logo is [C — Open crossroads](../assets/branding/README.md), with simple uppercase lettering and horizontal/stacked/symbol arrangements. Prepare its production geometry, typeface specification, colour values, transparent/vector exports and small-size/one-colour checks. Logo-direction selection is resolved; A and B are archived alternatives.

- Character names remain open. Product naming is complete: the [Wave 1 naming roster](wave-1-vehicles.md#naming-roster) records Crossroads, Kestrel, Wren, Heron, Haven and Scout as accepted; the four latest selections are recorded in [DEC-008](decision-log.md#dec-008--keep-wren-heron-haven-and-scout). The toyline remains Crossroads 2081.
- Organisation names, symbols and liveries.
- Colour-coding rules and interface markings.
- Crew suit language, proportions and character presentation.
- Common shapes, surface detail, weathering and the balance between visible engineering and clean collector presentation.
- How large tanks, radiators and pressure vessels form distinctive silhouettes.

### Setting and operations

- The specific Mars-preparation project giving Wave 1 its shared narrative.
- Whether mining operations belong to agencies, cooperatives, contractors or several compatible organisations.
- The scale and geography of the lunar settlements/industrial sites.
- Which vehicles and facilities exist in the background, including crew return and larger bulk tankers.
- Rescue procedures and operational stakes appropriate to the cooperative tone.
- The distinction between established capability, equipment being tested and future ambitions.

Exact surface-reactor internals are lower priority than the facility's required output and visible handling footprint. Nuclear fuel manufacture needs no product-development branch.

## 5. Recommended order of work

1. Establish provisional container contents, dimensions, gross-mass cases and handling interfaces.
2. Co-design Heron and Kestrel around delivery, repeated flights, containerised lander assembly and the four provisional cargo positions.
3. Sketch the joined system and run only the rough feasibility checks that affect size and interfaces.
4. Prototype locks, handling, assembly, access and the core play activities; revise dimensions.
5. Develop the remaining vehicle and outpost layouts and the first-wave contents/compatibility plan.
6. Refine mission physics and production details as the designs require.

Some work can proceed together: a cardboard or simple printed size model may expose a bad access assumption before a calculation does. The important boundary is to keep an attractive sketch from silently becoming proof of a mission budget.

## 6. What would close this phase

The first-wave concept phase is ready for a consolidated design review when:

- Every principal design has a practical job, a coherent mission and a dimensioned layout.
- Payload and fuel allowances have a defensible order of magnitude.
- Carrying, lifting, crew access and pressure connections work in the layouts.
- The interface and included-parts plan demonstrate the modular gimmick.
- Background infrastructure covers the functions that no first-wave toy represents.
- Toy prototypes expose no fundamental access, retention or stability problem.
- Remaining engineering liberties are explicit and consistent across the line.

This is a concept-review threshold, not a claim of spacecraft certification or manufacturing readiness.
