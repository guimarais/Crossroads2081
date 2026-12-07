# Kestrel–Heron cargo logistics: first comparison

**Working analysis, 5 December 2026.** This compares manifest structure, not demonstrated vehicle capabilities. The current [mission architecture](../docs/mission-architecture.md) sets Kestrel's self-contained round trip and its responsibility for all Wave 1 Heron supplies. The two-person Kestrel cargo crew remains aboard during uncrewed Heron cargo flights. Four surface cargo containers, not four total Kestrel berths, are the common cumulative delivery outcome. Initial construction and crew rotation are separate cases. New decisions take precedence over older conflicting mission descriptions.

## Findings and boundaries

- Under the **specific bookkeeping model below**, a Kestrel visit carrying one loaded cargo module and one full Heron tank enables one descent-and-ascent cargo cycle. Two positions need four visits to deliver four loads; four positions arranged as two cargo and two tanks need two visits; eight positions carrying four of each could do it in one. These are **conditional, optimistic counts**, not verified trips, vehicle ratings or proof that these configurations fit.
- Heron's 3 t case requires a roughly **19.08 t wet operational tank** in the [earlier trade model](../docs/designs/heron-container-trade-study.md). Its nominal 6 × 4 × 3 m envelope passes only that model's aggregate 70% volume screen; it is not dimensioned tank packing or an approved module. Four-position cargo-plus-fuel payload is 44.15 t in that model, excluding extra operational equipment and the empty-return logistics.
- The 5 t load increases fuel demand. Reusing the same hypothetical 6 × 4 × 3 m tank and tare gives approximately **20.56 t wet tank**, requiring **50.63 m³** liquid against a **50.40 m³** assumed capacity: it fails this particular screen. It is a counterfactual sensitivity, not a viable 5 t rating. A resized tank, different design, or revised inputs must be analysed from scratch.
- A single-use lander might reduce Heron sortie and orbital-wait demands, but its mass, berth footprint, fuel, reliability and release/landing capability are unknown. There is no basis to claim it beats Heron or reduces Kestrel visits. The option with one expendable unit and three Heron sorties is compared below under deliberately optimistic packing assumptions.

## Common study assumptions

1. Heron is already assembled, commissioned and **available in the rendezvous orbit at the start of the first cargo visit**. This assumption does not supply the energy to get it there; the initial commissioning mission must establish it. After its final sortie in each visit, Heron is assumed to remain in a managed lunar orbit until the next visit. No permanent lunar orbital base, free orbital storage or free stationkeeping is assumed: power, thermal control, orbit maintenance, tracking, conjunction avoidance, communications, survival time, and retrieval are unbudgeted feasibility conditions. If instead Heron waits on the surface, its first ascent and associated fuel and hardware must be added explicitly. Either waiting method may change visit counts and mass.
2. Each cargo module is 3 t or 5 t **gross**, including container, delivered one at a time. A full operational tank travels from Earth on Kestrel for each Heron sortie, remains attached on loaded descent and empty ascent, and is exchanged in orbit. One cargo and one fresh tank each occupy one available Kestrel position in this arithmetic. Equivalent berth, mass rating, transfer clearance and tank exchange are unproven. Kestrel brings its own outbound, return, manoeuvring and reserves independently of these positions and is not refuelled in lunar orbit.
3. All necessary flight operations happen during the visit; Kestrel can wait, sustain its two crew and handle the tanks. Crew support, waste, stationkeeping, transfer time, cryogenic boil-off, servicing, rescue, orbit windows, contingencies and possible additional sorties remain unbudgeted. This is a favourable accounting model, not a closed logistics plan. Initial outbound stage and cargo are delivered by Kestrel; separate Wave 1 fuel supply fleet is excluded.
4. A single-use stage, when used, is paired with and counted in **one combined cargo position** only for the optimistic count. Its real dimensions, wet mass and fit have not been established. It lands exactly one uncrewed cargo module separately from Haven. Heron handles the other cargo modules. Spent expendable stage remains on the surface and its safe location, unloading and disposition are open.
5. Empty tanks are returned aboard the same Kestrel flight in the return sensitivity, in positions freed by delivered cargo and transferred tanks, subject to adequate geometry and handling. Otherwise they must be managed safely; simply leaving unpowered hardware in orbit is not a plan. The tank's dry mass and residual reserve increase Kestrel's return mass and propellant, but are **not included** in the original outbound-only payload totals below.

## Slot accounting: four Heron deliveries

Here a position is a bookkeeping allowance, not a proven equal-sized universal berth. There is no cross-visit storage of extra cargo or fuel; neither is shared with another sortie. The four-position row is the user's requested two-cargo/two-fuel arrangement. The six- and eight-position rows are examples of larger configurations, not the only configurations worth investigating.

| Kestrel positions | Ideal outbound manifest per fully used visit | Cargo delivered per visit | Visits for four cargo modules | Four-module totals across visits |
|---:|---|---:|---:|---|
| 2 | 1 cargo + 1 fresh tank | 1 | 4 | 4 cargo, 4 wet tanks |
| 4 | 2 cargo + 2 fresh tanks | 2 | 2 | 4 cargo, 4 wet tanks |
| 6 | Up to 3 cargo + 3 fresh tanks | Up to 3 | 2 | 4 cargo, 4 wet tanks; second visit partially loaded |
| 8 | 4 cargo + 4 fresh tanks | 4 | 1 | 4 cargo, 4 wet tanks |

Different position capacities, compact reusable tanks, refilling a tank from a larger supply, additional berths, a different Heron cycle or sustained fuel storage could change the results. They need complete mass, volume, operational and mission accounting; position counts alone do not prove a system works. In particular, return or safe management of each tank can impose extra constraints. Waiting and turnaround grow with the number of sorties in a visit; the eight-position case is not automatically operationally preferable.

