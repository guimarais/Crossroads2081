# Crossroads 2081 — outstanding tasks

Updated: **25 December 2026**.

This is the actionable completion checklist. Use [open design points](docs/open-design-points.md) for detailed rationale and dependencies, the [project brief](docs/project-brief.md) for accepted decisions, and the [documentation roadmap](docs/documentation-roadmap.md) for document contents.

All numerical study cases remain illustrative until adopted. Checking off a task requires its result to be recorded in the relevant document, drawing or prototype log.

**Current baseline:** The [7 December toy-first draft](docs/wave-1-toy-draft.md) is the working direction for audience, toy packaging and structural attachment where older documents differ. Its 1:72 scale, 4 × 3 × 3 m transport envelope, corner magnets and four Kestrel berths are provisional design inputs, not verified mechanisms or flight capabilities. The separate [geometry interview](docs/container-geometry-handoff.md) remains open for physically credible habitat, fuel and handling alternatives, including sizes outside that toy envelope. Its results can inform the fiction and prompt toy revisions; no one-to-one fit or engineering validation is assumed.

## Immediate priority: close the Crossroads 2030 study

The immediate objective is to complete a reviewable concept study, not to claim flight readiness or wait indefinitely for provider contracts. Close it with a documented recommendation, an integrated reference case, quantified sensitivities, and an explicit register of unresolved validation and external dependencies. Use the existing [study](research/Crossroads%202030/README.md), [cargo integration and site screen](research/Crossroads%202030/integration-and-site-screen.md), and [launcher reference design](research/Crossroads%202030/launcher-reference-design.md) as the starting point. Record decisions and evidence in those documents; update the study webpage when the conclusions change.

**Progress to date:** A two-person, seven-day pre-positioned habitat and single cargo-flight commissioning are the study direction. The 5 t cargo allocation, 18 t TLI target, 5.6 m folded width and 100 W dormant-power objective are screening inputs, not verified capabilities. The study has initial mass, packaging, site, power, vehicle and launcher comparisons. The 2030 identity has editable vector and transparent raster assets. A world-space overview and agency profiles have also been published in the repository. The uncommitted astronaut model is a 2081 visual study, not evidence of an operational 2030 suit.

Work in this order, iterating where findings affect earlier assumptions:

1. [ ] **S30-01 — Close the integrated cargo reference case.** Use the [first integrated analytical case](research/Crossroads%202030/integrated-cargo-reference-case.md) to develop a dimensioned packed habitat, lander, departure stage and adapter layout; reconcile mass, centre of gravity, structural interfaces, fairing clearance, transfer, landing and thermal budgets with margins. Trace the intact pressure vessel from launch through landing, remote checkout and crew-usable access. Record which provider-specific contours and limits require external confirmation. ([Manifest](research/Crossroads%202030/starter-habitat-manifest.md); [integration screen](research/Crossroads%202030/integration-and-site-screen.md).)
2. [ ] **S30-02 — Close the site and survival case.** Compare the screened sites using available illumination and terrain evidence, time-varying power and darkness, batteries, thermal loads, communications, landing separation and access. Test the six-month unoccupied case and one-year stress case, including restart, power margins and impacts on delivered and launch mass. Identify where site data or assumptions limit the result.
3. [ ] **S30-03 — Complete the crew and contingency chain.** Trace survey, cargo delivery, commissioning, crew transport, surface access, the seven-day stay, ascent and Earth return. Describe readiness dependencies, site support, EVA and dust interfaces, radiation shelter, failure responses and abort/return availability. Compare against staying in the crew lander; distinguish demonstrated, developing and assumed capabilities.
4. [ ] **S30-04 — Decide the launcher trade at study level.** Compare the custom departure stage with the strongest purchased alternatives for the same payload, site and mission, including development, qualification, full campaign flights and operations. Test the 3/5/8 t cases, stage and lander assumptions, service availability and cost sensitivities. Record whether the custom stage has a demonstrated advantage or remains unproven; list provider quotes and integration assessments as external follow-up rather than invented facts. ([Launcher trade](research/Crossroads%202030/launcher-trade.md); [reference design](research/Crossroads%202030/launcher-reference-design.md).)
5. [ ] **S30-05 — Synthesize and close.** Reconcile budgets, vehicle roster, infrastructure, evidence maturity and decisions across the study. Publish a concise recommendation and readiness-based sequence, key sensitivities, residual risks and next validation steps; update the [study webpage](research/site-preview/crossroads-2030.html) and relevant decision records. Mark closure only when the integrated case and comparisons are traceable and outstanding external confirmations are clearly identified.

