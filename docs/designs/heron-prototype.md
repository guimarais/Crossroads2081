# Heron H1 — first prototype concept

**30 November 2026 · Concept only.** H1 is a proposed toy and fictional vehicle layout, not a finished engineering design. Its four-frame shipment, dry mass, tankage, stability, plume clearance and flight capability are not validated. The [drawing sheet](../../assets/prototypes/heron/heron-concept.svg) shows the concept and unverified packing allocation; a separate [perspective concept](../../assets/prototypes/heron/heron-perspective.svg) shows its intended appearance. The [logistics study](heron-logistics-study.md) contains the mission background.

## Design and play

A square raised gantry surrounds a central 4 × 3 × 3 m container. Four splayed, folding legs terminate in wide feet. Four outboard propulsion pods point down away from the cargo bay; their assumed layout still requires engine-out, exhaust, ground erosion, heat and structural analysis. A two-person pressurised cabin sits above the bay, accessible by a side-opening toy roof. Place divided hydrogen and oxygen tank assemblies symmetrically around the upper frame, leaving paths for the cabin, winch, landing struts and container; their illustrated shape is not a fitted tank model.

**Reference dimensions:** an 8.4 m square footprint (117 mm at 1:72), roughly 7.6 m tall (106 mm), with a 3.5 m clear opening (49 mm). The container is 55.6 × 41.7 × 41.7 mm at toy scale. These are targets for the first arrangement, not a proven fitted design. Cabin access must accommodate two nominal 25 mm figures; panel thickness, seats and suited figure envelope are not resolved. A 3.5 m opening leaves only 0.5 m above a 3 m container before hook, guides, trolley and terrain allowances, so hoisting clearance must be checked and the vehicle raised if required.

The manual play sequence is: secure the container in four guides; close manually releasable positive flight locks, with magnets representing the fictional clamps; stand Heron over the surface trolley; unlock and use a side-mounted hand winch to lower the container; detach the hook; and lift clear. Reverse for pickup. The toy locks and hoist must bear the real model's weight independently of attractive renderings; no mechanism or actual toy load has been tested. The hoist must hold position without winding backward, and operation must not require dismantling the vehicle. Check fingertip reach and stability with the container hanging at the most adverse position. Surface trolley height and winch travel remain open. No completed physical prototype is claimed.

## Four transport frames: candidate allocation

All dry lander parts and assembly hardware are constrained to **at most four** 4 × 3 × 3 m standard-envelope containers or hollow transport frames. Flight propellant travels separately. The following is an allocation for a packing exercise, **not demonstrated fit**; the dry vehicle also needs orbital handling equipment and a safe assembly sequence.

| Frame | Proposed contents | Principal packing uncertainty |
|---|---|---|
| 1 | Hydrogen tank section A and supporting fittings | Insulated tank geometry, fittings and achievable usable volume |
| 2 | Hydrogen tank section B and supporting fittings | Insulated tank geometry, fittings and achievable usable volume |
| 3 | Oxygen tank sections, engines and fittings | Physical separation, packing shape, insulation and fluid connections |
| 4 | Cabin, segmented frame, legs, hoist, controls and assembly hardware | Two-figure interior, cumulative volume, part lengths, mass and assembly access |

Tank locations in the drawing are schematic. No count or dimensions of pressure vessels has been shown to provide the required volume within frames 2–4 while leaving room for the other components. Divided tanks require flight-quality joins, thermal insulation, oxygen compatibility and leak checks; their added dry mass is not free. Some components could move between frames, but a fifth frame is not allowed. Packing must be demonstrated by dimensioned three-dimensional envelopes, not just by comparing total volumes.

Candidate assembly: Kestrel delivers the clamped frames to lunar orbit, Wren and/or Kestrel holds and moves parts, crews or suitable remote tools secure the crosshead and segmented frame, legs and engines, then install the tank sections, lines, cabin connections and hoist. Inspect and pressure-test before fuelling and commissioning. Wren, robotic tooling, power, tracking and stable attitude are required capabilities to check, not established resources. Grouped containers use positive structural clamps; between visits their attitude control, tracking and retrieval must be designed. Compare a background heavy-lift launch plus transfer and lunar-orbit insertion if delivering the frames through Kestrel is impractical, but retain the four-frame vehicle requirement.

## Working dry-mass allowance

