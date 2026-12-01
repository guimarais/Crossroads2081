# Heron, fuel containers and first-wave logistics study

**Status: concept study, 30 November 2026.** This is a calculation and layout starting point, not a flight capability or a settled rating. Masses of the actual vehicles, modules, tanks and equipment are unknown. All fuel in the first-wave cases comes from Earth through Kestrel; lunar ice production is a later iteration.

## Design basis

Heron carries two people and one standard container, has an integral hoist, and is reusable. The normal rotation takes incoming crew and cargo down together, refuels on the surface, then takes outgoing crew up; a subsequent uncrewed descent returns Heron to the surface. It also carries two explorers and Scout on a self-contained surface-to-surface excursion. Each flight needs its own propellant and reserves. Kestrel is assumed highly reliable in autonomous operation; it accommodates two passengers and, when needed, two additional operating crew. Its target is four container positions and a separate Wren berth, not a demonstrated payload capacity. Multiple Kestrel trips and multiple Heron sorties per visit are permitted.

Use low lunar orbit (LLO) as a reference, not a selected final orbit; surface refuelling and direct rendezvous are the working architecture. Tanks brought by Kestrel can transfer propellant to Heron in orbit. Heron is the first candidate for delivering fuel to surface storage; a specialised vehicle is a fallback. The propellant study uses hydrogen/oxygen, with methane/oxygen a possible later comparison. Oxygen and hydrogen require separate tanks and dedicated connections. The 4 × 3 × 3 m container envelope is external, including its frame, and the 1:72 toy equivalent is 55.6 × 41.7 × 41.7 mm.

## First-wave load study

The estimates below are deliberately broad placeholders, not actual weighed designs. Gross includes the frame, payload and operating consumables. Their purpose is to identify which items need mass budgets before adopting a common rating.

| Load | Illustrative gross mass range | Driving uncertainty |
|---|---:|---|
| Two-person habitat | 3–6 t | Pressure shell, fittings, life support, shielding and equipment; usable volume and duration |
| Two-person EVA airlock | 2–4 t | Pressure shell, hatches, suits and systems |
| Scout plus carrier | 1.5–3 t | Rover, batteries, ramp, restraint and packaging |
| Supplies | 1–3 t | Consumable quantities, density and container tare |
| Fuel carrier | Variable | Tank tare, hydrogen insulation, fill level and fluid density |

These are unverified engineering allowances, not evidence that the habitats or rover are feasible at the listed mass. In particular a 3 t rating could exclude the habitat. Study **3 t and 5 t gross** to reveal the trade, not to adopt either. A 3 t fuel carrier with a purely illustrative 0.6 t tare carries at most 2.4 t propellant before residuals and transfer losses. A 5 t carrier with that same assumed tare would carry at most 4.4 t; the tare may itself change with the design.

Provisional handling rule for layouts: keep the load's centre of mass near the geometric centre and low in the frame, use symmetric primary structural locks and a load-spreading hoist attachment; secure the load separately for flight. This is not a quantified centre-of-mass envelope or structural rating. Check loaded and empty handling, the surface trolley, flight acceleration, lateral offsets, tipping and swing. Restrict orientation for cryogenic fluids until tank feed and venting are designed. Toy magnets represent fictional positive clamps; magnets alone are not assumed to be the flight or hoist load path.

## Lander arrangement to prototype

An open four-legged gantry straddles the upright container. A two-person cabin sits above or beside its handling path. Place engines outboard and tanks around the central cargo bay; preserve crew access, direct orbital docking, hoist clearance, payload flight locks and engine plume separation. This is a candidate arrangement, not a validated engine layout. One sketch target is a **6 × 6 m footprint**, with a **3.4 m clear vertical handling opening**, before landing-gear stroke and ground irregularities: approximately **83 × 83 mm footprint** and **47 mm opening** at 1:72. Fit tankage and cabin before treating these dimensions as adequate. Hoist travel must reach the surface trolley, including any height of that trolley; 3.4 m is not an established safe clearance. Compare stability loaded, unloaded and mid-hoist. Avoid relying on the cable for flight restraint.