## Crossroads 2081 backlog — resume after 2030 closure

The following gates and checklist remain open. Work on them sooner only when it directly supports the 2030 closure or the creator changes priorities.

### 2081 design gates and sequence

**Priorities when 2081 work resumes:**

1. **Shared toy geometry — next; D02/D04, P01/P08.** Update the [Kestrel blockout](assets/prototypes/wave-1-modularity/README.md) with candidate corner contacts and locating details; check all four berths, Scout orientations, removable walls, drive deployment and hand access. Model Heron's folded and deployed carrier and its load clearance. Record dimensions, collisions and unresolved mechanisms.
2. **Physical playability — next; P05–P08, F06.** Build simple mockups of connections and accessible interiors. Test magnetic retention and release, encapsulation, figure and finger access, balance, repeated handling and stacking. Removable long walls remain a candidate from the [smooth-shell study](docs/container-playability-study.md); the former pull-release latch is superseded for the toy study.
3. **Heron, fuel and loads — ongoing trade study; M02/M05, D04.** Develop representative habitat, airlock, Scout and supply load cases; converge engineering estimates for Heron's dry mass, tank geometry, propellant and reserves. The [fuel trade](docs/designs/heron-container-trade-study.md) screens a larger tank but does not prove its fit or performance. Separately test the toy draft's container-envelope folded carrier and removable command module; the older four-frame engineering transport case remains an unproven comparison, with operational propellant separate.
4. **Kestrel and orbital logistics — ongoing integration; M03/M06, D02.** Develop berths, wet-tank handling, crew accommodation and representative initial assembly, rotation and expansion manifests alongside Heron. Four cargo positions and trip counts remain unproven. Account for Earth launch, transfer, tank exchange and return; see the [Heron handoff](docs/heron-bottleneck-handoff.md).
5. **System layouts and play — develop alongside the studies; D01–D08, P02/P03/P07/P09/P10.** Sketch the joined system, Haven and remaining vehicles; prototype loading, hoisting, connections, figure access and standalone play. Use the resulting fit and load evidence to revise the designs and compatibility/inventory plans.
6. **Earth–Moon orbit, propulsion and delivery comparison — active; M01–M06, D02/D04.** Compare Earth and lunar orbit reference cases, Kestrel's nuclear-thermal and alternative propulsion, autonomous round-trip mass, nuclear safety, two/four/more position layouts and Heron versus a single-use cargo landing mechanism. Kestrel completely supplies Heron in Wave 1. Analyse routine deliveries and initial Heron assembly separately; see the [first synthesis](research/earth-moon-reference-study.md) and the agreed [mission architecture](docs/mission-architecture.md). Matched trajectories, year-long windows and vehicle sizing remain open.
7. **Habitat geometry and interfaces — open engineering study; M02/M08, P01/P04.** Resume Q9–Q11 in the [geometry handoff](docs/container-geometry-handoff.md) when developing pressure ports, deployable habitats and handling families. Compare equipment, habitat and fuel alternatives, including larger sizes, against launch, logistics, occupancy and play. The toy envelope is a provisional comparison case, not an engineering constraint.

**Minimal Viable Designs:** Iterate these priorities with rough feasibility checks that affect size and interfaces. The initial Heron case is a loaded descent and two-person ascent with minimal cargo, using an attached operational tank supplied from Earth via Kestrel; tank exchange and support remain open. Fictional mass and actual toy weight are separate. The mission character and representative route in M01 are sufficient to begin, while feasibility and exact choices remain open.

