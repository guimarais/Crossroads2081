# Heron container and first-wave transport comparison

**Working trade study — 1 December 2026.** This is an illustrative, internally consistent mass model, not an approved vehicle specification, proven packing design, or flight capability. The mission and source precedence are in the [Heron handoff](../heron-bottleneck-handoff.md); the Kestrel reference is in [physics and engineering](../physics-and-engineering.md) and its open design is in [Kestrel](kestrel.md).

## Decision and interpretation

The provisional 4 × 3 × 3 m common envelope does not pass the hydrolox volume screen. Nor do 5 × 3 × 3 m or 6 × 3 × 3 m. Among the ten candidates, **6 × 4 × 3 m** is the smallest by volume that passes the common-envelope screen; it requires 16.84 t propellant and a 19.08 t wet tank. This is a preliminary screen, not proof that the compartments fit.

For further design, retain **4 × 3 × 3 m as a provisional functional-cargo baseline** and investigate **6 × 4 × 3 m as a separate fuel module** with compatible handling interfaces. This decouples the fuel bottleneck from habitat, airlock and other functional containers. Neither dimension is approved here. The 4 × 3 × 3 m cargo baseline is not demonstrably optimal: usable cargo volume, required masses, fit, launcher constraints and costs are not known. Likewise the specialist tank cannot yet be said to fit a Kestrel berth or Heron. The comparison ranks Earth-to-LEO mass per modeled 3 t gross cargo delivery only under the stated assumptions; it cannot yet compare actual *useful* cargo fractions.

All first-wave propellant originates on Earth. The model delivers full tanks to lunar orbit via Kestrel; Heron takes one on both descent and crew-only ascent. There is no surface refueling. It does not assume a lunar depot. Tank transfer, spent-tank handling, cryogenic storage, and the practical handling path are unresolved.

## Shared assumptions and convergence

- LLO reference; 3.0 t **gross** landed payload including its container, 2.2 km/s per Heron leg, 450 s Isp, and oxygen-to-hydrogen mass ratio 6:1. LLO insertion, hover, rendezvous, crew, consumables, boiloff and contingency are not independently validated by these values.
- Heron's retained non-tank mass is 5.2 t: the handoff's 6.8 t retained mass less its 1.6 t tank allowance. It includes the provisional crew and operations allowance. Replace the old tank allowance with the new detachable tank tare, avoiding double counting. The separately supplied operational tank is excluded from the dry-lander four-frame allowance; dry lander plus assembly hardware must still fit **at most four** common frames, which has not been demonstrated.
- To make a comparable model, tank-module dry mass is **0.8 + 0.02 × external envelope volume** in tonnes. This is a deliberately illustrative parametric assumption, not a measured structure or validated scaling law. The tank and its structure remain attached during both burns.
- An illustrative **5% of ideal burn** is carried as unused reserve throughout both burns. The fuel required to carry that reserve is included in the ideal burn itself. This is not a full loss or contingency budget.
- Liquid densities are 0.071 t/m³ LH₂ and 1.141 t/m³ LOX. Assume 70% of external module volume is available as liquid capacity after a combined allowance for ullage, insulation, frame and packing. This aggregate placeholder is not a separate tank geometry, thermal, ullage, or pressure-vessel design. A pass is necessary only under this assumed screening model, not sufficient for real fit. Any fail is conditional on the assumptions, not proof that no engineering solution exists.
- Kestrel: hypothetical 900 s hydrogen nuclear thermal propulsion; 4.5 km/s in each direction; 20 t or 30 t retained vehicle, including whatever hardware and crew are in that assumption. It transports all of its return fuel from Earth, delivers cargo in LLO and returns empty. No Kestrel reserve, boiloff, tank sizing, transfer losses, or additional dry mass for loaded berths is included. Kestrel return Δv and cargo rating are not established. The mass delivered to LEO includes the fully fueled Kestrel, unlike an incremental cargo-only estimate.
- Earth launch results are mass placed in LEO, **not** gross launch-vehicle liftoff mass or number of launches. No launcher, fairing, Earth ascent propellant or launcher performance is specified. Loaded tanks may require in-orbit filling and cryogenic handling; that is not modeled.

For every candidate let `V` be external volume, `T = 0.8 + 0.02 V` tank tare, `R = 5.2 + T`, `H = exp(2200/(9.80665 × 450))`, and `A = H² − 1`. With 3 t gross cargo, the self-consistent two-leg burn `B = [A R + (H − 1) × 3] / [1 − 0.05 A]`; retained reserve is `0.05 B`, loaded propellant `P = 1.05 B`, and wet module `W = T + P`. The reserve is included as mass in both burns. The formula is the closed-form fixed point for these assumptions, equivalent to iterating reserve and burn until stable. For a chosen envelope, `T` is fixed by the assumed formula; this is **not** a structural optimization or coupled physical tank design.

