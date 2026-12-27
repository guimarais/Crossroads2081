# Crossroads 2030: study synthesis and reading guide

**Project review · 26 December 2026**

Crossroads 2030 asks how a modest human presence on the Moon might be established using present-day technology and vehicles in development. This synthesis brings together the project's habitat, landing, site, launcher and support studies, plus the later uncrewed cargo-tug and radiation work. Relevant Crossroads 2081 research supplies context; its fictional vehicle requirements are not automatically requirements for 2030.

This is a review of the project's evidence and reasoning, not certification of a mission or a complete refresh of all space-program announcements. The original source documents are dated snapshots; external plans and vehicle specifications can change. Some source pages were checked on 26 December 2026, but not every claim in every earlier study was independently reverified for this synthesis.

## What the work says

The project has a coherent **starter mission concept**, but no complete, verified delivery system. Its working direction is a small habitat pre-positioned on the lunar surface, remotely checked before a crew departs Earth, and used by two people for seven days. The design should survive six months without occupants, with a year as a stress case. A separate crew lander and Earth-return chain are essential dependencies. The habitat is provisionally left on its cargo lander, subject to stability, crew access and protection from later landings. ([Study overview](README.md); [habitat decision](docs/adr/0001-preposition-a-reusable-starter-habitat.md); [single-flight commissioning decision](docs/adr/0003-commission-the-habitat-from-a-single-cargo-flight.md).)

The central obstacle is the **whole delivery chain**: the pressure vessel, its equipment, lander, departure stage and launcher must work together, and the landed habitat must be reachable and usable. A quoted rocket capacity or successful lunar touchdown alone does not establish that chain. The first 5 t habitat package and the later 30 t tug shipment are different illustrative cases and must not be added together or treated as equivalent missions.

The strongest current conclusion about the nuclear-electric cargo tug is conditional: an uncrewed slow tug could be valuable for scheduled expansion cargo, but no Crossroads trajectory has yet reached lunar orbit, no cargo radiation dose has been calculated for a viable flight, and there is no qualified handoff or landing design. The exploratory tug has not replaced the starter-habitat baseline.

## Evidence, assumptions and status

| Topic | What the project has | Status and implication |
|---|---|---|
| Starter mission | Two people, seven days; pre-position and check out the habitat. Six months unoccupied, with one year as a stress case. | **Project direction**, not a proven operating capability. The crew return chain and a crew-lander-only comparison remain necessary. |
| First cargo | An intact, rigid habitat and support equipment with a **5 t** landing allocation, including **0.75 t** of unallocated mass within that total. | **Working allocation**, not a measured manifest or rated lander payload. A 15.4 m³ gross cylindrical volume is not furnished, accessible crew volume. |
| Launch and lander | About **16.15 t** wet lander and cargo at injection in the 450 s idealized case; an **18 t** target and about **43.4 t** Earth-orbit departure stack for the target case. | **Sensitivity arithmetic**, not capability. The 1.85 t difference is unallocated injection headroom, not validated reserve; cryogenic losses, structural mass and trajectory margins remain unresolved. |
| Surface survival | A **100 W** dormant-shadow objective and initial battery studies. | **Objective**, not a thermal model or demonstrated average load. Site-specific darkness, recharge and hardware temperatures determine whether it works. |
| Cargo tug | A separate example uses **30 t cargo**, **30 t dry tug**, **10 t propellant** and **1 MW** propulsion input. | **Exploratory assumptions**; no reactor, shield, radiator or tug mass closure. Earth/Moon screens stop before lunar capture. |
| Radiation | Illustrative allocations for electronics, natural space radiation and reactor exposure, with a notional 120-day accounting schedule. | **Requirements placeholders**, not calculated doses or a feasible flight schedule. Actual trajectory, reactor source term, 3D geometry, activation and qualified component limits are missing. |
| Lunar surface | de Gerlache Rim 2 and Mons Mouton Plateau are screened regions. | **Candidates**, not selected sites or proven cargo/crew landing pairs. Local terrain, visibility, power and route data are needed. |