**Future Design Refinements:** Complete detailed orbit/site selection, full propulsion comparison and margins, nuclear servicing, thermal and radiation studies, logistics and emergency timing as needed. Promote a specific refinement when it materially changes the toy's layout, compatibility or plausible operating concept. Do not check off a task merely because its detailed parts are deferred.

## 1. Mission and physics tasks (apply the gates above)

- [x] **M01 — Define reference missions for Minimal Viable Designs:** mission character, crew-stay targets and representative delivery, rotation and assistance sequences are documented. Exact orbits, site, transfer/loiter durations and supporting flight analysis remain future refinements.
- [ ] **M02 — Rate the standard loads:** specify intended contents, gross masses, centre-of-mass limits, orientation, lifting points and restraints for each first-wave container. Establish separate delivery and pickup cases.
- [ ] **M03 — Select Kestrel's propulsion:** the newer [propulsion comparison](research/kestrel-propulsion-comparison.md) also proposes a separate slower nuclear-electric cargo-tug scenario, without changing Kestrel's Wave 1 supply obligation or timing. Compare several nuclear-thermal options and other candidate propulsion against the same mission and payload, including the under-three-day goal and five-day outbound ceiling. Converge retained mass, tank volume, shielding, cooling, manoeuvring and return reserves before choosing.
- [ ] **M04 — Define nuclear operations at Crossroads:** establish the carrier's operating/approach geometry, cooldown assumptions, docking and servicing boundary, and any required Earth-orbit transfer arrangement.
- [ ] **M05 — Define the lander's flight cycle:** select chemical propellant, parking location, refuelling pattern, dry-mass allowance and descent/ascent reserves; calculate useful delivery and pickup ratings.
- [ ] **M06 — Design direct orbital handoff:** draw Kestrel/lander rendezvous, crew transfer, container alignment, grapple/handling and separation. Size any temporary waiting capability without a lunar orbital base.
- [ ] **M07 — Size background propellant support:** document surface production, electrical power, storage, bulk delivery and direct tanker/customer transfer assumptions. Establish what the small lander can actually supply.

  First-wave baseline: Earth-supplied fuel via Kestrel and an attached operational tank for Heron's initial sortie; lunar ice production is a later iteration. Surface bulk-fuel delivery remains to be studied. The later [handoff](docs/heron-bottleneck-handoff.md) supersedes the older logistics study's initial surface-refuelling and field-excursion assumptions.
- [ ] **M08 — Define the outpost's minimum operating case:** choose stay duration, power, life support, airlock layout, thermal/radiation provisions and stable surface support for the two-person starter habitat and separate two-person EVA airlock.

**Suggested starting sequence:** M02 ↔ D04 ↔ D02 ↔ P01/P06/P07, using M01 as a working mission basis and targeted M05 estimates. Iterate layouts and prototypes before detailed physics closure.

## 2. Develop basic designs for every vehicle and base or habitat

Basic design for each vehicle and base/habitat includes its silhouette, major component arrangement, crew and payload layout, interfaces and core play activity. Start with rough layouts, then develop the dimensioned views below. Maintain each design in its [working document](docs/designs/index.md); creating the document does not complete the design task.

