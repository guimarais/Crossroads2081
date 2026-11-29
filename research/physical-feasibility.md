# Crossroads 2081: physical feasibility of the provisional first wave

Research date: **29 November 2026**. Scope: a concept-level physics and architecture audit, using NASA technical sources and selected other primary sources. This is not a validated spacecraft design, production plan, cost forecast or prediction of what will exist in 2081.

The toyline is now named Crossroads 2081. This research was originally prepared under the working title Space 2081.

Current asset names are Crossroads for the LEO station and Kestrel for the Earth–Moon cargo ship. Generic base/carrier labels in this historical audit describe those roles.

**Historical scope note:** this audit assessed the earlier five-design lineup, with the rover as its own entry. The current Wave 1 replaces that entry with a lunar outpost playset including the rover: five headline entries and six physical designs. The rover and transport calculations below remain relevant, but this snapshot does not independently validate the added outpost. See the current [vehicle descriptions](../docs/wave-1-vehicles.md), [physics rationale](../docs/physics-and-engineering.md) and [decision log](../docs/decision-log.md).

## Verdict and minimum changes

**The five-design line can be made physically credible without changing its exploration focus or modular play system.** No new physics is needed. The base, chemical work tug, chemical lander and battery rover have strong functional precedents. The compact crewed nuclear carrier and dependable lunar propellant industry require substantial engineering advances and supporting infrastructure.

The main unresolved constraints are **mass, nuclear operating geometry and the exact transport route**, rather than whether the fictional vehicles can share a standard cargo frame.

Recommended minimum changes to the provisional brief:

1. Give every container a **gross mass limit, centre-of-mass envelope and intended load**. A standard external volume is not a standard mass. Use 2 t as a provisional normal-load study case and 5 t as a heavy-load comparison, not certified ratings. Keep two carrier berths and one lander berth provisionally.
2. Reserve significant carrier volume for propellant. Its accepted width makes substantial tanks geometrically possible; compact tankage is still an engineering trade, not a solved detail.
3. Keep the nuclear engine at the opposite end from crew, with an explicit shielding region and restricted operating directions. Use chemical thrusters and the tug for local handling. Leave the carrier's LEO arrival/departure arrangement open until it has a real orbit-change budget.
4. State which lunar orbit the carrier and lander use. A high lunar staging orbit and low lunar orbit impose different lander propellant requirements.
5. Treat lunar extraction, purification, power generation, liquefaction, surface-to-orbit delivery and orbital storage as an **offstage industrial system**, including bulk tankers. “Refuel at the Moon” requires all these functions; the small utility lander is not automatically its only exporter.
6. Describe nuclear equipment as Earth-manufactured, mission-rated units. Do not silently add nuclear fuel manufacture, reactor disassembly or irradiated-core work to the small orbital workshop.

These are proposed design constraints, not additional approved products or decisions.

## Brief being assessed

The setting is Earth–Moon space in 2081, preparing for Mars exploration. The wave contains five principal designs at 1:72, with nominal 25 mm crew. Dimensions below are fictional full-size equivalents, calculated from the toy dimensions.

| Design | Provisional configuration | Assessment |
|---|---|---|
| Orbital base | 32.4 m overall span; four crew; three pressure modules, airlock/service hub, external frame and arm; solar/battery | **Credible with ordinary spacecraft engineering.** Span alone does not establish habitable volume, power or structural capability. |
| Carrier | 25.2–28.8 m long, 14.4–15.84 m wide; two crew; two external 4 × 3 × 3 m containers and one chemical work tug; preferred high-thrust nuclear propulsion | **Plausible concept, unvalidated compact design.** Propellant, shielding, reactor endurance and LEO operations dominate. Hydrogen NTP remains provisional; ammonia NTP and nuclear electric are alternatives. |
| Utility tug | One crew; chemical propulsion; carried by carrier; local positioning, inspection and rescue | **Credible role.** Needs restrained acceleration, docking/grapple interfaces and a defined local manoeuvre budget. |
| Lunar lander | Two crew; chemical propulsion; one container below raised chassis, integral hoist and outboard legs; stays near Moon | **Credible architecture, capacity unresolved.** Payload mass, staging orbit, fuel, centre of gravity and hoist geometry must agree. |
| Rover | Two suited crew; unpressurised; battery powered; fits a container | **Credible for bounded sorties.** Payload packaging must include wheels, restraints, unloading and energy/thermal provisions. |

