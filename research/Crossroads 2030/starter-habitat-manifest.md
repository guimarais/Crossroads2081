# Starter habitat cargo manifest

The reference mission is two people staying seven days at a south-polar site. The habitat arrives with its essential equipment and passes remote checkout before the crew leaves Earth. It is designed to survive six months unoccupied, with a year as a stress test. Keep it on its lander if crew access, stability and protection from subsequent landings are verified. Test ground-level placement if the deck cannot meet those conditions.

## What goes on the first flight

| Package | What to include |
|---|---|
| Habitable module | Pressure vessel, crew access, seals, interior fixtures, environmental control, life-support hardware, fire protection, stowed supplies and emergency provisions. |
| Site support | Power generation and storage, thermal control, communications, dust control, external monitoring and remote restart. Account for the longest site-specific shadow interval. |
| Delivery and access | Payload adapters, landing-load supports, deck access or offloader, and any hardware needed to commission the habitat. Count the lander and remaining propellant separately from useful cargo. |

Test a compact cabin layout against actual equipment and crew clearances. NASA ground rover trials used approximately 9–10 m³ of cabin interior for seven-day trials, and FLARE studied a 16 m³ expandable module at about 2 t that would be deployed by its first crew. A NASA self-sufficient habitat reference targeted 12 t for two people for 30 days and stayed on the lander. The designs impose different deployment, storage, maintenance, power and access requirements. Use them to bracket design choices and create an explicit mass allocation. [NASA seven-day rover trial](https://ntrs.nasa.gov/citations/20210021307), [FLARE design](https://pmc.ncbi.nlm.nih.gov/articles/PMC7385728/), [NASA surface habitat overview](https://ntrs.nasa.gov/api/citations/20230010776/downloads/habitationoverviewforNASEMv3.pdf#page=5).

At FLARE's 6.25 kg per crew-day planning rate for water, air and food, the 14 crew-days require about 88 kg of those consumables. Carry separate allowances for containers, EVA and airlock losses, reserves, contingency time, hygiene, spares and dormant-period needs. The cabin, access, power and unoccupied survival systems set much of the first delivery mass. [FLARE logistics estimate](https://ntrs.nasa.gov/api/citations/20200002475/downloads/20200002475.pdf#page=38).

## Reference cargo allocation

Start with a rigid cabin. A 2.4 m internal diameter and 3.4 m cylindrical length give about 15.4 m³ of gross cylindrical interior before subtracting equipment and stowage. Test the layout with two suited crew, the airlock and access route, a protected refuge, maintenance clearances and first-visit stowage. External shell, access structure, radiator and deployed-array dimensions require a separate packed layout.

| Item | Mass allocation |
|---|---:|
| Cabin structure, load paths and environmental protection | 1,150 kg |
| Airlock, hatches, seals, deck access and egress equipment | 650 kg |
| Pressure and life-support hardware | 550 kg |
| Thermal management and insulation | 350 kg |
| Solar generation, storage and electrical distribution | 650 kg |
| Interior, stowage, first-visit supplies and spares | 400 kg |
| Communications, health monitoring and remote checkout | 250 kg |
| Cargo-side interfaces, harnesses and ancillary hardware | 250 kg |
| Unallocated mass allowance | 750 kg |
| **Total cargo allocation** | **5,000 kg** |

These are study allocations. Validate each against a layout and component list. The total TLI stack also includes the lander, its propellant and the launcher-side interfaces. Partial reuse of lander hardware for surface support requires a demonstrated lifetime and an explicit power, data and structural interface.

### Dormant power and remote checkout

The six-month interval determines how long hardware must survive and how often the battery must cycle. Battery capacity depends on the worst continuous shadow and the recharge window between shadows. NASA's data book shows a roughly 150-hour winter example around Connecting Ridge and de Gerlache. Use it as the first shadow sensitivity and model candidate landing sites at the actual array height. [NASA Lunar Surface Data Book](https://ntrs.nasa.gov/api/citations/20250002845/downloads/M2M-30044%20Lunar%20Surface%20Data%20Book%20Baseline_Final.pdf#page=91).

| Average shadow load | Energy delivered over 150 hours | Battery nameplate | Illustrative pack-only mass |
|---|---:|---:|---:|
| 100 W | 15 kWh | 26 kWh | 174–260 kg |
| 250 W | 37.5 kWh | 65 kWh | 434–651 kg |

Sizing assumes 80% usable depth of discharge, 90% discharge-path efficiency, 80% end-of-life capacity and an illustrative 100–150 Wh/kg at the pack level. Add battery enclosure, heating, cabling and solar generation in the subsystem budget. At 250 W the packs alone could consume almost the full 650 kg electrical allocation. Test low-load safing and insulation before committing to a battery size. Use a time series for array output and battery state of charge. A short sunny interval between shadows may give only a partial recharge, so the longest shadow by itself can understate the needed capacity. [NASA spacecraft power technology survey](https://www.nasa.gov/wp-content/uploads/2026/05/soa-2026.pdf#page=61), [NASA Lunar Surface Data Book](https://ntrs.nasa.gov/citations/20250002845).

Before crew launch, verify landed attitude, access and clearance by imagery and telemetry. Confirm pressure integrity, power and thermal margin, command and telemetry, atmosphere control, and recovery after a representative dormant cycle. With that evidence, confirm the crew lander can use its own nearby landing location and that the route and ascent plan work for the full visit. [NASA human-spaceflight environmental requirements](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2/), [NASA south-polar operating environment](https://www.nasa.gov/reference/moonbase-environment/).

## First transport sizing

Use 3, 5 and 8 metric tonnes of integrated cargo as sensitivity cases. Use 5 t as the middle case for the first packaging exercise. For this calculation add 3 t for the remaining lander and other non-cargo mass at touchdown, hold it constant across cases, then estimate the wet stack at translunar injection using the rocket equation. Use 3.1 km/s for transfer corrections, lunar orbit insertion and descent, and test two illustrative effective propulsion efficiencies. A NASA South Pole study budgeted about 3.0 km/s for orbit insertion and descent alone. [NASA lunar lander trajectory assumptions](https://ntrs.nasa.gov/api/citations/20080014320/downloads/20080014320.pdf#page=2), [NASA/JSC Earth–Moon velocity study](https://ntrs.nasa.gov/api/citations/19890010900/downloads/19890010900.pdf#page=86).

| Cargo at touchdown | Mass remaining at touchdown | Mass at translunar injection, 450 s | Mass at translunar injection, 320 s |
|---|---|---|---|
| 3 t | 6 t | 12.1 t | 16.1 t |
| 5 t | 8 t | 16.1 t | 21.5 t |
| 8 t | 11 t | 22.2 t | 29.5 t |

Calculation: injection mass = touchdown mass × exp(3,100 / (9.80665 × specific impulse)). The propulsion cases isolate the influence of specific impulse. A lander design must replace the 3 t placeholder with actual structures, propulsion, avionics, adapters and residuals, and solve for landing conditions, boil-off and reserves. A lander and payload that fit the mass budget must also fit the fairing and meet its attachment and center-of-gravity limits.

**Benchmark before developing hardware.** Blue Moon Mark 1 advertises a single-launch delivery of up to 3 t on New Glenn 7x2. A NASA 2026 concept studies a different single-launch chain with over 4 t landed and over 40 t to low Earth orbit, with the lander handling the lunar transfer. Compare service cost against the matched package, including access and commissioning. Use the existing service as the baseline if it can place the required load. [Blue Origin Mark 1](https://www.blueorigin.com/blue-moon/mark-1), [NASA Moon Base Transportation concept](https://ntrs.nasa.gov/citations/20260005172).

**The deployment choice affects both the fairing and the campaign.** A deck-mounted module can eliminate an offload and the associated machinery. It adds crew access, landing load and stability requirements, and needs to tolerate later landings nearby. A ground-level module changes those requirements and adds offloading, positioning and hookup. ESA's Argonaut advertises up to 1.5 t of delivered cargo, while its lab-tested Loader concept targets offloading up to 1 t at full scale. Verify each limit for the actual hardware and site. [ESA Argonaut](https://www.esa.int/missions/about-us/directorates/human-and-robotic-exploration/argonaut), [ESA Loader](https://www.esa.int/cs/media/about-us/directorates/technology-engineering-and-quality/moon-crane-to-take-a-load-off-lunar-landers).