- [ ] **D01 — Crossroads station:** develop the [basic design](docs/designs/crossroads-station.md) and produce dimensioned views showing its three pressure modules, hub, airlock, arm, assembly frame, docking clearance, solar arrays and radiators.
- [ ] **D02 — Kestrel:** develop the [basic design](docs/designs/kestrel.md); compare two, four and more cargo/fuel positions, a separate tug berth, crew accommodation, one occupied pressure-module connection, credible tanks, shielding and propulsion. The earlier toy-length target is not a hard limit; record resulting size at 1:72.
- [ ] **D03 — Utility tug:** develop the [basic design](docs/designs/utility-tug.md); set dimensions, cockpit/enclosure, tools, grapples, local manoeuvre budget, tow limits and rescue arrangement.
- [ ] **D04 — Container lander:** develop the [basic design](docs/designs/container-lander.md) using the [toy draft](docs/wave-1-toy-draft.md) for current packaging; draw folded, deployed, loaded, unloaded and hoisting configurations and check clearance, stability and access. Separately assess the engineering layout, transport and orbital assembly, repeated flights and refuelling; refine plume/ejecta protection later.
- [ ] **D05 — Lunar outpost:** develop the [basic design](docs/designs/lunar-outpost.md); draw the starter habitat, separate EVA airlock, included rover/carrier and an expanded configuration using Earth-built modules; allocate receiving positions, supports, access and utilities.
- [ ] **D06 — Included rover:** develop the [basic design](docs/designs/lunar-rover.md); define chassis, seated crew clearance, packed envelope, batteries, tools, restraints and unloading method; establish excursion and rescue/return limits.
- [ ] **D07 — Check habitation and emergencies:** establish usable occupied volume, supported crew/visitor numbers, stowage, circulation, evacuation and contingency support across the station, ship, lander and outpost.
- [ ] **D08 — Review the concept as a system:** reconcile drawings, budgets, routes and payload compatibility; record accepted engineering liberties and remaining uncertainty.

## 3. Specify the modular play system and build simple prototypes

- [ ] **P01 — Define interface families:** develop candidate corner-magnet toy attachments and locating features, robot grapples, pressure passages, specialised utilities and smaller equipment mounts. Test retention and access; keep structural attachment, crew passage and utilities distinct.
- [ ] **P02 — Publish a compatibility matrix:** show which modules/tools attach where, which adapters are needed and which connections provide services.
- [ ] **P03 — Design simple surface transport:** choose the trolley/winch or sliding-cradle arrangement; define guides, anchoring, load retention, final alignment, support transfer and reuse for subsequent modules.
- [ ] **P04 — Define the pressure-module connection:** design the occupied Kestrel berth, isolation hatches, vestibule and utility arrangement.
- [ ] **P05 — Prototype the crew figure:** the [static astronaut visual study](assets/prototypes/astronaut-suit/README.md) provides an editable 25 mm overall-height model and inspected renders. Resolve its scale convention against the nominal person-before-helmet target, then test articulation, seating, working poses and magnetic attachment; the visual model does not complete this task.
- [ ] **P06 — Prototype structural connections:** check assembly/release, tolerances, repeated use, stability and normal handling of connected toys.
- [ ] **P07 — Prototype moving equipment:** test arm holding positions, lander hoisting, handler movement, ramps/cradles and deployed/stowed clearances.
- [ ] **P08 — Verify collector access:** provide practical figure-placement openings and reachable controls without breaking the fictional scale.
- [ ] **P09 — Define the complete included inventory:** allocate figures, modules, rover carrier, tools, RTG science package and adapters to releases/bundles; preserve the lunar outpost's included rover.
- [ ] **P10 — Demonstrate complete activities:** storyboard or mock up orbital assembly, direct ship/lander transfer, outpost expansion, rover deployment and a bounded rescue/repair task. Check standalone play as well as combinations.

## 4. Finish the selected branding and visual language