## One single-use delivery and three Heron deliveries

Using the common assumptions, the disposable unit's **cargo plus landing mechanism** is one hypothetical combined position `E`; `C` is one Heron cargo and `F` one fresh Heron tank. A single use means exactly one disposable delivery across the four-container campaign, not one on every visit.

| Positions | Example visit manifests | Visits | Heron cycles | Expendable flights |
|---:|---|---:|---:|---:|
| 2 | C+F; C+F; C+F; E | 4 | 3 | 1 |
| 4 | C+C+F+F; C+F+E | 2 | 3 | 1 |
| 6 | C+C+F+F+E; C+F | 2 | 3 | 1 |
| 8 | C+C+C+F+F+F+E | 1 | 3 | 1 |

At seven suitable positions the last mixed manifest would also fit mathematically. Each example assumes all unused positions may remain empty and does not prove that `E` can fit any one position. If the expendable mechanism requires a separate berth, the manifests may need additional capacity or trips. Another approach could carry stages separately and assemble them in orbit; that requires an actual assembly and handling budget. With a fixed capacity, additional constraints may increase visits. Compare sortie time, handling, surface operations, risk and whole-campaign resupply, not just berth count.

## Conditional tank mass and propellant arithmetic

The prior 3 t cargo calculation uses one specific low-lunar-orbit simplification: 2.2 km/s per leg, 450 s engine specific impulse, retained non-tank mass 5.2 t, tank tare 2.24 t for a notional 6 × 4 × 3 m module, and unused reserve equal to 5% of the ideal burn, carried as mass. The 5.2 t is a provisional common allowance and does not establish that cabin, crew support, uncrewed controls or dry structure fit. It should not be mixed with a separate 1.6 t tank allowance. See [trade study assumptions and equations](../docs/designs/heron-container-trade-study.md).

Let `H = exp(2200 / (9.80665 × 450))`, `R = 5.2 + 2.24`, `c` be gross landed cargo in tonnes. Ideal burn including the mass of reserve is `B = ((H² − 1)R + (H − 1)c) / (1 − 0.05(H² − 1))`. Loaded propellant is `1.05 B`; wet module mass is loaded propellant plus 2.24 t tare. Using 6:1 oxygen-to-hydrogen by mass and densities 1.141 and 0.071 t/m³, respectively:

| Gross cargo | Loaded propellant per sortie | Wet tank per sortie | Liquid volume | Result versus 50.4 m³ assumed capacity |
|---:|---:|---:|---:|---|
| 3 t | 16.84 t | 19.08 t | 46.52 m³ | Passes aggregate screen only |
| 5 t | 18.32 t | 20.56 t | 50.63 m³ | Fails aggregate screen; counterfactual |

Four Heron sorties at 3 t therefore require **67.34 t loaded Heron propellant** and **76.31 t wet tank mass transported outward**, plus **12 t gross surface cargo**, in this toy model. The latter is 88.31 t cumulative lunar-bound cargo-and-tank payload over all visits, not Kestrel's wet mass, net useful cargo, Earth launch mass or a per-visit payload rating. It excludes Kestrel's own propellant and structure, all arrival/return reserves, transfer loss and extra hardware. For the 5 t numerical sensitivity, four tanks would contain 73.28 t loaded propellant and weigh 82.24 t wet, plus 20 t cargo; because the assumed tank fails its volume screen these values are not an executable design. Rounding causes small differences.

The 3 t idealized tank carries about 0.80 t unspent reserve after the two modelled burns, so a tank returned with that reserve would have at least approximately **3.04 t** remaining mass including its 2.24 t tare, before other residuals or added servicing hardware. Four such returns are approximately **12.17 t**, distributed across visits. Account for the greater return Δv/propellant and thermal lifetime. The reserve may be consumed in reality, and the earlier Kestrel mass model assumes an empty return; it does not cover this scenario.

## Initial commissioning, cadence and comparison limits

The initial campaign must transport at most four frames containing Heron's dry components and assembly hardware; separately account for operational tanks, fuel, Wren if required, tools, commissioning, rendezvous and life support. The four-frame constraint is a hard packing limit, not a claim that the components fit. An initial Kestrel-only delivery is the Wave 1 working requirement; any historical heavy-lift fallback is not presumed to supply Heron under the later direction. Establish how an assembled Heron reaches its first waiting orbit, whether several Kestrel visits are needed, and how components wait between visits without a base.

Assess Kestrel's round-trip time, replenishment and servicing at Crossroads, departure windows, Heron cycle duration, orbital wait and crew contingencies before claiming a given ship count can support Haven's **28-day rotation target**. Cargo cadence is a separate choice. Compare two-person autonomous and four-person operating-crew rotation cases; empty ascent, incoming/outgoing passengers, overlap, a subsequent return flight and mission support must be accounted for. A 3 t or 5 t cargo cycle with crew remaining aboard Kestrel cannot be silently reused as a full rotation plan.

No numerical fast-transfer, lunar-orbit or landing Δv preference follows from the slot table. A disposable stage's full wet mass, precision guidance and survival are unknown; so are actual habitat contents, dry mass, tank size, usable Kestrel berths, Kestrel shielding mass, payload rating and toy dimensions. Before choosing a design, integrate the orbital and propulsion studies, complete a crew and consumables ledger, calculate stored-fluid lifetimes and waiting windows, establish the cargo and tank interfaces, compare spent-tank management, and assemble visit manifests with explicit operational contingencies.