This intentionally rough allocation makes a more demanding case than the earlier arbitrary 5 t dry lander. It is not a part-by-part estimate and must not be interpreted as measured hardware. Masses include no flight propellant or cargo.

| Assembly | Provisional allowance |
|---|---:|
| Cabin, pressure systems and docking | 1.4 t |
| Segmented frame and landing gear | 1.4 t |
| Hydrogen and oxygen tanks, insulation and fittings | 1.6 t |
| Engines, feed hardware and attitude thrusters | 0.9 t |
| Hoist, cargo restraints and guides | 0.7 t |
| Avionics, power, thermal and assembly hardware | 0.5 t |
| **Dry total** | **6.5 t** |

Add a common 0.3 t operational allowance for the simplified cases below: 6.8 t retained. This allowance is not validated for two people, suits, life support, residual propellant or contingency equipment. Segmented tanks and their joins could exceed 1.6 t. Recalculate both structure and flight mass when dimensions and equipment are known.

## Flight and fuel-container check

Use the earlier low-lunar-orbit study's idealised 2.2 km/s per leg and 450 s engine; `k = exp(2200 / (9.80665 × 450)) − 1 = 0.6463`. This is a sensitivity assumption, not a demonstrated mission or a complete contingency allowance. For the fuel-building case, take off from orbit with a full cargo container **and** the 4.39 t needed to ascend empty already on board. Assume the ascent fuel is fully retained through descent, offload the full container, then ascend without drawing on surface stock. No fluid losses, boil-off, residuals, hover, rendezvous or additional reserves are modelled; these increase demand. The 0.3 t operational allowance is retained on empty/uncrewed legs too.

| Quantity | 3 t gross cargo | 5 t gross cargo |
|---|---:|---:|
| Empty ascent propellant carried down | 4.39 t | 4.39 t |
| Descent propellant | 9.17 t | 10.47 t |
| Total on-board propellant at orbital departure | 13.57 t | 14.86 t |
| Total orbital departure mass | 23.37 t | 26.66 t |
| Ideal propellant liquid volume, 6:1 O₂:H₂ by mass | 37.5 m³ | 41.1 m³ |
| Of which liquid hydrogen | 27.3 m³ | 29.9 m³ |

Liquid densities are illustrative 0.071 t/m³ H₂ and 1.141 t/m³ O₂. These are *liquid volumes*, not outer tank volumes; add ullage, insulation, walls, pipework, clearances and reserve. The 3 t prototype is the main case; 5 t is an unproven sensitivity check, not a rating. The engines must support the fully loaded vehicle at the relevant lunar gravity and flight accelerations. Landing mass in the 3 t example before unloading is about 14.19 t, and its static lunar weight about 23 kN; this is not a thrust rating and excludes dynamic, control and engine-out margins.

A 3 t gross fuel container with an unvalidated 0.6 t tare carries at most 2.4 t of propellant before losses. If ascent instead uses surface stock, this 6.5 t dry-mass example consumes 4.39 t and delivers only 2.4 t: surface stock falls by 1.99 t per repeat cycle. Carrying ascent fuel down avoids that withdrawal but makes the larger tankage and 23.37 t departure case necessary. Kestrel must also deliver that flight propellant to lunar orbit, its own fuel, and the fuel container, all from Earth during the first wave. Four cargo positions alone do not prove this mission fits. No Kestrel cargo mass, tank volumes, transfer losses, launch count, surface stock, or trip count is yet established.

## Verification before a rating

1. Fit dimensioned tank envelopes, cabin, engines, frame and packing within four transport frames; determine net capacities, assembly joints and actual structural mass. Iterate flight fuel and tank mass until consistent.
2. Budget the actual habitat, airlock and Scout carrier against 3 t gross. If one exceeds it, assess splitting or a different delivery architecture; do not assume 3 t is sufficient.
3. Draw tank and engine positions in 3D and check thrust, centre of mass, tipping, hoist stability, exhaust plume and surface clearances through all loaded and unloaded states.
4. Model Kestrel's cargo, propellant and return missions, orbital transfers, surface storage, loss allowances and reserves for several trips, including initial assembly and routine 28-day rotations.
5. Build a scale mock-up with representative container and figures; measure hoist travel, fit, access and actual toy stability. The concept drawing is not a manufacturing or physical test.