With `K = exp(4500/(9.80665 × 900)) = 1.66505`, Kestrel initial mass in LEO is `K² D + K C`, where `D` is retained Kestrel mass and `C` is total outbound payload. The return fuel is `D(K − 1)`; outbound fuel is `(KD + C)(K − 1)`. This ignores any returned tank or cargo. The tables count the retained Kestrel mass in each departure mass; they do not calculate the marginal Earth resupply for later reuse or an annualized logistics cost.

## Ten envelope candidates

Dimensions are external metres; toy dimensions are millimetres at 1:72. Volume screening and tank masses assume a full-size tank uses each entire candidate envelope. Rounded values may not add exactly.

| Envelope (m) | Toy envelope (mm) | External m³ | Tank tare t | Loaded propellant t | Liquid needed m³ | Assumed capacity m³ | Wet tank t | Screen |
|---|---|---:|---:|---:|---:|---:|---:|---|
| 4 × 3 × 3 | 55.6 × 41.7 × 41.7 | 36.00 | 1.52 | 15.42 | 42.62 | 25.20 | 16.94 | Fail |
| 5 × 3 × 3 | 69.4 × 41.7 × 41.7 | 45.00 | 1.70 | 15.78 | 43.59 | 31.50 | 17.48 | Fail |
| 6 × 3 × 3 | 83.3 × 41.7 × 41.7 | 54.00 | 1.88 | 16.13 | 44.57 | 37.80 | 18.01 | Fail |
| 4 × 4 × 3 | 55.6 × 55.6 × 41.7 | 48.00 | 1.76 | 15.89 | 43.92 | 33.60 | 17.65 | Fail |
| 5 × 4 × 3 | 69.4 × 55.6 × 41.7 | 60.00 | 2.00 | 16.37 | 45.22 | 42.00 | 18.37 | Fail |
| 6 × 4 × 3 | 83.3 × 55.6 × 41.7 | 72.00 | 2.24 | 16.84 | 46.52 | 50.40 | 19.08 | Pass |
| 5 × 3.5 × 3.5 | 69.4 × 48.6 × 48.6 | 61.25 | 2.03 | 16.41 | 45.36 | 42.88 | 18.44 | Fail |
| 6 × 3.5 × 3.5 | 83.3 × 48.6 × 48.6 | 73.50 | 2.27 | 16.90 | 46.69 | 51.45 | 19.17 | Pass |
| 5 × 4 × 4 | 69.4 × 55.6 × 55.6 | 80.00 | 2.40 | 17.15 | 47.39 | 56.00 | 19.55 | Pass |
| 6 × 4 × 4 | 83.3 × 55.6 × 55.6 | 96.00 | 2.72 | 17.78 | 49.13 | 67.20 | 20.50 | Pass |

The 70% and tare assumptions imply a mathematical break-even of about **65.4 m³ external volume**, but this is not a minimum physical tank envelope: two separate insulated tanks, interfaces and access may require more or a different shape. The 6 × 4 × 3 m candidate has 33.88 m³ LH₂ and 12.65 m³ LOX in this model, and 3.88 m³ aggregate margin versus the assumed capacity. Its full departing Heron mass is 27.28 t including 3 t cargo. The ascent and descent burns, including carried reserve, are 5.33 t and 10.71 t respectively; the unused reserve is 0.80 t.

## Kestrel: two and four fuel modules

The following are full **initial LEO masses in tonnes**, not extra fuel alone. `2` and `4` mean two and four **wet Heron tank modules** delivered; **no 3 t surface cargo** is included. Failed tank candidates appear as counterfactual mass comparisons only, not physically executable manifests. Four positions and all payload ratings are unproven.

