# Heron and container bottleneck — sub-agent handoff

**Later direction:** The [container geometry handoff](container-geometry-handoff.md) records the 1 December decision to explore different module shapes and sizes with compatible interfaces rather than impose the earlier envelope. The engineering questions and unvalidated assumptions in this handoff remain useful historical context.

**Date:** 1 December 2026
**Purpose:** Give independent design agents a common starting point for resolving Heron's fuel, cargo-container and Kestrel logistics constraints. This is a working brief, not an approved vehicle specification or a demonstration of feasibility. Where earlier project documents disagree with this handoff, apply the latest mission clarification below to this initial design study and flag other conflicts for resolution.

## Latest mission clarification

For the initial step of the toy line, Heron performs **loaded descents** from lunar orbit and lifts off with **two crew and minimal cargo** for rendezvous with Kestrel. Model the initial ascent with the two crew and no cargo; their mass and operational support must be included. Return samples and other incidental items should be budgeted when known.

**Rover-assist and surface-to-surface field missions are not currently planned for the initial toy line.** Earlier requirements that Heron carry Scout on a self-contained field excursion are superseded for this design step. Scout and its carrier remain candidate delivered loads; delivering a rover is distinct from performing a rover-assist mission.

## Accepted design and setting direction

- Crossroads 2081 is a modular adult-collector toy line, at a consistent **1:72** scale. Nominal figures are 25 mm tall.
- Heron is a reusable lunar lander with two-person cabin, raised open chassis, landing legs, integral manually operated hoist, and independent positive container flight locks. The toy's magnets represent fictional structural clamps. Its core play sequence includes landing, lowering and collecting a compatible load. First-stage ascent is crew-only with minimal cargo; pickup is not a first-stage flight requirement.
- The first concept places the cabin above the load bay and engines outside the central load path. Tank, engine and leg placement, access, stability, plume separation and hoist clearances remain unvalidated.
- Heron must be transportable **unassembled in no more than four standard-size containers or hollow transport frames**, for assembly in lunar orbit with Kestrel and/or Wren support. This four-frame maximum is a **hard limit for the dry lander and assembly hardware**. Heron's assembled footprint may exceed one container. Flight propellant is transported separately. A background heavy-lift launch, with its transfer and orbital insertion explicitly accounted for, is a fallback for initial delivery if Kestrel cannot perform it.
- For first-wave operations, **all propellant comes from Earth via Kestrel**. Lunar water-ice extraction and local propellant production are later iterations, not a first-wave assumption. Multiple Kestrel trips may build the base; later visits should support crew rotation, supplies, fuel and potentially expansion. Heron is not automatically responsible for bulk fuel supply for the entire network.
- Kestrel is assumed capable of highly reliable autonomous operation in 2081. It must accommodate two passengers and, when needed, two additional operating crew. It targets four cargo positions plus a separate Wren berth; the layout and payload capacity are not proven. It may service several Heron sorties in one visit if timing, accommodation and fuel allow. No permanent lunar orbital depot is assumed.
- Low lunar orbit is the **reference calculation case**, not a final orbit selection. Hydrogen/oxygen is the first propellant comparison case; a different propellant is not ruled out.

## Recent fuel-module concept

The latest operating assumption is **one detachable, standard dual-compartment propellant tank**, coupled to Heron in orbit and carried through descent and ascent. It holds liquid hydrogen and liquid oxygen in **separate compartments**. Kestrel brings the filled tank from Earth; Heron uses it for the loaded descent and crew-only ascent, avoiding the need to have its ascent fuel waiting at Haven. Clarify and design whether Kestrel exchanges a spent tank, transfers fluid into it, or uses another handling sequence; do not assume interchange is demonstrated.

The exact meaning of **standard** remains open: must the fuel module fit precisely the same external envelope as the standard cargo container, or may it be a larger purpose-built module with compatible interfaces? The user has **not approved** a special larger module or a new common container size. Kestrel must carry the tank's full wet mass and have an accessible berth and handling path; a berth count does not establish a mass capacity. Check whether the detachable tank's dry structure is included in the four-frame transport allocation or treated as separately supplied flight hardware; do not double count or silently exceed the four-frame dry-lander limit.

## Container size and main bottleneck

The provisional common external cargo envelope is **4 × 3 × 3 m**, including its relevant frame, equivalent to **55.6 × 41.7 × 41.7 mm** at toy scale. A **5 × 3 × 3 m** alternative was discussed but not adopted. Neither its benefit to the intended habitat, Scout carrier, airlock and Kestrel layout nor its tank fit has been demonstrated.

An illustrative **6 × 6.5 × 4.5 m** envelope was suggested solely as a preliminary larger dual-fluid tank module. It is not approved as the common standard or as a specialist exception, and a complete tank packing, thermal, mass and reserve calculation has not been done. Any envelope change has consequences throughout the line: existing 1:72 play pattern, cabin/habitat volume, handling, clearances, hoist/legs, four-frame lander assembly and Kestrel berth layouts.