## 1. The habitat and the first visit

The project intentionally starts small. A pre-positioned shelter can be checked before people rely on it and potentially reused between visits. That advantage comes with new work: remote health monitoring, pressure and thermal survival, stable power, a reliable restart, and crew access to a site that may be separate from the crew lander. The simpler competing option is for the crew to stay in the lander. The study has not yet demonstrated that the separate habitat provides enough benefit to justify its extra cargo, maintenance and infrastructure.

The [starter manifest](starter-habitat-manifest.md) divides the 5 t allocation among structure, hatches and access, life support, thermal control, power, supplies, communications, interfaces and a 750 kg unallocated allowance. The inventory is an aid to comparison, not a component-by-component design. Its principal unresolved tests are a furnished interior, safe suited entry and exit, pressure isolation, seven-day consumables and contingency reserves, and reliable operation after the dormant interval. The cabin's gross volume cannot be assumed to be free space for the crew.

**Assessment:** Keep the pre-positioned case as the working study direction, but compare it with a crew-lander stay using the same two-person, seven-day surface objective and the same accounting for support flights, contingencies and future visits. Do not select either by habitable volume alone. ([Enabling technologies](enabling-technologies.md); [vehicle evidence](vehicle-evidence.md).)

## 2. Getting the intact habitat to the Moon

The [integrated cargo reference case](integrated-cargo-reference-case.md) puts the folded habitat and lander above a dedicated departure stage. Its geometry illustrates an integration problem rather than solving it: a 4.35 × 3.35 m rectangular cabin enclosure needs approximately 5.49 m of circular clearance before motion and manufacturing tolerances. Against a 5.6 m nominal circular package, that is only about **5.5 cm radial difference** at the limiting corners. The stage and lander envelope, load paths, deployable hardware and real provider fairing contour still have to fit.

The reference propulsion screen makes the pressure on mass visible. With its assumed 450-second effective propulsion efficiency and ideal maneuver budget, the 5 t cargo plus a 3 t retained lander yields about 16.15 t at translunar injection. The 18 t target leaves about 1.85 t of unassigned injected mass. The 43.4 t Earth-orbit stack is the corresponding **target-capacity** example; the smaller idealized 16.15 t case gives about 39.54 t at departure-burn start. These are different accounting cases, not competing measurements. The target's headroom is not a proven reserve for boil-off, guidance, landing, structure and all other unknowns.

The integrated study's illustrative tank vessels also consume nearly all the available height before insulation, supports and engines have been fitted. That is a warning to revisit the arrangement and mass allowance, not proof that the hardware cannot be designed. Real stage and lander interfaces, lunar descent loads and a mission-specific trajectory are outstanding. ([Integrated case](integrated-cargo-reference-case.md); [cargo and site screen](integration-and-site-screen.md).)