At this scale demonstrate a cabin opening for two nominal 25 mm figures, a hand-accessible hoist and positive locks, removable container, stable legs and clearance for Scout's deployment. A paper/card mock-up can answer these questions; it cannot prove actual toy loads or flight feasibility. Containerised delivery of the disassembled lander remains unproven: cabin, legs, tanks, engines, structure and tools need packing drawings, assembly access, a container count and trip count. Compare a background heavy-lift delivery, including lunar transfer and orbital insertion, as fallback.

## Reference flight calculation

This intentionally simplified single-leg sensitivity calculation is reproducible and is **not a closed flight design**. Assumptions: 5.0 t dry lander, plus 0.3 t for crew and operational items, for **5.3 t retained**; 450 s effective specific impulse; 2.2 km/s per leg as a planning Δv that includes an illustrative allowance over ideal flight, but is not a complete reserve, hover, rendezvous or contingency budget; no staging; constant retained mass; and `g₀ = 9.80665 m/s²`. The rocket equation gives a leg mass ratio of `exp(2200 / (9.80665 × 450)) = 1.6463`; propellant is **0.6463 × (5.3 t + carried payload + other retained mass)**. We have not proved the 5 t dry mass includes plausible tanks, engines, structure, crew cabin and hoist. Reserve propellant, boil-off, residuals and transfer losses must be added separately; the Δv allowance is not a substitute for them.

| Container gross carried for whole leg | Propellant per leg | Initial mass for that leg |
|---|---:|---:|
| 0 t | 3.43 t | 8.73 t |
| 2 t | 4.72 t | 12.02 t |
| 3 t | 5.36 t | 13.66 t |
| 5 t | 6.66 t | 16.96 t |

The 0.3 t is retained on uncrewed legs too, conservatively as a common allowance. For the simplified rotation with 3 t delivered, no pickup, surface refuelling, and a later empty uncrewed descent: orbital descent 5.36 t; surface ascent 3.43 t; subsequent orbital descent 3.43 t. Total **12.23 t** burned across the three legs, with **3.43 t** supplied on the surface and **8.79 t** supplied in lunar orbit. This does not include Kestrel's own propulsion, storage losses, reserve or transfer losses, or a cargo-bearing return. A 2 t pickup increases ascent to 4.72 t; the empty later descent is still 3.43 t if cargo is transferred in orbit.

Fuel mass at 6:1 oxygen-to-hydrogen by mass is split 6/7 oxygen and 1/7 hydrogen. Using illustrative densities of 1.141 t/m³ liquid oxygen and 0.071 t/m³ liquid hydrogen, the 3.43 t empty ascent needs about **2.58 m³ oxygen and 6.90 m³ hydrogen**, approximately **9.48 m³ liquid** before tank ullage and insulation. The 5.36 t 3 t-load leg needs approximately 4.03 m³ oxygen and 10.79 m³ hydrogen, or 14.82 m³ total liquid. Heron must fit the largest required onboard fuel load in its own tanks, not just fit cargo underneath. The field excursion has two lunar surface legs and depends on range, trajectory and site; no numerical capability is claimed.

## Fuel delivery: the critical feedback loop

A fuel-delivery flight can start in lunar orbit, descend with a full container, unload it, refuel on the surface, ascend empty, and refuel from Kestrel again. In the 3 t-gross example above, a container carries only 2.4 t before losses while the empty ascent consumes 3.43 t. **Each such complete cycle reduces surface stock by at least 1.03 t.** Repeating this particular cycle cannot build stock. A first descent from an already-fuelled orbiter can deposit fuel once, but it does not make the repeating cycle self-sustaining. With 5 t gross and the same illustrative tare, 4.4 t delivered less 3.43 t ascent leaves only **0.97 t net**, before losses and reserves; whether this case is viable depends on the unproven rating and tank tare.