| Fuel envelope (m) | 20 t Kestrel, 2 tanks | 20 t, 4 tanks | 30 t, 2 tanks | 30 t, 4 tanks |
|---|---:|---:|---:|---:|
| 4 × 3 × 3 | 111.87 | 168.29 | 139.59 | 196.01 |
| 5 × 3 × 3 | 113.65 | 171.84 | 141.37 | 199.57 |
| 6 × 3 × 3 | 115.42 | 175.39 | 143.15 | 203.12 |
| 4 × 4 × 3 | 114.24 | 173.03 | 141.96 | 200.75 |
| 5 × 4 × 3 | 116.61 | 177.76 | 144.33 | 205.49 |
| 6 × 4 × 3 | 118.97 | 182.50 | 146.70 | 210.23 |
| 5 × 3.5 × 3.5 | 116.85 | 178.26 | 144.58 | 205.98 |
| 6 × 3.5 × 3.5 | 119.27 | 183.09 | 146.99 | 210.82 |
| 5 × 4 × 4 | 120.55 | 185.66 | 148.28 | 213.38 |
| 6 × 4 × 4 | 123.71 | 191.98 | 151.44 | 219.70 |

## Kestrel: complete two- and four-position sortie manifests

For a meaningful cargo metric, the next table includes **one fuel tank plus one 3 t gross surface cargo module** in the two-position case, and **two of each** in the four-position case. It assumes each tank supports one Heron sortie, all four positions can accept their assigned loads, and successive sorties and tank exchanges can occur during one Kestrel visit. The fuel module is not landed as cargo: it stays attached to Heron during each sortie. The functional cargo's actual dimensions, 3 t mass, and berth compatibility remain unverified. It also excludes initial delivery of Heron's dry components, Wren, and any separate operational equipment or consumables not already included in the hypothetical retained mass. A fail in the fuel screen makes that row counterfactual.

| Fuel envelope (m) | 20 t Kestrel, 1 tank + 1 cargo | 20 t, 2 tanks + 2 cargo | 30 t, 1 tank + 1 cargo | 30 t, 2 tanks + 2 cargo |
|---|---:|---:|---:|---:|
| 4 × 3 × 3 | 88.65 | 121.86 | 116.38 | 149.58 |
| 5 × 3 × 3 | 89.54 | 123.64 | 117.27 | 151.36 |
| 6 × 3 × 3 | 90.43 | 125.41 | 118.15 | 153.14 |
| 4 × 4 × 3 | 89.84 | 124.23 | 117.56 | 151.95 |
| 5 × 4 × 3 | 91.02 | 126.60 | 118.75 | 154.32 |
| 6 × 4 × 3 | 92.21 | 128.96 | 119.93 | 156.69 |
| 5 × 3.5 × 3.5 | 91.15 | 126.84 | 118.87 | 154.57 |
| 6 × 3.5 × 3.5 | 92.35 | 129.26 | 120.08 | 156.99 |
| 5 × 4 × 4 | 93.00 | 130.54 | 120.72 | 158.27 |
| 6 × 4 × 4 | 94.58 | 133.70 | 122.30 | 161.43 |

For the proposed 6 × 4 × 3 m fuel module, the 20 t retained Kestrel mixed manifests correspond to 30.74 and 21.49 t LEO departure mass per tonne of **gross** landed cargo for two and four positions respectively. These are not net useful-cargo ratios: cargo container tare and actual contents are unknown. The four-position case amortizes the modeled spacecraft over two sorties; the table does not prove that the berth arrangement or payload capability exists. A separately-sized specialist fuel module means the cargo modules need not use the same dimensions as the fuel column.

## What must be resolved next

1. Dimension two separately insulated tanks and reserve/ullage allocations, with fittings, structural supports, minimum wall mass, boiloff, propellant residuals and thermal lifetime. Recalculate tare, all propellant, center of mass and fit until the coupled design converges; vary the 70% volume and tare assumptions. The result here only closes its algebraic model.
2. Establish Heron's real dry mass, crew support, mission Δv, landing and ascent losses and contingency. Validate tank attachment, landing legs, hoist, plumes, accessible handling and transport-frame packing. The 3 t cargo target and 5 t sensitivity are not validated payload ratings.
3. Design Kestrel's propulsion, dry mass, round-trip Δv, propellant tanks and thermal margins, four berths, wet-tank mass rating, accessible handling, crew accommodations and Wren berth. The four-position manifest carries 44.15 t outbound payload for the proposed fuel module, before additional mission equipment; it is a requirement to investigate, not an established capability.
4. Model real habitat, airlock, Scout carrier and supply modules, including tare and center of mass. Compare net useful delivered cargo and toy usability; choose or retain the common container envelope only with those data.
5. Build an initial assembly manifest respecting the four-frame dry-lander limit and separate operational tanks, including Earth launch fairing and actual LEO performance, on-orbit assembly, all transfer propellant and a heavy-lift fallback if Kestrel cannot meet the requirement. Establish spent-tank disposition and whether a refill or exchange cycle is practical without assuming a permanent depot.