**Assessment:** Keep the existing one-launch architecture as a benchmark, but compare it against a complete purchased delivery for the *same* intact habitat and site. A NASA concept study of a single-launch mission for a payload exceeding 4 t provides an architectural comparison, not an available or contracted Crossroads service. [NASA Moon Base transportation concept](https://ntrs.nasa.gov/citations/20260005172).

## 3. Launcher choice and economics

The [launcher trade](launcher-trade.md) considers purchased services, a provider carrier with a custom departure stage, a clean-sheet launch vehicle and refueling architectures. The key distinction is between Earth-orbit capacity, translunar injection, useful landed payload and a commissioned habitat: each is a different result with different hardware and costs.

The proposed custom stage must earn its place against purchased alternatives after development, qualification, launch integration, supporting flights and operations are included. Blue Origin advertises **up to 10 t to translunar injection for New Glenn 7x2 with GS3**, and **up to 20 t for 9x4 with GS3**. Those are provider claims for distinct planned configurations, not a mission-specific promise for this habitat. [Blue Origin GS3 announcement](https://www.blueorigin.com/news/new-glenn-expands-reach-with-gs3).

Similarly, Blue Origin advertises Blue Moon Mark 1 with **up to 3 t cargo on 7x2** and says capacity would be significantly greater on 9x4 without stating a specific 9x4 rating on the referenced page. It would be wrong either to rule out all Mark 1 configurations at 3 t or to assume the 5 t case fits the larger one. [Blue Moon Mark 1](https://www.blueorigin.com/blue-moon/mark-1).

**Assessment:** There is not yet a demonstrated cost, delivery or integration advantage for a custom stage. Request or model comparable service scopes, then decide on development using the same payload, location, success criterion and flight count. Historical carrier guides are useful screens; their clearances and adapter limits are not substitutes for current provider interfaces. ([Launcher reference](launcher-reference-design.md); [interface sources](s30-01-sources.md).)

## 4. Site, power and surface operations

The [site screen](integration-and-site-screen.md) compares de Gerlache Rim 2 and Mons Mouton Plateau and uses separate published lighting examples to test the power system. These regions are useful places to search, not evidence that nearby safe cargo and crew landing sites with a walkable route have been found. A landing pair must satisfy local slope and roughness, communications, sunlight, landing dispersion, plume and ejecta, and the crew's ability to travel or be rescued. NASA's [lunar south-pole environment overview](https://www.nasa.gov/reference/moonbase-environment/) explains why local topography and environmental conditions matter.

The study's 400 kg illustrative battery allocation provides **28.8 kWh delivered** after its assumed end-of-life, depth-of-discharge and efficiency factors. That covers **288 hours at 100 W** in the simplified continuous-darkness case, before considering the actual thermal and operational profile. At 250 W, a long shadow can require much more battery mass; flying additional surface mass has a multiplied effect on the launch stack. These examples show sensitivity, not a validated power system. A time series is needed because short light periods may not recharge batteries before the next shadow.

**Assessment:** Prioritize a specific pair of candidate locations and a time-resolved energy and communications model. Carry the mass consequence back into the habitat and launcher case. Model crew access, protected equipment and later landing ejecta alongside power rather than treating site selection as a map choice alone.

## 5. Reusing rocket structures for base materials

The [stage-habitat trade](launcher-stage-habitats-and-nep.md) asks whether rocket hardware can become a habitat or an assembly component. The historical benchmark is Skylab, which used an S-IVB-derived workshop **outfitted on Earth**. It did not demonstrate sending astronauts into a used propellant tank and converting it after flight. [NASA's space station history](https://www.nasa.gov/humans-in-space/space-stations/).

The study distinguishes a ground-outfitted stage-derived module, a proposed in-orbit conversion of a used stage, an unpressurized structural use, and a purpose-built habitat launched as cargo. Only an upper stage deliberately placed in an appropriate recoverable orbit, retained with its operator's agreement and designed for the later role is a credible candidate. Tank condition, residual propellants, structural stability, access, pressure qualification and radiation protection all need investigation. A large outer diameter is not usable interior volume.

**Assessment:** Use the ground-outfitted module and a conventional purpose-built habitat as the main comparisons. Treat a spent-stage conversion as an additional development program, initially screening less demanding unpressurized uses. Do not credit a discarded stage as a free, crew-ready habitat. The first 5 t landed case and the 30 t orbital cargo example remain separate until a lander and manifest connect them.

## 6. The uncrewed cargo tug

The proposed nuclear-electric tug would carry materials and resources from Earth orbit toward the Moon; crew would travel separately. A direct, remotely controlled transfer to a compatible lunar cargo lander is one possible handoff. A lunar orbiting base is not required by that idea, and arrival in lunar orbit is not the same as delivery to the surface.

ESA's [RocketRoll](https://www.esa.int/articles/about-us/directorates/space-transportation/future-space-transportation/rocketroll-nuclear-electric-spacecraft-study) examined nuclear-electric concepts and identified further reactor, shielding, power-conversion, thermal and thruster work. It does not provide a qualified Crossroads tug or a guaranteed lunar cargo rating.

The project's first [Earth-only screen](earth-spiral-radiation-screen.md) used the illustrative 30 t cargo, 30 t dry tug and 10 t propellant case. It exhausted fuel after 83.5 continuous powered days at approximately **34,217 km altitude**, still Earth-bound in that simplified model. The subsequent [departure trade](cargo-tug-trajectory-trade.md) included a simplified moving Moon, but intentionally stopped cases before lunar approach. For the baseline, its corresponding maximum was about **40,596 km from Earth's center**; the difference is largely Earth's radius, not conflicting results.

The follow-up showed that more propellant, a smaller load or a higher starting orbit can increase outward reach under that steering law. Doubling assumed power shortened powered time but held dry tug mass unrealistically constant; a higher starting orbit requires additional delivery capability. None of the cases solves lunar targeting, capture, propellant reserve, handoff, landing or tug return.

**Assessment:** Continue the tug as a later logistics trade, not as the proven first-habitat transport. Select comparable cargo, deadline and destination cases, then solve complete trajectories with realistic Moon positions and capture before making claims about trip time, capacity or risk.

## 7. Radiation and reactor safety

The cargo is uncrewed, but radiation affects its electronics, sensors, insulation, seals, supplies and the tug itself. Slow passage through Earth's trapped radiation environment can increase exposure. Solar particles and cosmic radiation continue beyond Earth, while an operating reactor adds neutron and gamma fields. Material activation and shutdown radiation may affect a remote lander handoff and any later crew handling. These effects use different quantities and cannot be collapsed into a single universal dose figure.

The [cargo radiation budget](cargo-radiation-budget.md) gives one hypothetical electronics point a 20 krad(Si) qualification target and divides a 10 krad(Si) planning ceiling between possible sources and reserve. Those figures are **invented design allocations**, not component test results or predicted exposure. The example's 120-day timeline and seven-day shutdown interval are also assumptions; neither establishes a safe trajectory or separation distance.

The necessary next sequence is: solve a time-tagged trajectory; calculate natural particle environments; transport those particles through the actual cargo shielding; model a specified reactor's operating and post-shutdown radiation and material activation; and compare each cargo or lander component with its relevant test and acceptance data. ESA's [IRENE/AP9-AE9 documentation](https://nom.esa.int/models/irene) describes trajectory-based trapped-particle environment inputs; it is not itself a complete cargo-dose or reactor-safety analysis. The project's [radiation source notes](cargo-radiation-sources.md) give the model boundaries.

**Assessment:** Radiation is a constraint on the trajectory and vehicle design, not a final add-on. At present there is no defensible number for actual cargo dose, shield thickness, safe shutdown interval or handoff distance.

## 8. What Crossroads 2081 contributes

The 2081 work is most useful as a way to ask systems questions: how loads pass between an Earth-orbit facility, a cargo vehicle, a lunar lander and a surface site; how reusable vehicles are fueled and maintained; and how habitats expand. Its [Earth–Moon reference study](../earth-moon-reference-study.md) exposes the sensitivity of logistics to orbit, masses and propellant. Its [NASA Moon Base comparison](../nasa-moon-base-guide-comparison.md) highlights power, handling, dust, shielding and communication dependencies. The [lunar program comparison](../lunar-base-program-comparison.md) compares architectures and their maturity.

Those documents also contain later-setting assumptions. Kestrel's crewed mission goals, Heron's fictional lander, the Haven outpost's occupancy and reactor direction, and toy-scale container geometry are **not 2030 vehicle specifications**. Conversely, 2030's uncrewed tug case does not alter Kestrel's established Wave 1 supply requirements.

## Questions to resolve next

1. **Complete one starter-habitat chain:** reconcile layout, mass, landing loads, thermal storage, deployment, access and provider interfaces. Identify the point where external provider confirmation is required.
2. **Choose representative candidate sites and operation windows:** evaluate terrain, separate landing locations, communications, time-varying power, storage and crew route together.
3. **Compare habitat versus crew-lander stay:** use the same crew, duration, contingencies and full campaign accounting, including unattended survival and later visits.
4. **Compare cargo services on matched terms:** include useful landed cargo, usable volume, development and qualification, supporting launches, readiness, integration and unknown price. Decide whether the custom stage has any demonstrated advantage.
5. **Bound the tug's job:** select the expansion shipment, required arrival deadline, lunar destination and lander interface. Compare an NEP tug with solar-electric, chemical and hybrid alternatives, including tug dry mass, reactor/shield, injection and return or disposal.
6. **Close the radiation analysis only after defining the mission:** combine natural environments, reactor and activation analysis with actual materials, component test data and handoff conditions. Add any shielding and packaging mass back into the transport calculation.
7. **Publish the study conclusion with uncertainty:** identify what is established, what is a project assumption, what is a modeled sensitivity, what is provider-claimed or proposed, and what remains unverified. These are study-closure requirements, not a demand to have built flight hardware.

The prioritized project checklist is [TASKS.md](../../TASKS.md); its S30-01 through S30-05 tasks remain open. The later tug analysis adds context and should not be mistaken for completion of those tasks.

## Reading list: project documents

Read the first five for the core decision; continue into the specialist sections as needed. Links go to the project's own analysis, not independently validated specifications.

### Essential path

1. **[Crossroads 2030 overview](README.md).** The mission, assumptions, architecture and links to the studies. Start here to understand the scope.
2. **[Starter habitat manifest](starter-habitat-manifest.md).** What the first mission must deliver, the 5 t allocation, dormant power and transfer sensitivity. Use it to understand the payload before evaluating launchers.
3. **[Integrated cargo reference case](integrated-cargo-reference-case.md).** Follow the package, mass, interfaces and touchdown-to-checkout sequence. Read the closure register for the unknowns.
4. **[Cargo integration and site screen](integration-and-site-screen.md).** Why fairing geometry, lighting, batteries and separate landing sites constrain one another.
5. **[Launcher trade](launcher-trade.md)** and **[launcher reference design](launcher-reference-design.md).** Compare complete delivery architectures and understand the custom-stage benchmark. Read the former for the choices and the latter for the arithmetic.

### Cargo tug and radiation path

6. **[Launcher-stage habitats and NEP](launcher-stage-habitats-and-nep.md).** Stage reuse, the distinction between dry and wet workshops, uncrewed cargo architecture and the nuclear-electric concept.
7. **[Cargo radiation budget](cargo-radiation-budget.md).** The representative 30 t shipment and the deliberately hypothetical radiation allocations and handoff gates.
8. **[Earth departure screen](earth-spiral-radiation-screen.md)** followed by **[cargo tug trajectory trade](cargo-tug-trajectory-trade.md).** What the simple models show and, especially, what they do not prove. The first model's time-tagged output is for interface exploration; the second model's CSV is a summary, not a full ephemeris.
9. **[Cargo radiation sources](cargo-radiation-sources.md)** and **[launcher habitat sources](launcher-habitat-sources.md).** Go back to source evidence and the limits of the models and historical precedents.

### Supporting and 2081 context

10. **[Enabling technologies](enabling-technologies.md)** and **[support infrastructure](support-infrastructure.md).** Life support, power, communications, mobility and the assets a first visit depends on.
11. **[Vehicle evidence](vehicle-evidence.md)** and **[mission heritage](mission-heritage.md).** Separate flown operations, development work and proposed capabilities.
12. **[Lunar program comparison](../lunar-base-program-comparison.md)** and **[NASA Moon Base guide comparison](../nasa-moon-base-guide-comparison.md).** Put Crossroads choices beside the public program architectures, while observing the 2081 context and date.
13. **[Earth–Moon reference study](../earth-moon-reference-study.md)** and **[Kestrel/Heron logistics comparison](../kestrel-heron-logistics-comparison.md).** Read for mass accounting, rendezvous and transport dependencies, not as direct ratings for the 2030 mission.
14. **[ESA nuclear source analysis](../esa-nuclear-plans-sources.md).** Distinguish nuclear-electric spacecraft studies, nuclear-thermal propulsion and possible surface power.

## Reading list: original external sources

These are selected entry points, not an exhaustive bibliography. Read an operator's capacity statement as an advertised configuration, and a NASA or ESA concept as a study or program plan at its date, unless it explicitly documents a completed operation.

1. **[NASA Moon Base phases](https://www.nasa.gov/moonbase-phases/)** — a program-level starting point for the sequence of reconnaissance, infrastructure and habitat capabilities. Plans and dates can change.
2. **[NASA lunar south-pole environment](https://www.nasa.gov/reference/moonbase-environment/)** — the terrain, illumination and operating conditions behind the site and power questions.
3. **[NASA Moon Base transportation concept](https://ntrs.nasa.gov/citations/20260005172)** — a single-launch heavy-cargo concept to compare with the project's custom departure-stage approach. It is a concept, not a contracted Crossroads service.
4. **[Blue Origin GS3 announcement](https://www.blueorigin.com/news/new-glenn-expands-reach-with-gs3)** and **[Blue Moon Mark 1](https://www.blueorigin.com/blue-moon/mark-1)** — provider descriptions of different injection and landing configurations. Obtain current mission-specific integration and service data before treating advertised maxima as usable capacity.
5. **[NASA Artemis payload interface document](https://ntrs.nasa.gov/api/citations/20240010949/downloads/M2M-30035%20APIDD-Baseline_NASA%20STI%20DAA%2020240010949.pdf#page=58)** — a starting point for understanding payload interfaces and why actual launch and landing environments need vehicle-specific definition.
6. **[NASA history of space stations and Skylab](https://www.nasa.gov/humans-in-space/space-stations/)** — the demonstrated ground-outfitted workshop precedent; read before assuming in-orbit conversion of used tanks was flown.
7. **[ESA RocketRoll concept study](https://www.esa.int/articles/about-us/directorates/space-transportation/future-space-transportation/rocketroll-nuclear-electric-spacecraft-study)** — what ESA examined for nuclear-electric spacecraft and which technology areas still needed work.
8. **[ESA SMART-1 overview](https://www.esa.int/et/articles/about-us/directorates/science/smart-1/smart-1-overview)** — an electric-propulsion lunar mission that provides operational context, not a performance rating for a heavy nuclear tug.
9. **[NASA HERMES radiation study](https://ntrs.nasa.gov/api/citations/20210026350/downloads/IEEE%202022%20HERMES%20Final%20Paper%2001092022.pdf#page=5)** — why slow electric-propulsion transit and equipment-specific shielding complicate radiation design. Its doses are for its own case and must not be copied into Crossroads.
10. **[ESA IRENE/AP9-AE9 model description](https://nom.esa.int/models/irene)** and **[NASA electronics radiation guidance](https://www.nasa.gov/reference/jsc-radiation/)** — the distinction between an environment model, shielded dose and component effects.

The 2026 NASA Moon Base User's Guide is cited and discussed in the project's [guide comparison](../nasa-moon-base-guide-comparison.md). Its [PDF link](https://www.nasa.gov/wp-content/uploads/2026/04/moon-base-architecture-users-guide.pdf) could not be opened during this review; the comparison and its page references remain a useful pointer, but the guide itself should be checked when accessible.
