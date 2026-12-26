# Integrated cargo reference case

**25 December 2026 · Preliminary analytical layout, not a flight design.** This case connects the [starter manifest](starter-habitat-manifest.md), [launcher sizing](launcher-reference-design.md) and [site and packaging screen](integration-and-site-screen.md). The reference delivers the intact 5 t package to a lunar south-polar site, leaves it on the cargo lander and checks it remotely before a separate crew flight. Numbers below are assumptions and arithmetic, not provider ratings or proof of fit. The packaging exercise exposes design pressure; it does not close detailed integration.

## Reference stack and geometry

Use a provider-integrated departure stage below the payload fairing. Define +Z upward from the stage's lower interface and X/Y horizontally. The 5.6 m payload diameter and 14.5 m stack height are *independent bounding envelopes*, not an assertion that the whole stack fits under a particular fairing. Deployments, tolerances, separation motion and deflections need additional clearance.

| Z from lower stage interface | Working volume | Contents and interface |
|---|---|---|
| 0–7.5 m | 5.4 m diameter | Departure stage, its engine, tanks and structures; lower carrier interface and upper lander interface. Allocation only, not a fitted stage. |
| 7.5–11.2 m | 5.6 m diameter | Folded lunar lander, its tankage, engines, legs and 0.4 m cradle allocation. Lower separation plane is at 7.5 m; cargo support plane is provisionally at 11.2 m. |
| 11.2–14.5 m | 4.35 × 3.35 × 3.3 m bounding box | Horizontal cabin and folded equipment. Its box needs a 5.49 m circular keep-in before clearance. Cabin long axis is X; nominal centre is on the stack axis. |

The cabin's 2.4 m internal diameter and 3.4 m cylindrical length give 15.4 m³ gross cylindrical volume, before equipment or endcaps. Neither airlock nor suited-crew and equipment clearance is established by that gross volume. The 0.4 m cradle is within the 3.7 m lander envelope, not in addition to it. Hardware at the cabin ends, hatches, arrays and radiator must all fit the stated box or be relocated. The habitat is installed and mechanically and electrically connected before launch; no surface unloading is assumed.

### Tank packing check

The ideal 450 s lander calculation below consumes 8.15 t of propellant. For a *volume illustration only*, assume liquid oxygen/liquid hydrogen at 6:1 by mass, liquid densities 1,141 and 71 kg/m³, and 5% volume above the calculated liquid for ullage. This requires approximately 6.43 m³ oxygen and 17.22 m³ hydrogen. Neither mixture ratio nor densities establish a selected engine, temperature, residual allowance or storage capability.

A geometric starting arrangement uses two vertical hydrogen vessels of **2.2 m internal diameter × 3.2 m overall internal height**, centred at X = ±1.45 m, Y = 0, and two vertical oxygen vessels of **1.6 m internal diameter × 2.7 m overall internal height**, centred at X = 0, Y = ±1.65 m. With cylindrical barrels and hemispherical ends, these provide about 18.8 m³ hydrogen and 8.7 m³ oxygen in total. Their ideal internal envelopes fit inside a 5.6 m circular footprint and do not intersect each other. They are *not* flight-ready tanks: wall thickness, insulation, support, penetrations, lines, landing legs and mechanical clearance have not been added. The hydrogen vessels nearly consume the 3.3 m height remaining beneath the cradle. The central corridor, thrust structure, engines, feed lines and lander separation hardware have not been fitted. Thus even the 5% volume allowance does not establish a viable integrated lander; redesign or a larger envelope may be necessary.