- [ ] **B01 — Make production vector artwork for option C:** reproduce the selected Open crossroads symbol with clean geometry and simple lettering.
- [ ] **B02 — Specify typography and colours:** record the actual typeface or outlined lettering, spacing and production colour values.
- [ ] **B03 — Export the logo set:** provide horizontal, stacked and symbol-only versions, including transparent raster files and editable vector masters.
- [ ] **B04 — Check reproduction:** prepare one-colour/reversed versions and test small markings, clear space and minimum sizes.
- [ ] **B05 — Write the visual design guide:** define silhouettes, detail density, predominantly white finishes, functional colour coding, organisation markings and crew suits.
- [ ] **B06 — Name the remaining assets:** product naming is complete: Wren (utility tug), Heron (lunar container lander), Haven (lunar outpost playset) and Scout (included rover) are accepted in [DEC-008](docs/decision-log.md#dec-008--keep-wren-heron-haven-and-scout) and the [naming roster](docs/wave-1-vehicles.md#naming-roster). Character/organisation naming remains open. The separate [Crossroads 2030 identity](assets/branding/crossroads-2030/README.md) has vector and transparent PNG assets; it does not complete the 2081 production-logo tasks.
- [ ] **B07 — Design identity of containers:** define the shared frame silhouette, panel and pressure-vessel treatment, visible locks, hatch and handling-point language, EVA handhold details, markings and functional colours. Show how pressure modules, open equipment frames, rover/drone carriers, tank carriers, the airlock and connector remain recognisably related and distinguishable at 1:72. Coordinate with B05 and the interface standard F02.

The toyline name **Crossroads 2081**, station name **Crossroads**, ship name **Kestrel** and selection of **logo C** are already settled.

## 5. Complete supporting documents

- [ ] **F01 — Develop the mission architecture draft:** add selected parameters, route diagrams, load sequences, crew rotations and contingencies.
- [ ] **F02 — Write the container/interface standard:** document reference axes, envelope, ratings, connections, lifting/support provisions and prototype-backed dimensions.
- [ ] **F03 — Write vehicle budgets:** record mass, propellant, volume, power, heat rejection and margins, separating assumptions from calculated values.
- [ ] **F04 — Organise dimensioned drawing assets:** maintain current orthographic and joined/deployed/stowed views for all six physical designs.
- [ ] **F05 — Write the product contents/play specification:** turn P09–P10 into a clear inventory and activity document.
- [ ] **F06 — Start the prototype verification log:** record versions, photographs, observations, failures and resulting design changes.
- [ ] **F07 — Write the setting/organisation guide:** define the Mars-preparation project, operating geography, civilian organisations, industry scale and background support vehicles.
- [ ] **F08 — Complete glossary and source register:** the project [glossary](GLOSSARY.md), [2030 glossary](research/Crossroads%202030/GLOSSARY.md), study citations and source files already exist. Reconcile terminology and ensure technical assumptions trace to dated primary references; coverage is not yet complete.
- [ ] **F09 — Define compact Markdown schematics:** formalise the agreed component IDs, reference axes, named faces and typed connections for container assemblies and ship schematics. Include dimensions, positions/orientations when needed, deployed/stowed states and explicit unknowns; distinguish structural links from crew passages and utilities. Add worked examples to reduce repeated prose.

These documents capture the outputs of the design tasks above; they are not separate reasons to repeat the same analysis.

## 6. Product planning and project maintenance

- [ ] **C01 — Set product targets:** establish price range, total collection budget, quantities, manufacturing route and intended finish quality.
- [ ] **C02 — Resolve retail bundling:** decide how the five headline entries are sold, what accompanies Kestrel/the tug, and which additions are separate. The outpost/rover inclusion is confirmed.
- [ ] **C03 — Define materials and durability:** choose materials, wear/repair strategy, actual toy-weight targets and appropriate product-testing requirements.
- [ ] **C04 — Plan packaging and storage:** check protection, display/storage footprint, assembly instructions and handling of small accessories.
- [ ] **C05 — Review and commit current project changes:** review the modified glossary, branding, Haven, 2030 enabling-technology, Kestrel propulsion and archive files, plus the untracked 2030 branding, astronaut prototype and ESA/world-agency source files. Include subsequent changes as appropriate before a Git commit; preserve the distinction between completed assets and unverified studies.
- [ ] **C06 — Maintain decision consistency:** update the brief, descriptions, physics rationale, task status and change log when a working assumption changes.

## Scope reminders

- Five headline entries comprise six physical designs; the lunar outpost includes the rover.
- There is no lunar orbital base. Direct rendezvous is the operating proposal.
- The outpost grows through Earth-built container modules and includes simple surface handling.
- Nuclear fuel manufacture remains on Earth and outside product scope.
- Larger industry, Earth launch and bulk tanker services can remain background infrastructure.
- A new task is not approval for a new product, an invented payload rating or a change to the accepted scale.
