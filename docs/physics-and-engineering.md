# Physics and engineering behind Crossroads 2081

Technical rationale for the provisional first wave. Evidence reviewed through **29 November 2026**.

This document explains why the vehicles take their present forms, which constraints come from physics, and which details remain design choices. It assumes no access to the originating conversation. It is a concept study, not a flight design, safety certification or NASA endorsement.

Read the [project brief](project-brief.md) for the creative requirements, [vehicle descriptions](wave-1-vehicles.md) for the products, [open design points](open-design-points.md) for unresolved decisions, and [documentation roadmap](documentation-roadmap.md) for future work. The shorter [physical-feasibility audit](../research/physical-feasibility.md) records the earlier consolidated assessment.

## 1. How to interpret the evidence

Three kinds of statement appear here:

- **Accepted direction:** a creative or product requirement selected for this project. Acceptance does not make its implementation physically validated.
- **Engineering recommendation:** a proposed way to satisfy that requirement while respecting known physics.
- **Illustrative calculation:** a deliberately simplified sensitivity test. Its assumed masses, performance and margins are not vehicle ratings.

Sources also have different meanings. Apollo and the ISS provide flight precedents. KRUSTY provides a ground demonstration. NASA mission papers provide architecture studies, sometimes with historical schedules that are no longer relevant. An agency studying a technology establishes serious technical interest; it does not establish a working industrial system or guarantee its availability in 2081.

The line's largest engineering assumptions are a maintainable nuclear transport fleet, effective cryogenic storage/refuelling and a productive lunar resource industry. These require development of materials, machinery, controls and operations. They do not require a new force of nature.

The current wave has **five headline entries**: **Crossroads** orbital station, **Kestrel** Earth–Moon cargo ship, utility tug, lunar lander and a lunar surface outpost **including the rover**. There are **six physical designs**, because the rover remains a separate functioning vehicle. Headline entries do not establish the final retail packaging or carrier/tug bundling. The surface outpost replaces the standalone rover as a headline entry; its supporting physics is covered in Section 10.

The generic technical terms “LEO base/yard” and “carrier/cargo ship” below refer to Crossroads and Kestrel respectively. Crossroads 2081 is the toyline name.

### Decision → physical reason → design consequence → open issue

The consequences below are engineering interpretations, not additional approved product features.

| Decision or current direction | Physical reason | Consequence for the design | Still open |
|---|---|---|---|
| One scale: 1:72; nominal 25 mm crew | Dimensions must remain consistent when craft carry one another | Check interiors, folded equipment and cargo clearances against the same figure | Physical figure/joint and connector prototypes |
| Small orbital assembly base | Orbit permits assembly without supporting Earth weight; inertia remains | External frame, arm, cooperative grapples and gentle handling | Exact orbit, structural loads and stay duration |
| Four base crew; three pressure modules | Crew need atmosphere, equipment and usable activity space | Allocate actual pressure volume and systems space | Habitable layout and endurance |
| Solar/battery LEO base | Sunlight supplies energy; eclipses interrupt supply | Arrays, storage, power electronics and radiators occupy space | Power budget and deployed envelope |
| Carrier: two cargo slots and one tug | Every carried item adds inertia and propulsion demand | Preserve credible tanks and handling clearances | Gross payload and retained mass |
| Carrier width 20–22 cm | Roughly 15 m fictional width offers packaging room | A broad working vehicle can accommodate substantial tank volumes | Layout and shielding feasibility |
| High-thrust nuclear preferred | Prompt major manoeuvres require useful acceleration | NTP is the performance reference; chemical auxiliaries remain useful | Hydrogen versus ammonia; final drive |
| Compact tanks are a priority | Liquid density and required propellant mass determine volume | Compare complete propulsion systems, not just tank appearance | Accepted performance/volume compromise |
| Refuelling at both ends | Carrying return propellant outward increases departure mass | Separate outbound and inbound loading plans | Refuelling locations, transfer arrangement and delivery throughput |
| No lunar orbital base; direct carrier–lander rendezvous | Two spacecraft can meet without a permanent facility | Land the local craft; retain transport/logistics functions on the visiting spacecraft | Crew/cargo handoff geometry, waiting endurance and direct refuelling arrangements |
| One occupied carrier berth | Structural compatibility does not create a pressure seal | Purpose-built pressure module, passage and isolation hatches | Connection geometry and occupied load cases |
| One container per lunar sortie | Slot count says nothing about payload mass | Define delivery, pickup and centre-of-mass limits | Normal and heavy-load ratings |
| Underslung load and integral hoist | Large loads need controlled support and ground access | Raised frame, outboard legs, latches and guided lifting | Clearance, stability and engine placement |
| Chemical utility tug | Local operations need independent, controllable thrust | Docking jets, grapples and a limited mission budget | Propellants, endurance and rescue capacity |
| Two-person short-stay lunar outpost around one delivered pressure module; rover included | A transported habitat must work under surface gravity and lunar environmental conditions | Earth-built module, stable ground support, crew access, power and thermal provisions | Stay duration, power source, initial equipment, expansion layout and footprint |
| Simple surface transport mechanism integral to the playset | Landing and habitation areas need not coincide; loads still need controlled movement | Study a low handler with guided movement and controlled pulling | Exact trolley/winch/track mechanism, anchoring and load limit |
| Battery rover in a container | Short trips can use stored electricity and shared transport | Fold/stow equipment; provide unloading and recharging | Range, terrain and survival duration |
| RTG science payload | Decay heat provides modest continuous power | Dedicated thermal and electrical interfaces | Payload duty cycle and installation |
| Lunar water/oxygen industry | Local matter can become consumables and propellant | Mining, processing, power, tanks and bulk export exist offstage | Capacity, deposits and chosen processes |
| Earth makes nuclear fuel | Nuclear fuel manufacture is specialised | Import engineered systems; exclude fuel manufacture from product scope | Base handling of sealed/previously operated units |
| Predominantly white vehicles | Suitable coatings help manage solar absorption and heat emission | Retain functional surface finishes | Detailed thermal layout |

## 2. Space operations are changes of orbit

### Distance is not the mission budget

A spacecraft in orbit is moving under gravity. To meet another vehicle, it must arrive at the right place at the right time with a suitably matched velocity. Being visually nearby is insufficient: two crossing trajectories can have a dangerous relative speed. Rendezvous therefore needs navigation, timing, propulsion and a controlled final approach. NASA's flight-dynamics work treats transfer targeting and relative motion as explicit calculations. [NASA, GEONS Mathematical Specifications, 2024, §9 Orbit Control Algorithms](https://ntrs.nasa.gov/api/citations/20240004259/downloads/GEONSMS_R3_0_NASA-TP-20240004259.pdf).