A different cycle carries its ascent fuel down from orbit rather than withdrawing it from surface stock. For the 3 t gross container, the 5.3 t retained mass and the 3.43 t ascent propellant are all carried throughout descent. Descent propellant becomes `0.6463 × (5.3 + 3 + 3.43) = 7.58 t`; initial orbital mass is approximately **19.31 t**, including 11.01 t onboard propellant. At the assumed mixture and densities that propellant occupies roughly **30.4 m³** as liquids before ullage, insulation or structure. It deposits up to 2.4 t before losses and ascends using the carried 3.43 t. This builds surface stock, but greatly increases onboard tankage, orbital fuel delivery, descent thrust and landing mass. It is not yet demonstrated that Heron can fly this case. Future ascent reserves and tank residuals increase the requirement.

These cycles must not be mixed: either count ascent fuel as surface withdrawal, or carry it down and include its mass in the descent burn. Earth-to-orbit launches, Kestrel's round-trip propulsion and its fuel-tank hardware, orbital boil-off and loading losses are additional to these numbers. No total Earth launch mass or Kestrel trip count can be justified without Kestrel's retained mass, propulsion, cargo rating, fluid packaging and transfer schedule.

## Standard cryogenic fuel container

Compare (A) separate hydrogen and oxygen carriers and (B) a combined two-tank carrier, both within the standard envelope and using common structural locks. At 6:1, hydrogen takes about 73% of ideal liquid volume despite only 14% of mass. For 2.4 t of mixed propellant, ideal volumes are about **4.83 m³ hydrogen + 1.80 m³ oxygen = 6.63 m³**, excluding tank walls, clearances, insulation, ullage, plumbing and frame. A combined container has convenient matched delivery but two fluid systems; separate tanks permit independent replenishment but may occupy more cargo positions and require balancing deliveries. Pure oxygen's high density means a physically full tank can exceed a lander's gross rating. Specify fill by mass, not visual fullness; tare is not yet designed. Transfers require separate oxygen and hydrogen connections, venting and thermal control; include fluid left behind and transfer losses in later calculations.

The container must work in the appropriate orientation and grapple path both during Kestrel-to-Heron transfer in orbit and surface offload. A single physical toy may represent variants; no working cryogenic toy system is implied. Heron-accessible containers should satisfy its eventual gross and centre-of-mass limits. Whether any higher-filled orbital-only variant is needed remains open.

## Kestrel mission manifests and assembly

These are load categories, not validated manifests. Crew ride in Kestrel's accommodation; whether four container berths fit its envelope and mass budget is open.

| Mission | Candidate cargo positions | Must be resolved |
|---|---|---|
| Initial build | Heron components across multiple containers; fuel; habitat, airlock and Scout carrier across additional trips | Packing count, mass, assembly tools, fuel, surface stock, unloading sequence and number of trips |
| Routine rotation | Supplies and hydrogen/oxygen fuel containers; up to four positions total; two incoming passengers | Propellant for all Heron legs, Kestrel waiting and return capacity, surface inventory and outgoing payload |
| Expansion visit | Expansion pressure module plus fuel and supplies within available positions; two incoming passengers | Whether mass, berths, crew and propellant fit one visit or require extra trips |

Heron components and containers waiting between visits can be connected by structural clamps, the fictional counterpart of toy magnets. A group also needs a verified orbit, attitude control, tracking, power, communications and a safe means of rendezvous; clamps alone do not provide these. Kestrel or Wren can attend during active assembly, subject to their own capabilities. Compare delivery by an Earth-launched heavy-lift system with an explicit transfer and lunar-orbit insertion stage; it is not assumed to be a complete surface-to-orbit solution. No count of lander containers or assembly trips is established.

## Next decisions and verification

1. Produce actual mass budgets for habitat, airlock, Scout and container tare; establish a common delivery target and separate pickup target only after comparing them.
2. Draw and mass Heron's cabin, legs, hoist, engines and tanks; converge dry mass against required propellant, thrust and loaded landing mass. Test the ascent-fuel-carried-down case explicitly.
3. Draw combined and separate tank carriers with insulation, plumbing, fill, tare, restraints and transfer hardware. Calculate losses, reserves and surface stock for consecutive missions.
4. Model Kestrel's propulsion, cargo mass, tank packaging, 2–5-day transit, four berths, crew support and return. Calculate Earth-supplied propellant and actual manifests and trips.
5. Prototype the toy; test load access, locks, hoist travel and stability. Analyse lunar landing plume and surface handling in later design iterations.
