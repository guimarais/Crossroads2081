# Kestrel corner-magnet geometry test

**7 December 2026 — initial digital layout, not a magnetic-strength test.** Open `kestrel-corner-magnets-study.blend` and select the `Corner magnet layout study` scene. Orange contact patches are visual markers only; they are not modeled magnets, pockets, polarity, housings or functioning joints. Some markers lie between touching solids and are hidden until a load is moved or hidden.

## Setup

- Fuel/carrier and cargo stand-ins: 55.556 × 41.667 × 41.667 mm, length along the spine. Three cargo stand-ins occupy top, bottom and left; Scout occupies the right.
- Four contact centers per 55.556 × 41.667 mm berth, 5 mm in from each edge: 45.556 × 31.667 mm center-to-center. Patches are 5 × 5 mm visual markers; their size does not select a magnet.
- Cargo faces are flush against the carrier, with zero nominal face gap. Matching carrier and load markers are placed at the same four positions on each contact plane; tiny offsets make the visual markers visible. No cover thickness is modeled.
- Scout's roof is turned inward at the right berth. Its prior narrow body cannot support the full-width four-corner pattern as modeled, so a full-envelope-width roof plate is added as an explicit placeholder, not a finished rover.

## What the first test shows

1. The four proposed contact positions coincide for each carrier/load interface in this rectangular layout. This is a geometric alignment only: it does not demonstrate attraction, polarity compatibility or holding force.
2. With zero face gap and full-sized square sections, neighboring cargo envelopes meet exactly along their edges. There is no modeled clearance for tolerances or independent movement at those edges. Compare shaped/chamfered cargo, smaller cargo bodies, or spacers that keep contacts close through a raised mating surface; each changes the packing or connection design.
3. The four-point grid requires a wide Scout attachment surface in this layout. Compare a broad roof, a smaller Scout contact subset, and a detachable carrier adapter. Only the broad placeholder is represented here; none is selected.
4. The end joints to command and drive, Scout in the other three orientations, and Heron's pickup are not modeled with corner contacts. Figure reach, opening walls, part collisions during assembly, tolerances and magnet encapsulation are untested.

## Next tests

Compare a small number of dimensioned clearance alternatives and model the intended mating and locating details, including polarity/orientation compatibility. Then make physical samples with real, permanently secured magnets and representative load weights. Measure holding in pull and shear, twisting, repeated separation, loaded spine handling, container-wall removal and Heron pickup/release. Select magnet dimensions and any locating features from those results, not from the 5 mm markers. Apply appropriate child-product requirements as the design moves toward production.