One carrier berth may connect a habitable mission module through a pressure connection. Ordinary freight containers do not become pressure vessels merely because their mounts fit. All first-wave loads intended for lander transport must satisfy its eventual mass and handling limits.

## 1. Carrier propulsion and propellant packaging

### What the evidence supports

Fission nuclear thermal propulsion (NTP) heats and expels propellant; nuclear electric propulsion (NEP) converts reactor heat into electrical power for electric thrusters. NTP offers high thrust; NEP trades lower thrust for greater propellant efficiency. The reactor fuel supplies energy and is distinct from the expelled propellant. [NASA, Space Nuclear Propulsion](https://www.nasa.gov/space-technology-mission-directorate/tdm/space-nuclear-propulsion/), sections describing NTP and NEP.

The most relevant compactness study is NASA-supported **Effect of Engine Thrust and Isp Tradeoffs and Alternate Propellants on ΔV Budget and Architecture Mass for 1st Generation Nuclear Thermal Propulsion Flight Test Systems** (2025). It compares hydrogen, ammonia and methane. Hydrogen has much lower liquid density, approximately one-tenth ammonia's and one-sixth methane's. Its example specific impulses are hydrogen 750–900 s, ammonia 375–450 s and methane 350–494 s. These are studied configurations, not interchangeable fuels retaining identical performance. The study concerns single-launch flight tests with zero payload, so its vehicle results cannot be transferred directly to this carrier. [NASA-hosted presentation, slides 5–8](https://ntrs.nasa.gov/api/citations/20240016493/downloads/SciTech%202025%20Presentation.pdf?attachment=true).

**Recommendation:** keep hydrogen NTP as the performance reference while testing its packaging. Ammonia NTP deserves a compact-layout comparison; it is not a free replacement. NEP is a stronger candidate if slow freight becomes the main job. Adding a complete electric drive merely because the reactor generates house power is unnecessary. A bimodal NTP system can provide power for refrigeration and crew systems without being a second propulsion architecture; this has NASA study precedent. [NASA, Modular “Bimodal” NTR Transfer Vehicle Design, 2004, p. 312](https://ntrs.nasa.gov/api/citations/20040182399/downloads/20040182399.pdf).

### Transparent mass sensitivity—not a ship design

Use the ideal rocket equation:

`propellant mass = post-burn mass × [exp(Δv / (g₀ × Isp)) − 1]`

For this calculation only, assume **900 s Isp**, **4.5 km/s per transport leg**, `g₀ = 9.80665 m/s²`, and liquid hydrogen density **70 kg/m³**. NASA's cislunar overview gives approximately 4.7 km/s for its illustrative LEO-to-low-lunar-orbit case; 4.5 km/s here is a rounded sensitivity input, not the selected route. Actual endpoints, inclination, timing, finite burns and reserves matter. [NASA cislunar presentation, 2016, slide 29](https://ntrs.nasa.gov/api/citations/20160004376/downloads/20160004376.pdf?attachment=true); [NASA tank-sizing example, Appendix C](https://ntrs.nasa.gov/api/citations/19890006704/downloads/19890006704.pdf).

**The 20 t and 30 t retained masses below are arbitrary test values, not estimates.** They represent the carrier, crew systems, retained tug and other non-NTP items. Each includes the nominal tank/engine structure for that hypothetical case; the calculation does not iterate structure as tank size changes. Containers weigh either 2 t or 5 t gross, including their shells and payload.

| Assumed retained mass | Two containers, total gross mass | Ideal H₂ for outbound leg | Liquid volume | Departure mass |
|---:|---:|---:|---:|---:|
| 20 t | 4 t | 16.0 t | 228 m³ | 40.0 t |
| 20 t | 10 t | 20.0 t | 285 m³ | 50.0 t |
| 30 t | 4 t | 22.6 t | 323 m³ | 56.6 t |
| 30 t | 10 t | 26.6 t | 380 m³ | 66.6 t |

The ideal per-leg mass ratio is 1.665. Each added tonne carried through this leg adds about **0.665 t / 9.5 m³ of hydrogen**. Changing the illustrative Δv to 4.0 or 5.0 km/s changes propellant/post-burn-mass ratio to 0.573 or 0.762. These are independent calculations, not NASA vehicle-performance claims.

The accepted refuelling at both ends is important: an empty return does **not** require carrying all return hydrogen outbound. At the same assumed Δv, the 20 t retained-mass example needs 13.3 t of hydrogen after refuelling for an unloaded return. Any returned cargo increases that requirement. Reserves, trapped propellant, cooling consumption, boil-off and RCS are additional; no allowance has been silently declared adequate.

### Does this fit the accepted dimensions?

There is no clear geometric contradiction at the accepted **roughly 15 m width**. For example, two ideal capsule-shaped liquid volumes, each 4 m diameter and 12 m **overall** length, total approximately **268 m³**. Each consists of an 8 m cylindrical section plus two hemispherical ends. That is about 18.8 t of hydrogen at the assumed density, before ullage, walls, insulation, plumbing or protection. At toy scale, each is about 5.6 cm diameter and 16.7 cm overall length.

This illustrates packaging space, not a proposed final tank layout or proof that the ship works. Crew accommodation, cargo clearance, engine, shields, cooling, tug deployment and structural load paths still need room. The larger mass cases may require bigger tanks, a different layout or smaller payload/route demands. A slender fuselage with token tanks would misrepresent the selected propulsion.

Ammonia offers a useful contrast: with the same hypothetical 24 t post-burn mass and 4.5 km/s, **450 s** gives about **42.5 t of propellant**, versus 16.0 t for hydrogen at 900 s. Assuming ten times hydrogen's liquid density gives roughly 61 m³ rather than 228 m³. This deliberately simplified comparison shows **less volume but much more mass**; it omits different engines, tanks and thermal systems. A system trade must converge those masses before declaring a winner.

### Reuse is more than refuelling

NASA's 2022 nuclear-systems report describes NTP thermal cycling, cooldown, fuel endurance and restart challenges. Its cited mission concepts considered a few hours of hot operation and relatively sparse restarts, not indefinite commercial shuttle service. The same report distinguishes launch/assembly of spacecraft elements from assembling or refuelling reactor internals in space. [NASA Utilization of Space Nuclear Systems, July 2022, printed pp. 1, 7 and 24–25](https://www.nasa.gov/wp-content/uploads/2023/04/nasa-utilization-of-space-nuclear-systems.pdf).

**2081 engineering liberty:** assume durable engines qualified for a specified number of burns and cumulative hot time, inspections, replacement hardware and dependable cryogenic service. Do not claim uranium endurance alone establishes the ship's lifetime or that a new hydrogen fill resets engine wear.

## 2. Nuclear geometry, crew safety and the LEO base

NASA shielding work treats crew dose, heating of cryogenic propellant and component damage together. Its example Mars architecture uses roughly 80 m separation; it also discusses scattered radiation and the geometry of shadow shields. That example is **not a universal minimum length**, but it shows why a 25–29 m crewed carrier needs an explicit shielding/mass trade. A shield protecting the forward cabin does not protect every approach direction or a worker beside the reactor. [Shielding Development for Nuclear Thermal Propulsion, 2015, PDF pp. 1–3 and 10–11](https://ntrs.nasa.gov/api/citations/20150006884/downloads/20150006884.pdf?attachment=true).

Put crew and the occupied mission berth in the protected forward region. Cargo swaps must not remove essential shielding without replacing its function. Show dedicated propulsion-zone clearance and forward docking/grapple points. The tug is a good way to manipulate cargo without placing crew beside the engine.

**LEO assembly is credible; routine operation of the nuclear carrier at the base remains unresolved.** A historical DRACO assessment specified delayed reactor activation and a high demonstration/disposal orbit to manage reentry and collision consequences. This is a mission-specific precedent, not a universal physical prohibition or a 2081 legal rule. [DRACO Environmental Assessment, October 2023, §2.1.2.3, printed p. 2-3 / PDF p. 13](https://www.nasa.gov/wp-content/uploads/2024/01/draco-final-ea-oct2023.pdf).

Two plausible arrangements remain open:

- A purpose-designed carrier returns to the LEO yard under an established shielding, cooling, approach and operating regime. This needs engineering justification, especially for previously operated reactors.
- The nuclear transport system berths farther out; chemical transport carries cargo and crew between it and the LEO yard. This adds a substantial transfer function and cannot be assigned to the tiny tug without its own mass/propellant budget.

Chemical docking jets solve close manoeuvring, **not automatically a large orbit change or Earth-orbit capture**. An orbit-only carrier also receives no atmospheric braking unless a suitable aerobraking system is deliberately added. The report recommends neither a minimum safe altitude nor a fixed shield thickness.

The base's nuclear-handling scope is still open. Receiving a sealed fresh unit, docking a previously operated engine and opening irradiated reactor hardware are different capabilities. Keep nuclear fuel fabrication on Earth; put major nuclear overhaul elsewhere unless explicitly added to the setting.

## 3. Base, interfaces, lander and rover

### Base and occupied modules

Three pressure modules for four crew can be credible, but duration and usable internal volume must be specified. A 4 × 3 × 3 m envelope is 36 m³ gross box volume, not 36 m³ living space. An ideal 3 m diameter capsule of 4 m overall length contains only about **21.2 m³ external geometric volume**; a 2.7 m diameter capsule within the same length contains about **17.7 m³**. Walls, insulation, structure, hatches, systems and furnishings reduce usable space further. These are geometric examples, not prescribed shapes.

NASA evaluates net habitable volume together with mission duration, functions, crew size and layout. Therefore no universal volume allowance has been imposed here. [NASA-STD-3001 Volume 2, §8 Architecture](https://www.nasa.gov/reference/8-0-architecture-vol-2/), [Appendix C definitions](https://www.nasa.gov/reference/appendix-c-vol-2/).

Solar/battery power is a credible LEO choice. Include radiators, attitude/orbit control, eclipse energy storage, life support and a docked or otherwise dependable evacuation craft outside the five-design product scope. The external arm also transfers reaction loads to the base: it positions cooperative payloads gently; it is not an unlimited crane for any nearby ship. Assembly means joining and commissioning delivered parts, not automatically fabricating complete spacecraft from raw materials. [NASA ISAM, Assembly section](https://www.nasa.gov/isam/).

### Commonality that survives contact with physics

A common cargo frame and robot-handling interface are well supported. NASA's FRAM work provides a practical precedent for standardised mechanical/power/data accommodations, while pressure passage, fluid transfer and robotic grasping remain distinct requirements. [Robotic Transfer and Interfaces for External ISS Payloads, slide 20](https://ntrs.nasa.gov/api/citations/20140008717/downloads/20140008717.pdf?attachment=true); [ISS External Payload Proposer's Guide, §3](https://explorers.larc.nasa.gov/HPSMEX/MO/pdf_files/ISS-External-Payload-Proposers-Guide.pdf).

Use compatible structural mounts across freight and pressure modules, with keyed specialised connections where needed. Provide real load paths: transfer burns and landing loads go through the frame and latches, rather than through a decorative hose or figure handhold. A pressurised carrier berth needs a sealed vestibule/hatch connection; freight latches alone cannot supply it.

### Lunar lander

The underslung container and integral hoist are plausible. Before capacity is fixed, select a staging orbit and gross payload rating. A reusable lander needs propellant for descent, landing control, ascent, rendezvous and reserves; a heavy pickup can be more demanding than dropping a load and returning empty. Outboard legs, adequate ground clearance, a landing attitude/centre-of-mass envelope and controlled load transfer during hoisting are essential.

NASA's 2020 ascent-vehicle comparison illustrates approximately **3.9 km/s for a low-lunar-orbit surface round trip**, versus **5.5 km/s from near-rectilinear halo orbit (NRHO)**. These sums concern the study's descent/ascent and NRHO–LLO transfers, not every RCS or contingency requirement. A separate 2017 NASA/international-agency study uses 450 s hydrolox and 370 s methalox examples. These are historical study inputs, not a universally applicable lander specification. [NASA, A Parametric Assessment of Lunar and Mars Ascent Vehicle Synergy, 2020, p. 4 / Figure 2](https://ntrs.nasa.gov/api/citations/20205007701/downloads/Lewis_etal_AParametricAssessmentofLunarandMarsAscentVehicleSynergy_ASCEND2020_v2.pdf); [Global Exploration Roadmap Derived Concept, 2017, p. 4 / Table 2](https://ntrs.nasa.gov/api/citations/20170004964/downloads/20170004964.pdf).

An independently recalculated sensitivity test assumes an **arbitrary 5 t retained lander mass**, the same container gross mass on both descent and ascent, no surface refuelling, and ideal performance. No additional reserve, boil-off or mass-growth allowance is included. Using `propellant = (5 t + payload) × [exp(total Δv / g₀Isp) − 1]`:

| Study route / fuel | 2 t container: propellant / departure mass | 5 t container: propellant / departure mass |
|---|---:|---:|
| LLO round trip / hydrolox | 9.9 / 16.9 t | 14.2 / 24.2 t |
| LLO round trip / methalox | 13.5 / 20.5 t | 19.3 / 29.3 t |
| NRHO round trip / hydrolox | 17.3 / 24.3 t | 24.8 / 34.8 t |
| NRHO round trip / methalox | 24.9 / 31.9 t | 35.5 / 45.5 t |

These values do not size a real lander: engine, tanks and structure must converge with propellant mass. They show that **one cargo slot need not mean a small fuelled vehicle**. Returning empty is materially easier: the 5 t payload / LLO / hydrolox example needs about 9.9 t ideal propellant if the payload is delivered and not replaced, assuming equal half-round-trip Δv. Surface refuelling changes the mission and its supporting logistics. LLO benefits the lander in this comparison; that alone does not make it the best orbit for the entire transport/depot network.

An upright 3 m-high underslung container requires more than 3 m clearance below its load-bearing attachment structure, before hoist/feet allowances: more than 42 mm at toy scale. The chassis cannot be a very low, squat shape while keeping that arrangement. During ascent/descent the load needs latches and guides, not a freely swinging suspension. Payload inertia remains unchanged by low lunar gravity. Engine placement must keep hot plume impingement and entrained regolith from damaging the container, hoist and legs; a prepared pad helps but does not by itself validate the configuration. [NASA Lunar Surface Data Book, 2025, §6.2.1, printed p. 41](https://ntrs.nasa.gov/api/citations/20250002845/downloads/M2M-30044%20Lunar%20Surface%20Data%20Book%20Baseline_Final.pdf).

An external cargo hoist should not rely on a crew member manually lifting a full container. Provide restraints for the load in flight and a method to release it without destabilising the chassis. NASA's lunar cargo-offloading research explicitly considers handling interfaces and lander-integrated lifting equipment. [Lunar Surface Cargo Offloading Concepts, 2022, §II-A and Table 3](https://ntrs.nasa.gov/api/citations/20220005086/downloads/Cargo%20Offloading%20-%20ICES_template_2022%20-%20Final.pdf).

### Rover and utility tug

The battery rover has a particularly strong precedent. NASA's rover brief describes the two-person Apollo LRV as approximately **3 × 2 m** in plan (its table lists 3.0 × 2.1 m), with folded transport and deployment. The table's dimensions become approximately 42 × 29 mm at 1:72, within the container's roughly 56 × 42 mm external plan. It establishes plausible packaging, not the new rover's mass or clearances. The same brief explains why operational rescue/return limits differ from battery range. [NASA OCHMO-TB-023, 2023, pp. 2 and 5](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-023-extraterrestrial-surface-transport-vehicles-rovers.pdf).

Its packed envelope must include restraints, unloading provision, batteries, tools and folded equipment; crew travel separately while it is stowed. A compact vehicle used near its lander has a clearer energy/rescue story than an unrestricted long-range expedition rover. Battery operation does not establish survival through long darkness or permanently shadowed terrain: define duration and recharge/thermal support.

The chemical tug is credible for slow module transfers and local rescue. It needs independent attitude control, reaction-force-aware grapple points, reserve propellant and a clear rescue capacity. Moving an unoccupied module, towing a large disabled carrier and rescuing several people are different ratings. Its main thrusters must not fire through a payload, toward radiators or onto exposed crew.

## 4. Lunar production and depots: the supporting system

The assumed industrial chain is coherent:

**Resource assessment → excavation/extraction → water capture and purification → electrolysis → product drying/liquefaction → protected storage → transport to orbital depot → transfer/refill.**

NASA's water-processing assessment describes why purification and product drying belong in the chain. Its 2025 development review still identifies uncertainty in polar-water form, concentration and distribution; it also lists regolith, metals, silicon and ceramics as potential commodities. These establish a development direction, not an operating lunar mine. [NASA, Technology Assessment for Producing Propellant from Lunar Water, 2023, p. 1](https://ntrs.nasa.gov/api/citations/20230005189/downloads/nesf2023-abstract-Propellant%20from%20Water.pdf); [Progress Review of NASA Lunar ISRU Development, May 2025, slides 2 and 10](https://ntrs.nasa.gov/api/citations/20250003730/downloads/Progress%20Review%20NASA%20Lunar%20ISRU_Sanders.pdf?attachment=true).

Hydrogen can supply NTP, while oxygen plus hydrogen can supply a hydrolox lander. This is useful shared infrastructure, not proof every small thruster should use the same cryogens. Ammonia would need nitrogen-bearing feedstock or imports; lunar water alone cannot make it. Dense construction cargo should usually stay local unless exporting a refined product or manufactured component has a defined use.

Cryogenic storage needs heat-leak control and pressure management; repeated venting loses propellant. NASA studies active and passive approaches to reduce that loss. [NASA Zero Boil-Off Tank, Background](https://www.nasa.gov/glenn/glenn-expertise-space-exploration/physical-sciences-program/fluid-science/zero-boil-off-tank-zbot/).

Surface production does not put fuel in orbit for free. A NASA depot study evaluated processing locations, depot locations and bulk versus canister transfer. Its result preferred L1 for its particular missions and assumptions, not all transport networks. [Architecture Study for a Fuel Depot Supplied from Lunar Assets, 2016, abstract](https://ntrs.nasa.gov/citations/20160012100).

**The small one-container lander should not silently supply the whole carrier fleet.** Even an ideal 3 m-diameter capsule tank with 4 m overall length encloses only 21.2 m³, about 1.5 t of liquid hydrogen before ullage, tank walls, insulation and supports. A 16–20 t hydrogen refill therefore needs many such loads; real deliveries must also pay the lander's own propellant and handling costs. Larger bulk tankers and/or a different processing/depot arrangement can remain background infrastructure without adding a wave-one release. A common freight container and a cryogenic tank container may share mounts while having different usable capacities.

Production also needs industrial power. As an illustrative terrestrial benchmark, use **50 kWh electricity per kg hydrogen** for electrolysis; DOE's low-temperature PEM system table spans a 55 kWh/kg status value and 51/46 kWh/kg targets. Producing 20 t hydrogen at the illustrative value consumes **1 GWh**, averaging roughly **1.4 MW over 30 days** or **6 MW over seven days**. Stoichiometrically it also requires approximately 180 t water before losses. Mining, purification, liquefaction, heat rejection and export add requirements. This is a throughput illustration, not a lunar plant design or a thermodynamic minimum; heat-assisted electrolysis can divide its energy demand differently. [DOE PEM electrolysis targets, system table, updated May 2026](https://www.energy.gov/cmei/fuels/technical-targets-proton-exchange-membrane-electrolysis).

**2081 liberty:** assume a reliable, adequately powered industrial chain with productive deposits and maintainable equipment. Treat it as one of the largest advances in the setting, alongside durable reusable NTP. Neither advance follows automatically from known physics.

Earth-made uranium systems and Pu-238 RTGs fit this supply chain. RTGs use decay heat rather than a reactor chain reaction; a current MMRTG reference produces about 110 W electrical and 2 kW thermal at roughly 45 kg. It suits a modest science payload, not the industrial mine's main supply. [NASA RPS performance table, 2016](https://ntrs.nasa.gov/api/citations/20160010064/downloads/20160010064.pdf?attachment=true).

A fast-spectrum, sodium-heat-pipe surface reactor is a credible candidate, with Kilopower/KRUSTY precedent. Lunar vacuum does not require zero internal coolant pressure, and fast spectrum does not follow from low pressure. The complete plant needs conversion equipment, shielding, radiators and distribution. Its architecture/output remain provisional. [NASA Kilopower overview, 2018, system overview](https://ntrs.nasa.gov/api/citations/20180005553/downloads/20180005553.pdf?attachment=true).

## 5. Acceptable toy liberties and boundaries

Reasonable liberties include thicker connector walls, reinforced arms, enlarged handholds, simplified hoses, robust hinges, removable roofs and simplified deployment mechanisms. These preserve the fictional functions while making a 1:72 object usable.

A realistic hatch cannot also provide finger access. For example, the ISS common berthing passage is approximately 50 × 50 inches, only about 17.6 × 17.6 mm at 1:72. Removable panels are a sensible toy solution. [NASA, EVA Airlocks and Alternate Ingress/Egress Methods, 2018, printed p. 124](https://www.nasa.gov/wp-content/uploads/2017/02/2018-_eva_airlocks_and_alternate_ingressegress_methods_document.pdf).

Magnetic figure feet represent toy attachment, not artificial gravity. Rotation is still necessary if the fiction later includes artificial gravity. Minimal figure articulation, magnet retention, connector tolerances and loaded arm strength require physical toy prototypes; this audit has not validated them.

White surfaces are credible for thermal control; specialised finishes reflect or emit different wavelengths differently. White colour does not shield energetic particles, and radiators need not be black. Keep functional exceptions for solar cells, insulation, optics and hot engine components. [NASA Small Spacecraft Thermal Control, discussion of surface finishes and coatings](https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/).

Do not use toy simplification to imply negligible tankage, consequence-free hot nuclear operations beside crew, instant orbital travel, unlimited rescue capacity or a universal container with unlimited payload mass.

## Open design gates

Before drawing final basic layouts, resolve: **container gross mass and centre of gravity; lunar staging orbit; carrier retained mass/tank packaging; propulsion choice; nuclear operating/LEO transfer arrangement; base crew-stay duration and module usable volume; lander delivery and pickup ratings; rover sortie duration and unloading; and the base's nuclear-handling boundary.**

The line can proceed with labelled provisional values and visible engineering allowances. Its claim should be “credible future vehicles based on known physics,” rather than “NASA-validated mission designs.”