One 4 × 3 × 3 m container has 36 m³ **external** volume. The 5 × 3 × 3 m alternative has 45 m³ external volume. Neither figure is usable liquid capacity: structural frames, separate tank shapes, insulation, ullage, plumbing and accessibility take space. In the illustrative case below, 37.5 m³ of liquid cannot fit in a 36 m³ external envelope; a fit in a 45 m³ external envelope has not been demonstrated. A multi-frame dry-lander packing study is a separate issue from whether one *filled operational tank module* fits the standard cargo envelope.

## Reference calculation — illustrative, not a rating

From the [H1 prototype](designs/heron-prototype.md), using the 3 t-gross descent payload, two-person/no-cargo ascent, 6.5 t assumed dry vehicle including tank allowance, 0.3 t common operational allowance, a simplified 2.2 km/s Δv per leg, 450 s specific impulse and no surface refill:

| Item | Estimate |
|---|---:|
| Empty ascent propellant carried down | 4.39 t |
| Loaded descent propellant | 9.17 t |
| Total onboard propellant at orbital departure | 13.57 t |
| Departure mass, including 3 t cargo | 23.37 t |
| Liquid hydrogen volume, 6:1 oxygen-to-hydrogen mass ratio | 27.3 m³ |
| Liquid oxygen volume | 10.2 m³ |
| **Total liquid volume** | **37.5 m³** |

The retained mass is 6.8 t before container. The ideal rocket-equation factor for each leg is `exp(2200 / (9.80665 × 450)) − 1 ≈ 0.6463`. Ascent propellant is `0.6463 × 6.8`; descent propellant is `0.6463 × (6.8 + 3 + ascent propellant)`. Illustrative liquid densities are 0.071 t/m³ H₂ and 1.141 t/m³ O₂.

These figures are **not a closed design**. The dry mass and tank allowance are unvalidated; two crew, consumables, transfer hardware, mission durations and residuals need real budgets. The Δv assumption includes an illustrative planning increment but is **not a complete** rendezvous, hover, contingency, boil-off or loss budget. The fuel required for orbital departure may increase after including those factors. Tank structure, insulation, fluids and dry mass must converge iteratively; avoid counting the 1.6 t tank allowance in H1 and a new detachable tank mass twice. The 5 t-gross descent remains a sensitivity comparison, not the initial design rating.

An earlier illustrative surface-refuel scenario used a 3 t gross fuel container with 0.6 t assumed tare: 2.4 t delivered, less than the 4.39 t empty ascent in this model. A repeated cycle drawing ascent fuel from Haven would deplete its stock. The latest coupled-tank mission avoids depending on that surface refill for the normal initial sortie, but increases the tank size Kestrel must supply in orbit. Earlier 5 t dry-lander's 30.4 m³ estimate is a different assumption and must not be mixed with the revised 37.5 m³ case.

## Available starting artifacts

- [Heron H1 concept and preliminary mass model](designs/heron-prototype.md). Its field-excursion language, if any, is superseded by this handoff.
- [Heron, fuel containers and first-wave logistics study](designs/heron-logistics-study.md). Its Scout field-excursion and earlier surface-refuelling baseline are superseded for the initial design by the latest mission clarification and coupled-tank concept.
- [H1 multi-view and four-frame packing illustration](../assets/prototypes/heron/heron-concept.svg) and [perspective concept](../assets/prototypes/heron/heron-perspective.svg). These illustrations predate the coupled-tank direction; tank arrangement and packing are schematic and not verified.
- [Kestrel working design](designs/kestrel.md), [project brief](project-brief.md), and [open design points](open-design-points.md).

## Suggested independent work packages

1. **Mission and propulsion audit:** Recalculate the loaded descent and crew-only ascent from explicit LLO/rendezvous assumptions, with clear reserves, crew and consumables. Converge dry mass, tank mass and propellant; give a range rather than claiming flight certification. Identify which assumptions most change the result.
2. **Tank and container geometry:** Dimension a combined two-compartment tank with realistic ullage, insulation and structure; compare 4 × 3 × 3 m, 5 × 3 × 3 m and the minimum viable envelope. Calculate fluid and dry mass, mounting and transfer access. Distinguish a standard cargo container from an independent larger tank module and state whether either meets the user's intent.
3. **Heron layout and packing:** Develop a revised physical arrangement for the single coupled tank, cabin, engines, hoist, legs and payload. Demonstrate, with dimensioned part envelopes, whether the dry lander and assembly hardware fit within **at most four** standard frames. Identify the tank's transport and assembly status explicitly. Check 1:72 toy play and hoist clearance.
4. **Kestrel and missions:** Build representative manifests for initial assembly, routine crew-and-supply rotation and expansion. Account for the wet tank, Heron cargo, Kestrel's own propellant and return, four berths, autonomous operation, passenger accommodation and transfer sequence. Do not invent trip counts or assume the wet fuel module fits its mass rating.
5. **Load budgets and integration:** Estimate the gross masses and fit of the habitat, two-person airlock and Scout carrier, including their containers. Determine whether the 3 t descent study load is useful; check centre of mass, handling points and permitted orientation. Scout delivery is in scope; rover-assist missions are not currently planned for the first stage.

Agents should cite assumptions and sources, distinguish user decisions from proposals, preserve the four-frame hard limit, and report conflicts or infeasibilities directly. Do not silently promote a numerical example, new common container size, specialist tank, payload rating or flight capability into an approved decision.