**Delta-v**, written `Δv`, is the accumulated change in velocity a propulsion system must provide. It is a useful mission-budget quantity, not the vehicle's distance travelled or its cruising speed. A route includes departure, capture, rendezvous, corrections and any planned plane changes. Specifying only “Earth orbit to Moon orbit” leaves important parts undefined. NASA's orbital-mechanics tutorial distinguishes orbital energy changes from simply travelling along an existing orbit. [NASA, Basics of Space Flight, Chapter 3](https://science.nasa.gov/learn/basics-of-space-flight/chapter3-4/).

For design work, every trip should eventually list its starting orbit, destination orbit, cargo state, manoeuvres, elapsed time and reserve policy. The toys can compress elapsed time. The fiction should preserve the difference between a local workpod and a vehicle equipped for inter-orbit transport.

### Burn, coast, capture

A high-thrust transport need not run its main engine throughout the journey. It can perform major burns, coast and brake or capture near the destination. Maintaining speed in vacuum does not require continuous thrust. Low-thrust electric propulsion instead often operates for long intervals to accumulate its velocity change. These are different operating styles, not merely different colours of engine plume. [NASA, Space Nuclear Propulsion, NTP/NEP descriptions](https://www.nasa.gov/space-technology-mission-directorate/tdm/space-nuclear-propulsion/).

This makes deployed radiators, communications, navigation and life support important during apparently quiet coast periods. A coasting ship is still operating. Solar tracking or reactor power generation may continue even when the main thrust nozzle is inactive.

### Why keep the assembly base in LEO?

Low Earth orbit is a credible assembly location when much of the equipment and crew initially arrive from Earth. NASA's historical Mars Design Reference Architecture 5.0 aggregated mission elements in LEO. A later NASA assessment makes the essential qualification: the best aggregation orbit depends on launch and in-space propulsion, with other Earth–Moon locations attractive for some architectures. Neither document establishes a universally best construction orbit. [NASA, Human Mars Mission Design—The Ultimate Systems Challenge, 2017, §5.1.5](https://ntrs.nasa.gov/api/citations/20170008879/downloads/20170008879.pdf).

For this line, the base can assemble modules, install equipment, inspect hardware, support crews and prepare Mars-related components. Assembly location and departure staging need not be identical. The base can serve a wider transport network without every completed vehicle departing directly from its docking port.

The exact LEO altitude and inclination remain open. Earth proximity helps access but does not eliminate drag, debris management, communications geometry or orbit maintenance. The external arm also exchanges momentum with the station. These consequences should appear in the layout and operations brief rather than being hidden behind the word “orbital.” [NASA, Catalog of Earth Satellite Orbits](https://science.nasa.gov/earth/earth-observatory/catalog-of-earth-satellite-orbits/).

### Which Moon orbit?

Low lunar orbit, abbreviated **LLO**, and a **near-rectilinear halo orbit**, abbreviated **NRHO**, are materially different destinations. A higher staging orbit may suit a wider exploration network while increasing the lander's surface-access burden. NASA selected Gateway's orbit through a multi-factor architecture comparison, not solely by minimising one vehicle's burn requirement. Gateway is a comparison example here, not part of this line's infrastructure. [NASA, Why NRHO: The Artemis Orbit, 2022 architecture white paper](https://www.nasa.gov/wp-content/uploads/2023/10/acr22-wp-why-nrho-the-artemis-orbit.pdf).

The numerical lander comparison in Section 9 illustrates that trade. It does not decide the whole network. A sensible selection also considers the carrier, tankers, communications, surface destinations, maintenance and crew contingencies.

### Rendezvous without a lunar orbital base

**Accepted direction: there is no lunar orbital base.** “Lunar orbit” names the target trajectory, not a station or warehouse. The carrier and lander can rendezvous directly. Apollo provides a flight precedent for a landing craft returning to a separate orbiting spacecraft without a station between them; it does not validate this line's reusable cargo or refuelling design. [NASA, The Apollo Program, Rocket and Spacecraft section](https://www.nasa.gov/the-apollo-program/); [NASA, Apollo's Lunar Module and lunar-orbit rendezvous, 2019](https://www.nasa.gov/history/apollos-lunar-module-bridged-technological-leap-to-the-moon/).

The lander replaces the **surface-link function**, rather than every function a station could provide. It can exchange crew and a container with the visiting carrier, descend to the outpost and return. Limited consumable or fuel transfer is possible if specifically equipped and mass-budgeted. Long-term warehousing, indefinite accommodation, major repair and bulk nuclear-transport refills do not follow from that role.

**Engineering recommendations:** define a compatible crew-transfer arrangement, accessible container handoff and cooperative grapples/latches. A pressure-compatible crew port is one candidate; exact docking, container alignment and grapple geometry remain unvalidated. The carrier's tug or handling equipment may assist only within their eventual ratings. A lander waiting independently in orbit still needs navigation, attitude control, communications, electrical/thermal support, propellant and a defined endurance. Schedule the arrival, departure and contingency rendezvous so those needs do not silently depend on an absent station.

### Earth return and launch remain real work

The carrier is an orbit-only vehicle. It has no automatic entitlement to aerobrake. Using an atmosphere for braking requires a suitable structure, thermal protection, trajectory and operational plan; otherwise capture must be supplied propulsively or by another deliberately designed arrangement. NASA's mechanics tutorial treats atmospheric braking as a specific means of removing orbital energy. [NASA, Basics of Space Flight, Chapter 3](https://science.nasa.gov/learn/basics-of-space-flight/chapter3-4/).

The Earth launcher is outside wave one. Lunar propellant delivered to an Earth-orbit refuelling point could support refilling an upper stage or spacecraft **after it reaches orbit**. That does not provide thrust during its initial ascent from Earth's surface. Supply and transport must reach the customer before they help it; the delivery vehicle's own propellant and energy remain part of the network. NASA's depot study is relevant supply-chain research, not a selection of a lunar orbital depot for this line. [NASA, Architecture Study for a Fuel Depot Supplied from Lunar Assets, 2016, abstract](https://ntrs.nasa.gov/citations/20160012100).

## 3. Energy, fuel, propellant and thrust

These terms should remain distinct throughout the line:

- **Energy source:** what supplies usable energy, such as sunlight, chemical reaction, fission or radioactive decay.
- **Propellant:** matter expelled to generate rocket thrust.
- **Chemical fuel and oxidiser:** reactants carried by a chemical rocket. Both contribute to expelled propellant mass.
- **Nuclear fuel:** material whose nuclear reactions or decay release energy. In ordinary solid-core NTP it is not the bulk reaction mass thrown out of the nozzle.
- **Power:** energy delivered per unit time, measured in watts.
- **Thrust:** force, measured in newtons. High power or high exhaust speed does not by itself establish high thrust.

For a simplified rocket, effective exhaust speed `vₑ`, propellant flow `ṁ`, thrust `F` and specific impulse `Isp` relate as:

`F = ṁvₑ` and `vₑ = g₀Isp`.

`g₀ = 9.80665 m/s²` is the standard reference acceleration used in the definition, not the local gravity where the engine operates. Specific impulse expressed in seconds is a propellant-efficiency measure. It is not a burn-duration or engine-lifetime rating. [NASA Glenn, Specific Impulse](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/specific-impulse/).

### The propulsion choices

| System | How it produces thrust | Why it might fit | Cost imposed on the design |
|---|---|---|---|
| Solid-core NTP | Fission heats a flowing propellant, normally hydrogen | High thrust and efficient major manoeuvres | Reactor/shielding, hot-material endurance and substantial tankage |
| Nuclear electric | Fission supplies electricity for electric thrusters | Low propellant consumption for appropriate freight missions | Low acceleration, power conversion and heat rejection |
| LOX/LH₂ chemical | Oxygen and hydrogen react | High chemical efficiency; shared lunar water supply | Two cryogenic products and bulky hydrogen storage |
| LOX/methane chemical | Oxygen and methane react | Denser fuel and more manageable storage than hydrogen | Lower efficiency; carbon supply and cryogenic systems |
| Small auxiliary propulsion | Chemical, cold-gas or other mission-appropriate thrusters | Precise local translation and attitude control | Dedicated consumables, power and control hardware |

NASA's propulsion and liquid-system references support these distinctions. The table is an application assessment, not a forecast of the most common 2081 engine. [NASA, Space Nuclear Propulsion](https://www.nasa.gov/space-technology-mission-directorate/tdm/space-nuclear-propulsion/); [NASA, Liquid Propulsion Systems, density versus performance discussion](https://ntrs.nasa.gov/api/citations/20140002716/downloads/20140002716.pdf); [NASA methane-engine research, 2015](https://www.nasa.gov/technology/space-travel-tech/nasa-tests-methane-powered-engine-components-for-next-generation-landers/).

### Current recommendation and its boundary

Hydrogen NTP is the carrier's **provisional performance baseline**. Its high thrust fits a crewed transport that may take varied assignments. It is not finally selected: compactness remains important, and ammonia NTP deserves comparison. NEP remains a credible alternative if slower transfers become acceptable. No source establishes one engine as universally optimal without a vehicle, route and operating model.

The chemical utility tug and lander are accepted exceptions to the nuclear preference. Their roles need not inherit the carrier's engine technology. In particular, putting a nuclear reactor in every small work craft is not necessary to establish a nuclear transport economy.

### Hydrogen versus ammonia

A NASA-supported 2025 study compared hydrogen, ammonia and methane NTP for initial flight-test architectures, not this loaded crewed carrier. It treats hydrogen as roughly one-tenth the liquid density of ammonia and one-sixth that of methane. Its example Isp inputs span 750–900 s for hydrogen, 375–450 s for ammonia and 350–494 s for methane. These are different studied engine cases; they are not a recipe for changing fluid while retaining 900 s performance. [NASA-hosted NTP propellant trade, 2025, slides 5–8](https://ntrs.nasa.gov/api/citations/20240016493/downloads/SciTech%202025%20Presentation.pdf?attachment=true).

The useful question is whether the complete vehicle becomes better, not whether its liquid is denser. Ammonia may reduce tank volume and simplify storage while requiring more propellant mass. ESA's ALUMNI study explicitly identifies ammonia as potentially advantageous for some missions while retaining hydrogen as the maximum-efficiency choice. [ESA, Nuclear Rocket Engine for Moon and Mars, 2025](https://www.esa.int/Enabling_Support/Space_Transportation/Future_space_transportation/Nuclear_rocket_engine_for_Moon_and_Mars).

Water, methane and other thermal propellants also need purpose-designed chemistry, materials and performance analysis. A dense fluid cannot inherit hydrogen's exhaust efficiency by assumption. Likewise, “use less material” must specify whether it means less consumed mass, less tank volume, less hardware mass or less total infrastructure.

### Bimodal is not automatically a second drive

A bimodal nuclear thermal system can produce electrical house power between thrust events. NASA has studied that electricity supporting crew systems and active hydrogen refrigeration. It does not automatically provide an adequately sized electric propulsion plant. Thrusters, power electronics, conversion machinery and radiators must each earn their mass. [NASA, Modular Bimodal NTR Transfer Vehicle Design, 2004, p. 312](https://ntrs.nasa.gov/api/citations/20040182399/downloads/20040182399.pdf).

## 4. Carrier mass and tank volume

### The ideal rocket equation

For constant effective exhaust speed, an ideal isolated burn gives:

`Δv = g₀Isp ln(m₀/mf)`

and therefore:

`mp = mf[exp(Δv/(g₀Isp)) − 1]`.

Here `m₀` is mass before the burn, `mf` mass afterward and `mp` expelled propellant. Payload, structure, tanks, crew systems and retained equipment all contribute to mass. Reserve propellant still aboard at the end must also be represented. The expression does not select an engine or include all real manoeuvre losses. [NASA Glenn, Ideal Rocket Equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ideal-rocket-equation/).

### A worked carrier sensitivity test

Use **900 s Isp**, **4.5 km/s for one leg** and **70 kg/m³ liquid hydrogen**. The route value is a rounded test input, not the chosen mission. NASA's illustrative cislunar chart gives about 4.7 km/s for its LEO-to-LLO case. Other endpoints and trajectories differ. [NASA cislunar presentation, 2016, slide 29](https://ntrs.nasa.gov/api/citations/20160004376/downloads/20160004376.pdf?attachment=true); [NASA tank-sizing example, Appendix C](https://ntrs.nasa.gov/api/citations/19890006704/downloads/19890006704.pdf).

The hypothetical retained masses below are **20 t and 30 t**, including carrier structure, systems, crew accommodation, retained tug and other non-NTP items. They are arbitrary sensitivity values, **not estimates**. Two containers weigh either 2 t each or 5 t each gross. The model does not iterate heavier tanks and structure as propellant capacity increases.

| Assumed retained mass | Total cargo mass | Ideal outbound H₂ | Liquid volume | Departure mass |
|---:|---:|---:|---:|---:|
| 20 t | 4 t | 16.0 t | 228 m³ | 40.0 t |
| 20 t | 10 t | 20.0 t | 285 m³ | 50.0 t |
| 30 t | 4 t | 22.6 t | 323 m³ | 56.6 t |
| 30 t | 10 t | 26.6 t | 380 m³ | 66.6 t |

For these inputs, `exp(4500/(9.80665 × 900)) ≈ 1.665`. Each added tonne carried through that leg requires about 0.665 t, or 9.5 m³, of extra ideal liquid hydrogen. Changing the test Δv to 4.0 or 5.0 km/s changes propellant/post-burn-mass ratio to approximately 0.573 or 0.762. These are our calculations, not NASA carrier-performance results.

The table excludes explicit reserve, cooldown, trapped-liquid and boil-off allowances. It does not establish sufficient thrust, acceptable radiation dose or structural strength. A later mass budget must converge engine, shield, tanks, radiators and payload with the required propellant.

### Refuelling changes what must travel

Refuelling at Earth and lunar ends is accepted. This does not require a permanent lunar orbital depot: a suitably equipped tanker can rendezvous directly with the carrier. Consequently, the carrier need not carry every kilogram of return propellant outward. In the same 20 t retained-mass test, an unloaded return requires 13.3 t ideal H₂ after refilling. Returned cargo raises that requirement. If the expected supply or transfer is unavailable, the mission needs a defined contingency rather than assuming a free return.

The 2 t and 5 t container values remain **normal-load and heavy-load study cases**. A shared 36 m³ envelope might hold a light laboratory or dense manufactured stock. Filling both boxes to their geometric limit need not satisfy the same mass rating.

### Can the tanks fit?

The accepted carrier is 35–40 cm long and 20–22 cm wide as a toy: 25.2–28.8 m by 14.4–15.84 m in the fiction. That substantial width helps. Consider an ideal capsule volume 4 m in diameter and 12 m **overall** length:

`V = πr²(L − 2r) + 4πr³/3`

With `r = 2 m`, `L = 12 m`, this is about **134 m³**. Two such liquid volumes total **268 m³**, holding about 18.8 t H₂ at the assumed density. Each becomes approximately 56 mm diameter and 167 mm long at 1:72.

This is a geometry demonstration, not the tank arrangement. It leaves out ullage, walls, insulation, feeds, protective structure and installation clearances. It also does not prove space remains for the cabin, engine separation, shielding, cargo, tug and thermal hardware. The broad hull is promising enough to continue layout studies; it does not validate the retained masses in the table.

Using fewer large tanks can make the layout clearer and reduce duplication of fittings, but does not reduce the liquid capacity demanded by the mission. Extremely compressed or slush hydrogen is not an order-of-magnitude solution. NIST describes roughly a 15.5% density improvement for one 50%-solid slush case. That is an incremental improvement with additional thermal/handling implications. [NIST, Selected Properties of Hydrogen, slush-density discussion](https://www.govinfo.gov/content/pkg/GOVPUB-C13-16cf1d9f0c247008262065f7cf144b3e/pdf/GOVPUB-C13-16cf1d9f0c247008262065f7cf144b3e.pdf).

For comparison only, keeping 24 t post-burn mass and 4.5 km/s but using **450 s** produces about **42.5 t ammonia propellant**, versus 16.0 t hydrogen at 900 s. Assuming ammonia is ten times as dense gives about **61 m³**, versus 228 m³. Less liquid volume comes with much more mass. Different engine, tank and storage masses must be included before choosing the actual system.

## 5. Nuclear operations, shielding and service life

### A protected direction is not universal protection

A shadow shield protects a defined region behind it. Reactor distance, shielding and exposure time influence dose; scattered radiation also matters. NASA's NTP shielding paper considers crew dose alongside propellant heating and component damage. Its example Mars arrangement uses about 80 m separation, but that is an architecture example, **not a hard minimum length for every NTP ship**. [NASA, Shielding Development for Nuclear Thermal Propulsion, 2015, PDF pp. 1–3 and 10–11](https://ntrs.nasa.gov/api/citations/20150006884/downloads/20150006884.pdf?attachment=true).

For the compact carrier, the engineering recommendation is to put crew and the occupied module forward, with a dedicated shielding region and clear approach directions. Do not make an interchangeable freight box an unacknowledged essential shield. Removing cargo must not invalidate the protected configuration. Payload movement, crew EVA and tug approaches must be checked against reactor geometry.

Natural space radiation is a separate issue. Water and other hydrogen-rich materials can contribute to protection, but protection is material- and layout-dependent; a white paint scheme does not supply it. NASA distinguishes shielding research for energetic particles from ordinary thermal surface treatments. [NASA, Protecting Astronauts from Space Radiation](https://www.nasa.gov/science-research/heliophysics/real-martians-how-to-protect-astronauts-from-space-radiation-on-mars/).

### Shutdown is not disappearance

After operation, a reactor still contains radioactive products and can release decay heat. Cooling and handling constraints do not end when thrust stops. NASA's historical bimodal NTR work explicitly includes heat rejection and post-burn cooling. [NASA, Mars Reference Mission Addendum, 1998, §A5.3](https://www.nasa.gov/wp-content/uploads/2023/11/1998-06-jsc-mars-ref-mission-3.0-nasa-sp-6107-addendum.pdf).

The fiction can assume engineered cooling and controlled berthing, but should identify them. Neither instant harmlessness nor a permanently dangerous arbitrary exclusion distance should be invented as a shortcut. The actual system requires a reactor, shielding and thermal analysis.

### The LEO conflict is still open

The historical DRACO assessment delayed activation until a sufficiently high demonstration orbit and planned high-orbit disposal. This illustrates the importance of reentry and collision consequences. Its selected altitude and policy are specific to that programme; they are not a universal physical prohibition or an assumed rule in 2081. [DRACO Environmental Assessment, October 2023, §2.1.2.3, printed p. 2-3](https://www.nasa.gov/wp-content/uploads/2024/01/draco-final-ea-oct2023.pdf).

Two architectures remain possible: justify a carrier that returns to the LEO yard under a defined operating regime, or keep the nuclear transport berth farther out and provide a separately capable transfer system. The latter adds real transport work. Chemical docking jets and a small utility tug cannot silently supply a major orbit-change budget.

Nuclear handling at the base is also unresolved. Receiving sealed fresh power hardware, berthing a previously operated engine and opening irradiated reactor components are different capabilities. **Nuclear fuel manufacture on Earth is accepted and outside product scope.** This does not by itself settle the other handling cases.

### Reusable means a qualified operating life

NTP fuel and engine hardware experience hot operation, startup/shutdown transients and repeated thermal stress. NASA's 2022 review discusses cooldown, restart capability and a few hours of hot-operation lifetime in its reference concepts. It does not demonstrate a frequently dispatched commercial shuttle with unlimited cycles. [NASA, Utilization of Space Nuclear Systems, July 2022, printed pp. 24–25](https://www.nasa.gov/wp-content/uploads/2023/04/nasa-utilization-of-space-nuclear-systems.pdf).

A credible 2081 liberty is a durable engine with inspection intervals, replaceable equipment, allowed starts and cumulative hot-time limits. Refilling hydrogen resets propellant inventory; it does not reset material fatigue, pump wear or reactor condition. Mission flexibility also needs reserves, spares and service support.

## 6. Electricity and thermal control

### Solar power at the base

Solar arrays and batteries are an accepted LEO solution. The ISS demonstrates the basic pattern: generation during illumination charges storage for eclipse. This does not prescribe the new station's wattage or battery chemistry. [NASA, ISS Lithium-Ion Battery Status, 2019, abstract](https://ntrs.nasa.gov/citations/20200000004).

A simple planning relationship is `E = Pt`. An **illustrative**, unselected 10 kW essential load over 0.6 h needs 6 kWh delivered energy. Installed capacity must additionally account for permitted discharge, efficiency, ageing, temperature and contingency. Solar arrays must power the station and recharge storage during available illumination. Their deployed size belongs in the 32.4 m station envelope.

Power demand includes life support, communications, lights, workshop equipment, pumps, heaters and visiting hardware. A workshop peak load may exceed its average. A later power budget should distinguish continuous loads, scheduled work and emergency operation. NASA's spacecraft power reference treats storage and primary generation as coupled systems. [NASA, Small Spacecraft Technology, §3.4 Energy Storage](https://www.nasa.gov/smallsat-institute/sst-soa/power-subsystems/).

### Heat must leave the vehicle

In vacuum, an external radiator exchanges heat radiatively rather than relying on surrounding air. A simplified deep-space relationship is:

`Q ≈ εσA(T⁴ − Tenv⁴)`.

`Q` is rejected thermal power, `ε` emissivity, `σ` the Stefan–Boltzmann constant, `A` effective emitting area and temperatures are absolute. Real spacecraft also receive sunlight and planetary radiation and have view-factor, conduction and orientation constraints. The equation explains why radiator area and temperature matter; it does not size this fleet's radiators. [NASA-hosted thermal analysis, radiation formulation, Eq. 1](https://ntrs.nasa.gov/api/citations/19920010486/downloads/19920010486.pdf).

An NEP ship needs heat rejection for power generation as well as ordinary ship loads. NASA's MARVL work studies assembling large radiator systems for nuclear electric vehicles. Its particular large concept is not the radiator size required by every ship. An NTP engine, which transfers much operating heat into expelled propellant, should not automatically inherit an NEP radiator farm. [NASA, Modular Assembled Radiators for NEP, 2025](https://www.nasa.gov/general/nuclear-electric-propulsion-technology-could-make-missions-to-mars-faster/).

### Why white is sensible

Suitable white thermal coatings can combine low absorption of sunlight with useful infrared emission. Radiator surfaces can therefore be white; “black means radiator” is not a rule. Visible colour alone does not specify all optical properties. The predominant white aesthetic should permit functional exceptions for solar cells, insulation, optics, exposed mechanisms and hot components. [NASA, Small Spacecraft Thermal Control, surface finishes/coatings discussion](https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/).

The design consequence is visible thermal hardware with unobstructed views and appropriate placement. Decorative wings should have a defined function, and cargo or docking craft should not routinely cover essential radiating surfaces.

### RTGs, reactors and surface power

An RTG converts **Pu-238 decay heat** into electricity; it does not sustain a controlled reactor chain reaction. A reference MMRTG provides roughly **110 W electrical**, **2 kW thermal** and has approximately **45 kg mass**. Electrical and thermal output are not interchangeable ratings. This supports a modest science package, not a high-power mine or the carrier's main propulsion. [NASA RPS performance table, 2016](https://ntrs.nasa.gov/api/citations/20160010064/downloads/20160010064.pdf?attachment=true).

RTGs can charge batteries and provide useful heat; Curiosity is a flight precedent. A battery can cover temporary peak demand without the generator itself supplying that peak continuously. This is not proof that one MMRTG can continuously drive a two-person rover. [NASA, Mars Rover Power](https://science.nasa.gov/resource/mars-rover-power/).

A fast-spectrum sodium-heat-pipe surface reactor is a **candidate**, not an approved final design. Kilopower/KRUSTY gives a relevant architecture and ground-test precedent: reactor, heat transport, power conversion, shielding and radiators form the system. Lunar vacuum does not require zero internal pressure. Fast spectrum concerns neutron energies/moderation, independently of coolant pressure. Avoiding a high-pressure water primary circuit is a reasonable preference; it does not make every circuit pressureless. [NASA Kilopower System Overview, 2018](https://ntrs.nasa.gov/api/citations/20180005553/downloads/20180005553.pdf?attachment=true); [DOE, What Is a Fast Reactor?](https://www.energy.gov/ne/articles/nuclear-101-what-fast-reactor).

Heat pipes themselves contain sealed working fluid that evaporates and condenses, with internal vapour pressure. They transfer heat; they are not open pipes venting coolant into lunar vacuum. [NASA spacecraft-power/heat-pipe overview, 2025, heat-pipe introduction](https://ntrs.nasa.gov/api/citations/20250000584/downloads/Sanzi_Pr_NESC_ThermalTDTWeb_Jan2025_20250000584.pdf).

## 7. Pressure modules, living space and common interfaces

### Why a frame can be rectangular and its cabin rounded

Pressurised cabins carry a pressure difference across their walls. Ideal thin-shell cylinder hoop stress is `σh = pr/t`; ideal spherical membrane stress is `σs = pr/(2t)`, where `p` is differential pressure, `r` radius and `t` wall thickness. These relationships explain why cylindrical/spherical shells are attractive. They do not include hatches, joints, local loads, buckling or certification margins. [NASA-hosted Inflatable Habitats chapter, pressure-vessel equations and Figure 10](https://ntrs.nasa.gov/api/citations/20110000798/downloads/20110000798_Redacted.pdf).

Consequently a rectangular cargo frame may surround a rounded pressure vessel. The frame can provide compatible handling and transport mounts while the vessel handles pressure. A flat-sided cabin is not forbidden by physics, but the required reinforcement and usable volume must be assessed; it cannot inherit thin-cylinder efficiency without analysis.

### Gross envelope is not living volume

The common 4 × 3 × 3 m envelope has **36 m³ box volume**. An ideal capsule with 3 m diameter and 4 m total length has only about **21.2 m³ external geometric volume**. Reducing diameter to 2.7 m within the same total length gives about **17.7 m³**. These calculations include hemispherical ends inside the stated length; they do not add caps outside the box.

Wall systems, insulation, frame, hatch mechanisms, life support and furnishings then reduce usable volume. NASA relates net habitable volume to crew, mission duration, functions and arrangement; a universal cubic-metres-per-person rule would be misleading here. [NASA-STD-3001 Volume 2, §8 Architecture](https://www.nasa.gov/reference/8-0-architecture-vol-2/), [Appendix C definitions](https://www.nasa.gov/reference/appendix-c-vol-2/).

Three modules for four base crew are an accepted concept, not clearance for indefinite occupancy. A layout needs sleep/privacy, eating, hygiene, exercise, work, storage, maintenance access and circulation. Longer rotations may require additional volume, a changed allocation or better support. The carrier's two-person accommodation similarly depends on trip and contingency duration.

Life support means more than bottled oxygen. Atmosphere pressure and composition, carbon-dioxide/trace-contaminant control, ventilation, water, waste and fire response require hardware and consumables. Regenerative equipment also requires power, maintenance and replacement items. NASA's crew-system descriptions identify these interacting functions. [NASA, Orion Crew Systems, ECLSS section](https://www.nasa.gov/reference/crew-systems/).

### Four interfaces, not one magic connector

The accepted shared small-tool mount is useful, but distinguish:

1. **Structural/transport mount:** carries mechanical loads and secures a module.
2. **Robot grapple:** allows a tug or arm to acquire and orient it.
3. **Services:** electrical power, data and any dedicated fluid couplings.
4. **Pressure passage:** sealed crew access with isolation and atmosphere management.

NASA's FRAM work supports common external payload accommodations; the ISS payload guide treats envelope, mass and services explicitly. The International Docking System Standard separately defines physical docking-interface features and loads. These precedents support purposeful compatibility, rather than requiring every connection to do every job. [NASA, Robotic Transfer and Interfaces for External ISS Payloads, 2014, slide 20](https://ntrs.nasa.gov/api/citations/20140008717/downloads/20140008717.pdf?attachment=true); [ISS External Payload Proposer's Guide, §3](https://explorers.larc.nasa.gov/HPSMEX/MO/pdf_files/ISS-External-Payload-Proposers-Guide.pdf); [official IDSS overview](https://www.internationaldockingstandard.com/).

One occupied carrier berth is accepted. It needs a purpose-built pressure module and passage; ordinary freight boxes remain unpressurised. The connection must permit isolation before a module is disconnected. Extra occupants also add atmosphere, consumables, thermal loads and evacuation needs; extra floor space alone does not establish passenger capacity. The detailed vestibule, hatch positions and allowed occupied configurations remain open.

Mechanical loads need a visible route through latches, frame and primary structure. From `F = ma`, even a modest acceleration of a massive load produces force. An offset force also produces torque, `τ = r × F`. This is the reason to align heavy payloads sensibly, provide multiple structural attachment points and avoid relying on a hose or a figure-scale handrail as the fictional load path.

## 8. The utility tug and bounded rescue

The one-person chemical tug is the local working craft. It can position modules, inspect structures and assist nearby crews without manoeuvring the entire carrier. Its carried role is physically useful because it brings independent control to places the carrier should not approach closely.

A tug does not need to support an object's Earth weight in orbit, but it must accelerate and stop its inertia. Grapple location affects rotation; attached payloads alter mass properties and thruster clearances. A module that is easy to nudge slowly may be difficult to stop quickly. The robotic transfer precedents above justify gentle cooperative handling, not unlimited towing capability.

Propellant, seat count, suit support and rescue equipment define the rescue role. A one-seat tug might deliver tools or assist a suited astronaut without serving as a multi-person ambulance. Towing a disabled carrier into a different orbit is a separate propulsion requirement. These ratings should be stated rather than implied by a rescue marking.

Likewise, two seats on the lander or rover do not automatically mean room for two rescued people in addition to their operating crew. Define whether a rescue uses an empty remotely operated craft, reduced crew, a supported external arrangement or extra internal accommodation. These are options to assess, not approved features.

Chemical propellants are not yet selected for every auxiliary. Shared H₂/O₂ logistics is useful where it fits, but small intermittent-use craft may favour storage simplicity over maximum efficiency. Hydrogen storage creates thermal and pressure-management demands even when its engine is idle. [NASA, Zero Boil-Off Tank, Background](https://www.nasa.gov/glenn/glenn-expertise-space-exploration/physical-sciences-program/fluid-science/zero-boil-off-tank-zbot/).

## 9. The lunar lander: one load, a complete round trip

### Geometry and load handling

The two-person chemical lander keeps its propulsion near the Moon and carries one standard container. The accepted underslung hoist arrangement allows it to set a module down or collect one without transporting a separate large unloading crane. NASA offloading research includes integral hoists/lifts and common cargo interfaces as studied options, not a flight-qualified selection for this design. [NASA, Lunar Surface Cargo Offloading Concepts, 2022, §II-A and Table 3](https://ntrs.nasa.gov/api/citations/20220005086/downloads/Cargo%20Offloading%20-%20ICES_template_2022%20-%20Final.pdf).

An upright 3 m-high container requires more than 3 m beneath its load-bearing attachment structure, before lifting and ground allowances. That is more than 42 mm at toy scale. Outboard legs need a footprint that remains stable with the container installed, removed and being hoisted. Flight latches and guides should restrain it; it should not hang freely during powered flight.

Lunar gravity is approximately 1.62 m/s². A 2 t load therefore exerts about 3.2 kN static weight and a 5 t load about 8.1 kN. Those are our calculations, not hoist ratings. The full inertial masses remain 2 t and 5 t; low weight does not eliminate acceleration, tipping or swing-control problems. [NASA-hosted Lunar Design Handbook, reduced-gravity discussion](https://ntrs.nasa.gov/api/citations/19890010438/downloads/19890010438.pdf).

Engine plumes can heat and load surfaces and eject regolith. Engine placement must protect the underslung container, hoist and legs. Outboard engines, a prepared pad and shielding are candidates for mitigation, not proof that one arrangement is safe. [NASA Lunar Surface Data Book, 2025, §6.2.1, printed p. 41](https://ntrs.nasa.gov/api/citations/20250002845/downloads/M2M-30044%20Lunar%20Surface%20Data%20Book%20Baseline_Final.pdf).

### Orbit and payload mass dominate capacity

A NASA 2020 study provides descent/ascent totals of approximately **3.9 km/s for an LLO surface round trip**, versus **5.5 km/s including its NRHO–LLO transfers**. A 2017 international-agency study uses **450 s hydrolox** and **370 s methalox** examples. These inputs support a sensitivity test, not a selected mission. RCS, reserves and other requirements still need a complete budget. [NASA, Lunar/Mars Ascent Vehicle Synergy, 2020, p. 4 / Figure 2](https://ntrs.nasa.gov/api/citations/20205007701/downloads/Lewis_etal_AParametricAssessmentofLunarandMarsAscentVehicleSynergy_ASCEND2020_v2.pdf); [Global Exploration Roadmap Derived Concept, 2017, p. 4 / Table 2](https://ntrs.nasa.gov/api/citations/20170004964/downloads/20170004964.pdf).

Assume an **arbitrary 5 t retained lander mass**, the same container gross mass carried downward and upward, no surface refill and ideal burns. Using the rocket equation over the summed Δv gives:

| Orbit / example fuel | 2 t container: propellant / departure mass | 5 t container: propellant / departure mass |
|---|---:|---:|
| LLO / hydrolox | 9.9 / 16.9 t | 14.2 / 24.2 t |
| LLO / methalox | 13.5 / 20.5 t | 19.3 / 29.3 t |
| NRHO / hydrolox | 17.3 / 24.3 t | 24.8 / 34.8 t |
| NRHO / methalox | 24.9 / 31.9 t | 35.5 / 45.5 t |

The table is independently calculated and excludes extra reserve, boil-off and growth. It does not converge engine/tank/structure mass. **One cargo slot is compatible with a substantial fuelled lander.** Compact container count should not be mistaken for a small propellant requirement.

Delivery with an empty return is easier than replacing the delivered load with an equally heavy pickup. For a simplified equal-half-Δv mission, let `r = exp(Δvtotal/(2g₀Isp))`, retained mass `B`, and delivered mass `P`. With no surface refill:

`mp = B(r² − 1) + P(r − 1)`.

For the LLO/hydrolox 5 t retained-mass and 5 t delivery case, this gives about **9.9 t** ideal propellant, versus **14.2 t** when 5 t is carried both ways. A separate pickup rating, descent rating and centre-of-mass envelope are therefore necessary. Surface refuelling changes this calculation but adds logistics; it is not a free subtraction.

The recommendation is to develop 2 t gross as the normal-load study case and compare 5 t as a heavy case. Neither is an approved rating. Selecting LLO may simplify the lander, while another rendezvous orbit may benefit other parts of the network. No lunar orbital base or depot is required for this comparison. Evaluate the network rather than optimising one table in isolation.

## 10. Lunar outpost and rover

### 10.1 A delivered surface habitat

**Accepted direction:** the lunar surface playset represents a simple two-person exploration outpost for short stays, centred on **one delivered standard pressure module**, and includes the battery rover. Its expansion pressure modules are built on Earth and follow the supply chain **Earth launch → LEO/logistics → carrier to lunar orbit → lander to the outpost**. It is an exploration habitat, not the offstage industrial refinery. No exact stay duration, initial equipment list, expansion-module count, layout or overall playset footprint has been selected.

Every stage of that chain must accommodate the complete module's mass, centre of gravity, attachments and handling envelope. Its pressure shell, frame, equipment, consumables and deployment hardware all count toward the lander's gross payload rating. The 2 t and 5 t study cases do not establish that a fully equipped two-person habitat can meet either value. Interchangeable mounts help transport; they do not remove launch or landing loads. NASA's external-payload guidance illustrates why envelope, mass properties and mechanical/services interfaces must be assessed together. [ISS External Payload Proposer's Guide, §3](https://explorers.larc.nasa.gov/HPSMEX/MO/pdf_files/ISS-External-Payload-Proposers-Guide.pdf).

The small module's usable volume must be checked against two occupants, the intended stay and its operating equipment. The capsule examples in Section 7 remain relevant: a 36 m³ transport box is not 36 m³ habitable space. Shared orbital/surface mounting geometry is plausible, but a surface cabin needs a usable floor, equipment restraint under gravity and an appropriate internal layout. It must not silently become a four-person permanent residence. Mission duration and functional arrangement still govern the assessment. [NASA-STD-3001 Volume 2, §8 Architecture](https://www.nasa.gov/reference/8-0-architecture-vol-2/).

**Engineering recommendations:** give the delivered frame a stable support arrangement and a way to accommodate uneven ground. Adjustable feet or a prepared support platform are candidates, not final features. Evaluate the centre of gravity with occupants, stored equipment and attached modules. Surface support loads differ from orbital handling loads; pressure connections must not be used as improvised levelling jacks. Expansion needs compatible elevations, access clearances and mechanical attachment without imposing unintended bending on pressure passages. These are applications of the load-path and stability principles in Sections 7 and 9.

Ingress/egress also needs an explicit solution. An airlock can consume part of the module's usable volume or require attached equipment; it cannot be treated as having no mass or space. A different depressurisation operating concept would change consumables, isolation and crew procedures and has not been selected. Dust management belongs at the surface interface rather than being assumed solved by a standard hatch. [NASA, EVA Airlocks and Alternate Ingress/Egress Methods, 2018](https://www.nasa.gov/wp-content/uploads/2017/02/2018-_eva_airlocks_and_alternate_ingressegress_methods_document.pdf).

**The outpost's power source is open.** Do not copy the LEO station's solar/eclipsing pattern into a lunar surface mission. Illumination depends on location, terrain, shadow and the planned stay; equipment may also need survival power while unoccupied. Define the load and illumination case before selecting solar/storage, a supplied power connection or another system. NASA's surface-power work explicitly addresses operation independent of sunlight; it establishes an option, not a nuclear-power requirement for this little outpost. [NASA, Fission Surface Power](https://www.nasa.gov/exploration-systems-development-mission-directorate/fission-surface-power/).

An RTG science package remains a separate modest load. Its roughly 110 W electrical reference output does not automatically supply two-person life support, heating/cooling, communications and rover charging. A charging point, communications equipment, external science tools and support fittings are sensible implementation candidates, but their inventory and budgets remain unselected. Thermal control and radiation/shelter provisions also require explicit allocation; a short stay alone is not a complete environmental design. The outpost does not inherit the shielding of a large industrial site merely because that site exists elsewhere in the setting. [NASA RPS performance reference, 2016](https://ntrs.nasa.gov/api/citations/20160010064/downloads/20160010064.pdf?attachment=true); [NASA, Orion Crew Systems, ECLSS section](https://www.nasa.gov/reference/crew-systems/).

Keep the landing/unloading area suitably separated from the occupied module and exposed equipment. The exact distance needs vehicle/plume analysis; no arbitrary safe distance is selected here. A compact playset may compress the displayed separation, but should make clear that the lander does not routinely fire its engines at the habitat's doorstep. The underlying concerns are plume heating, loads and ejected regolith. [NASA Lunar Surface Data Book, 2025, §6.2.1](https://ntrs.nasa.gov/api/citations/20250002845/downloads/M2M-30044%20Lunar%20Surface%20Data%20Book%20Baseline_Final.pdf).

### 10.2 Simple ground transport

**Accepted direction:** the playset includes a simple surface transport mechanism. The exact mechanism is open. A low flatbed trolley drawn by a manual winch along a prepared guided path is a **proposal**, not a final specification, a new powered vehicle or an assumption that the rover tows habitat modules. NASA's cargo-offloading study supports lifts, winches and interface planning as useful approaches; it does not prove that this particular small trolley can carry the proposed module. [NASA, Lunar Surface Cargo Offloading Concepts, 2022, §II-A and Table 3](https://ntrs.nasa.gov/api/citations/20220005086/downloads/Cargo%20Offloading%20-%20ICES_template_2022%20-%20Final.pdf).

The handler can provide the missing link between the lander's set-down point and the outpost's module position. A design study must check transfer height, restraints, wheel/guide loading, soil bearing, pulling reactions and braking. Low lunar weight does not remove payload inertia or the possibility of tipping. A winch needs an engineered anchor or another reaction path; a heavy load cannot be pulled without forces returning somewhere. Prepared ground and guides can make the operation more predictable, but their dimensions and load limits remain unresolved.

Keep the load low, restrain it during movement and define how it is transferred onto stable supports before pressure connections are made. Adjustable supports, trolley guides and the winch attachment are candidate details. The hand-moved toy can represent powered or mechanically assisted machinery in the fiction; no scale hand force or wheel traction is claimed to validate the full-size mechanism. This permits separated landing and habitat areas without adding a large transporter to the headline wave.

### 10.3 Rover packaging, energy and return capability

The two-person battery rover has a direct role precedent. NASA's Apollo rover brief lists approximately 3.0 × 2.1 m plan dimensions and documents folding/stowage. At 1:72 this is roughly 42 × 29 mm, compared with the container's 56 × 42 mm external plan. This supports the concept of a compact two-seat rover inside the envelope; it does not validate a particular new rover's mass or internal clearances. [NASA OCHMO-TB-023, 2023, p. 2](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-023-extraterrestrial-surface-transport-vehicles-rovers.pdf).

Stowed crew travel elsewhere. The packed rover needs restraints, a deployment path, wheels, seats, folded equipment, batteries and tools. The shell's internal dimensions will be smaller than its external box. Loading a rover may require folding a mast or seats; those operations should be included in the play concept and basic layout.

Range is not battery capacity divided by a fictional constant. Terrain, traction, slopes, temperature, speed, payload and auxiliary loads affect consumption. More importantly, the safe operating envelope must account for suit endurance and return/rescue after a failure. NASA's rover brief explicitly distinguishes Apollo battery range from its operational walkback constraint; its historical distance is not a universal 2081 limit. [NASA OCHMO-TB-023, 2023, pp. 2 and 5](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-023-extraterrestrial-surface-transport-vehicles-rovers.pdf).

The accepted baseline is battery operation, not an RTG rover. Long uncrewed deployment, extended darkness or shadowed work might justify radioisotope heating/power after a duty cycle is defined. A radioisotope heater unit supplies heat rather than significant electrical propulsion power; an RTG adds electrical output and more thermal integration. These options do not replace the need for a battery and energy budget. [NASA, Utilization of Space Nuclear Systems, 2022, §2.1.1](https://www.nasa.gov/wp-content/uploads/2023/04/nasa-utilization-of-space-nuclear-systems.pdf).

## 11. Lunar production: a credible economy with substantial machinery

### From resource to commodity

Water ice is established at parts of the lunar poles, but occurrence is not the same as a mapped, productive mine. NASA's 2025 ISRU review identifies remaining uncertainty in water form, concentration and distribution. Its broader commodity list includes oxygen, regolith, metals, silicon and ceramics. Established production by 2081 is an accepted world-building assumption, not a statement of present operations. [NASA, Progress Review of Lunar ISRU Development, May 2025, slides 2 and 10](https://ntrs.nasa.gov/api/citations/20250003730/downloads/Progress%20Review%20NASA%20Lunar%20ISRU_Sanders.pdf?attachment=true).

The complete water chain is extraction, vapour/water capture, purification, electrolysis, drying, liquefaction, storage and delivery. NASA's processing assessment explains that electrolysis technology and contamination requirements interact; a block labelled “water processor” does not eliminate these stages. [NASA, Technology Assessment for Producing Propellant from Lunar Water, 2023, p. 1](https://ntrs.nasa.gov/api/citations/20230005189/downloads/nesf2023-abstract-Propellant%20from%20Water.pdf).

The reaction `2H₂O → 2H₂ + O₂` yields approximately one mass unit hydrogen for eight oxygen. Producing 20 t H₂ requires about **180 t water before losses** and also produces about 160 t oxygen. Hydrogen can supply NTP, and hydrogen/oxygen can supply chemical transport. Ammonia production needs nitrogen; methane production needs carbon. Water alone cannot supply those additional elements.

### Power and export capacity

Use **50 kWh electrical energy per kg H₂** as an illustrative terrestrial electrolysis benchmark. DOE's low-temperature PEM system table lists 55 kWh/kg status and 51/46 kWh/kg targets. These are not lunar-plant specifications. At the illustrative value, 20 t H₂ needs **1 GWh**: about **1.4 MW average over 30 days**, or **6 MW over seven days**, for electrolysis alone. Mining, purification, liquefaction, cooling and export add demand. Heat-assisted processes can divide electrical/thermal input differently; 50 kWh/kg is not a thermodynamic minimum. [DOE PEM Electrolysis Targets, system table, updated May 2026](https://www.energy.gov/cmei/fuels/technical-targets-proton-exchange-membrane-electrolysis).

A small surface reactor reference should therefore not silently power an unlimited propellant industry. Output follows customer throughput and process choice. Larger units, multiple units, solar generation, storage and scheduled production are possible background arrangements; no exact plant is selected.

The one-container lander also cannot automatically supply the whole fleet. Even an ideal 3 m-diameter × 4 m-overall capsule tank encloses only 21.2 m³, or about **1.5 t H₂**, before ullage and hardware. Delivering a 16–20 t refill takes many such loads plus the lander's own propellant. Limited top-ups may fit a specific lander mission, but complete carrier refills need a separately justified delivery capacity. Larger bulk tankers can fly directly to the carrier from offstage surface industry; a permanent lunar orbital depot is not assumed.

Boil-off control, transfer losses and delivery fuel all affect net supply. NASA's lunar-depot study found delivery Δv and propellant consumption central to its comparisons; it evaluated bulk and canister transfer rather than assuming one universal method. Its preference for L1 applied to its missions. Here it informs the transfer and supply analysis without adding the study's depot to the accepted architecture. [NASA lunar-supplied depot study, 2016, abstract](https://ntrs.nasa.gov/citations/20160012100).

### Construction and developing metals

Bulk regolith can support shielding, earthworks and construction without being refined into pure elements. ESA has investigated regolith blocks for roads, pads and protective structures. NASA has demonstrated oxygen/metal extraction from simulant under lunar-like vacuum conditions. These are useful foundations for the accepted construction industry and developing metal production; they do not establish every finished alloy or electronic component as locally available. [ESA, Bricks from Moon Dust, 2018](https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Exploration/Bricks_from_Moon_dust); [NASA oxygen/metal extraction testing, 2025](https://www.nasa.gov/centers-and-facilities/kennedy/nasa-kennedy-breathes-life-into-moon-soil-testing/).

The practical economy is local consumables, construction, repairs and infrastructure. Shipping raw regolith to Earth is not required for the setting to work. Cargo can instead include equipment sent from Earth, locally made stock, replacement parts and lunar propellant. Uranium and Pu-238 systems arrive from Earth; bulk reaction mass and nuclear energy sources remain separate supply chains.

### Mining and extraction candidates

This list preserves the resource opportunities considered for the setting. It ranks useful activities for the fiction, not proven ore reserves or profitable exports. Extracting a mineral, refining an element and qualifying a finished component are different industrial stages. NASA describes lunar crustal materials as mineral combinations of oxygen, silicon, magnesium, iron, calcium and aluminium, with other elements including titanium. [NASA, Moon Composition](https://science.nasa.gov/moon/composition/).

| Candidate | Product and practical role | Boundary for the setting |
|---|---|---|
| **Polar water ice** | Water; hydrogen and oxygen for consumables and propellant | Priority supply chain, but productive deposits and machinery are assumed by 2081 |
| **Bulk regolith/rock** | Shielding, berms, foundations, roads and prepared pads | Move and use locally; it need not become refined metal first |
| **Mineral-bound oxygen** | Breathing oxygen and chemical oxidiser | Must be extracted and processed; it is not chemical fuel alone |
| **Iron-bearing material** | Structural stock, tools, brackets and repair/manufacturing feedstock | Mineral separation, reduction and product-quality control remain necessary |
| **Aluminium-bearing material** | Lightweight stock, conductors and construction/manufacturing feedstock | Abundance does not remove refining energy or process equipment |
| **Silicates/silicon-bearing material** | Glass, ceramics and potentially solar-array feedstocks | Glass production is a smaller claim than semiconductor-grade silicon or finished electronics |
| **Titanium-bearing ilmenite** | Oxygen/iron feedstock and eventually titanium products | Mining ilmenite is not equivalent to obtaining ready-to-use titanium alloy |
| **Other polar volatiles** | Carbon/nitrogen-bearing chemical feedstocks, potentially supporting methane/ammonia | Presence does not establish sufficient industrial concentration or throughput |
| **Sulfur-bearing material** | Specialist binders and chemical/material applications | Sulfur concrete needs thermal/vacuum qualification; it is not a universal exposed building material |

Primary support beyond the composition reference: [NASA lunar material examples, including ilmenite and anorthite](https://www.nasa.gov/wp-content/uploads/2024/01/america-at-the-threshold.pdf); [NASA proposed silicon/aluminium/glass refining for solar arrays, 2006](https://ntrs.nasa.gov/citations/20060004126); [NASA LCROSS observations of useful volatiles](https://www.nasa.gov/general/what-is-lcross-the-lunar-crater-observation-and-sensing-satellite/); [NASA sulfur-concrete vacuum/temperature tests, 2008](https://ntrs.nasa.gov/api/citations/20080022947/downloads/20080022947.pdf).

**Secondary hooks:** rare-earth-bearing KREEP warrants exploration, but USGS makes mining viability conditional on geology, infrastructure and economics. Helium-3 is a resource-development interest; the line does not assume a functioning helium-3 fusion economy. These need not support the baseline transport business. Lunar uranium/thorium extraction is unnecessary because nuclear fuel manufacture and supply are assigned to Earth. [USGS, Rare Earth Elements on the Moon, 2025](https://www.usgs.gov/publications/rare-earth-elements-moon); [NASA lunar resource-seeking technology programme](https://www.nasa.gov/technology/nasa-fosters-development-of-lunar-resource-seeking-technologies/).

## 12. Scale, manual mechanisms and permissible liberties

The scale equation is `toy dimension = fictional dimension / 72`. A 1.8 m person is nominally 25 mm; helmets and sculpt proportions need explicit treatment. The 4 × 3 × 3 m container becomes approximately **55.6 × 41.7 × 41.7 mm**. One consistent scale lets a collector judge whether vehicles actually carry the promised equipment.

The accepted six-joint crew and magnetic feet are toy requirements. They are not yet validated mechanical designs. Joint strength, part retention, standing/seated fit and magnet installation need physical prototypes. The fictional crew may use restraints and handholds in microgravity; a magnet holding a figure to the toy does not create gravity throughout a cabin.

Rotation can provide artificial gravity through `a = ω²r`. Increasing radius reduces the spin needed for a given acceleration, while human tolerance and layout matter. No rotating habitat is required by this first wave. Magnetic boots or floor panels do not make loose tools fall. [NASA-hosted artificial-gravity study, rotation equation discussion](https://ntrs.nasa.gov/api/citations/20205005156/downloads/%20216%20Artificial%20gravity%20and%20radiation%20shielding%20%20rev%201%207%207.pdf?attachment=true).

Hand access requires a deliberate toy solution. A 50-inch common-berthing passage becomes only about 17.6 mm at 1:72. Removable roofs or sides permit figure placement without enlarging every fictional hatch to a finger-sized opening. [NASA, EVA Airlocks and Alternate Ingress/Egress Methods, 2018, printed p. 124](https://www.nasa.gov/wp-content/uploads/2017/02/2018-_eva_airlocks_and_alternate_ingressegress_methods_document.pdf).

Manual hoists, robust hinges and simplified deployment can represent powered machinery without reproducing its motors, control electronics or full operating times. Strengthened connectors and arms may be thicker than exact scale for reliable handling. These are acceptable product liberties if the fictional load paths, clearances and functions remain intelligible.

| Acceptable representation | Engineering assumption that must be labelled | Physics contradiction to avoid |
|---|---|---|
| Removable roofs, enlarged grips and robust latches | Durable repeatedly started NTP by 2081 | No significant propellant volume for an otherwise unchanged mission |
| Hand-operated hoists and radiator hinges | Productive lunar deposits and reliable processing | Refuelling that creates energy or matter without a source |
| Shortened displayed travel time | Safe reactor berthing and cooling arrangement | Instant harmlessness merely because the reactor is off |
| Simplified hoses and interior equipment | Specified reserves and service infrastructure | Docking without matching position/velocity |
| Magnetic figure attachment | Qualified toy magnets/joints/connectors | Magnetic feet producing cabin-wide gravity |
| Common transport frame around different payloads | Verified mass/centre-of-gravity ratings | Any container fitting anywhere regardless of mass or pressure needs |

Manual play also benefits the cooperative tone: moving, installing, repairing and recovering hardware are meaningful activities. Rescue has stakes through propellant, crew support and access constraints, without requiring military functions.

## 13. What must be proved next

Proceed from a credible concept to reviewable layouts in this order:

1. Define normal/heavy container mass cases and centre-of-mass limits, with intended payloads.
2. Select route endpoints and a provisional manoeuvre/time budget for carrier and lander.
3. Compare converged carrier systems: retained mass, propellant, tanks, shielding, power and reserve.
4. Draw occupied volumes, pressure passages, maintenance access and clear deployment paths at 1:72.
5. Check lander hoisting/stability/plumes and rover stowage/unloading with representative loads.
6. Define nuclear berthing/handling boundaries, direct carrier–lander crew/cargo transfer, waiting endurance, crew evacuation, rescue limits and refuelling support.
7. Define the lunar outpost's delivered module mass, two-person stay, ground transport, surface support/expansion interfaces, ingress, power and survival provisions.
8. Prototype figures, magnets, shared mounts, hinges, hoists and arms in the physical toy.

These are engineering work packages, not permission to silently resolve the open choices. Record accepted answers in the [project brief](project-brief.md) and [vehicle descriptions](wave-1-vehicles.md); retain competing options and dependencies in [open design points](open-design-points.md). The [documentation roadmap](documentation-roadmap.md) explains the supporting drawings, interface records and mission sheets a new collaborator will need.

The defensible technical claim is that Crossroads 2081 explores future machines using known physics and explicit development assumptions. The calculations show where design effort belongs; they do not certify payload capacity, crew safety or a finished vehicle.