Approximately 0.055 m radial allowance beyond the 5.49 m cabin-box diagonal is the entire nominal margin to the 5.6 m circular payload envelope; it is not a dynamic fairing clearance. The relevant provider contour could be smaller or change with height. There is also no settled structural definition for placing a custom stage below the fairing. [Existing carrier screen](integration-and-site-screen.md#pack-the-cabin-and-lander-above-the-departure-stage).

## Mass and transfer budget

Use `g₀ = 9.80665 m/s²`, 450 s effective specific impulse, 3.1 km/s for transfer corrections, lunar orbit insertion and descent, and 3.2 km/s for Earth departure. The 3.1 km/s is an illustrative total, not a trajectory or a breakdown into validated maneuvers. Assume all maneuvers achieve the same effective impulse; no coast losses, boil-off, residual growth or separate operational reserves are included.

| Mass element | Reference case | Basis |
|---|---:|---|
| Habitat and cargo at touchdown | 5.00 t | Includes the 0.75 t unallocated cargo allowance in the [manifest](starter-habitat-manifest.md#reference-cargo-allocation); it is not additional mass. |
| Lander and non-cargo retained at touchdown | 3.00 t | Placeholder includes landing hardware, residuals and lander-side interface; no subsystem validation. |
| Lander propellant expended after injection | 8.15 t | `8 × (exp(3100/(g₀ × 450)) − 1)`. |
| **Wet lander and cargo at TLI** | **16.15 t** | 8.00 t retained plus 8.15 t expended. |
| Departure stage retained at TLI | 3.00 t | Unverified stage, separation and adapter allowance; do not count it again in the lander mass. |
| Departure-stage propellant expended | 20.39 t | `(16.15 + 3) × (exp(3200/(g₀ × 450)) − 1)`. |
| **Stack at departure burn start** | **39.54 t** | Before parking-orbit performance corrections or added reserves. |

The earlier **18 t TLI target / 43.4 t departure stack** is a capacity screen: its 1.85 t difference from the calculated 16.15 t is unallocated injected mass. If that difference is carried as real payload or reserve, it raises departure propellant by about 1.97 t and total departure mass by 3.82 t, to 43.36 t. It is not a demonstrated trajectory, propellant reserve or landed payload margin. Neither the 750 kg cargo allowance nor 1.85 t injection headroom may be spent twice. Departure-stage dry mass growth, lander mass growth and surface cargo growth must each be propagated through the relevant burns. At these assumptions 1 t added to touchdown mass adds about 4.17 t at departure; 1 t added to the retained departure stage adds about 2.07 t. Stage filling, adapter and transfer losses, coast boil-off and reserves need explicit values.

For sensitivity, replacing the single 450 s effective lander impulse with 320 s raises the 8 t retained case to about 21.5 t at injection before added losses. This does not describe the same tank configuration or prove a feasible engine. [Transport sizing](starter-habitat-manifest.md#first-transport-sizing).

## Centre of gravity, structure and loads

A symmetric point-mass screen assigns the 5.00 t cargo centre at (0, 0, 12.85 m), the 3.00 t retained lander at (0, 0, 9.35 m), its 8.15 t propellant at the same lander centre, and the 23.39 t wet departure stage at (0, 0, 3.75 m). It gives an initial centre of gravity near **Z = 6.48 m** for the 39.54 t stack. These centres are placeholders, not actual component positions; the 18 t screening case has a different centre depending on where its extra mass is placed. Real mass properties must include asymmetric cabin fittings, changing tank fill and slosh, residuals and off-axis equipment, and be checked at liftoff, stage separation, landing and deployment.

The intended load path is cabin fittings → cradle → lander primary structure → lander separation interface → departure-stage structure → carrier interface. Each interface needs geometry, stiffness, allowable loads, bolt/preload and separation definitions, electrical and fluid connections where needed, access and leak checks. No independent structural loads or margins are calculated here. Provider coupled-load analysis, launch vibration, acoustics, shock and landing loads must size the structure and show that the habitat remains pressure-tight. Landed leg reactions, centre of gravity, slope, soil bearing and overturning require a separate calculation, including post-deployment and crew access configurations. No allowable acceleration, landing slope or safety factor is assumed to be certified.

## Thermal and surface commissioning

The 450 s cryogenic lander is an optimistic system assumption. Produce a time-dependent thermal and mass model from loading through Earth parking, lunar transfer, orbit insertion and descent: initial fluid state, coast durations, tank heat leaks, insulation, sun/shadow, engine conditioning, venting or active cooling, usable residuals and reserves. The given 8.15 t is burned propellant only and the tank volumes do not include boil-off. A separate departure-stage coast and conditioning budget is also required. Without those budgets neither the retained 3 t lander nor the 18 t target is closed.

After touchdown: (1) establish stable attitude and imagery of the landing site and hardware; (2) deploy and verify power, communications and thermal equipment; (3) check pressure integrity, thermal control, power storage, sensors and remote commands; (4) monitor autonomous survival and demonstrate restart; (5) verify hatch, deck access, landing separation and the suited route before committing the crew. Check the actual cargo-lander interface lifetime and power/data ownership across dormancy. A representative dormant-cycle test is required, but the **six-month unoccupied mission and one-year stress case** still need the site-specific time-series and thermal work in S30-02; they are not demonstrated here. Crew abort, later landing ejecta and any mobility needs remain S30-03 dependencies.

Primary-source context for provider interfaces, loads and cryogenic tests is collected in the [S30-01 source notes](s30-01-sources.md).

## Provider and engineering closure register

| Required input or result | Why it remains open |
|---|---|
| Actual fairing dynamic contour, attachment plane and separation clearances | Current 5.6 m envelope and height are geometric placeholders, and the stage-below-fairing integration has no provider acceptance. |
| Carrier performance for the actual orbit, ascent, recovery option and stack | Published performance figures are not a mission-specific mass rating. |
| Custom stage and lander adapter ratings, offsets and coupled loads | The historical adapter screen cannot certify a new stage interface. |
| Detailed lander design, dry mass, tank/engine layout, residuals and thermal/trajectory budgets | Internal tank envelopes have no insulation, engine fit, structural substantiation or actual 3.1 km/s trajectory. |
| Cargo layout, component mass and centre of gravity, hatch and suited access | The 5 t allocation and 15.4 m³ gross cylinder are not a completed outfitted habitat. |
| Landing loads, landing site, stability, plume/ejecta and subsequent crew access | Provider-specific landing conditions and site characteristics are not established. |
| Cost and availability of integrated cargo services | No matched commercial quote or commitment has been obtained; compare in S30-04. |

**Status:** S30-01 has a traceable first integrated analytical case and explicit interfaces, but remains open. Actual mechanical packing, structural and thermal budgets, credible trajectory allowances and provider confirmation are still needed; the appropriate output may be a bounded study conclusion with unresolved external dependencies, not a claim of qualification.
