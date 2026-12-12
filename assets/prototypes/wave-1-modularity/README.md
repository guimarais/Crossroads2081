# Kestrel four-berth geometry study

**First blockout, 7 December 2026.** Open `kestrel-four-berth-study.blend` and select the `Kestrel four-berth study` scene if necessary. The original default scene is also included. This is a geometry study, not a finished vessel or working mechanism.

The ship's spine runs along X. The blue central fuel/carrier envelope is flanked by white command and folded-drive envelopes. Three white cargo envelopes occupy the top, bottom and left berths; the green and dark simplified Scout occupies the right berth, rotated so its orange top-attachment marker faces the carrier. Orange tabs are deliberately crude release placeholders; they do not represent functioning or replaceable latches. Dimensions are at toy scale in millimetres.

**Update:** The orange pull-release placeholders belong to the superseded latch direction. The current direction uses corner magnets; the Blender geometry has not yet been revised to show them.

## Assumptions

- Each standard box is 55.556 × 41.667 × 41.667 mm; all boxes run lengthwise along the spine.
- Adjacent cargo and carrier envelopes have a 2 mm face-to-face gap. Command and drive have 3 mm end gaps. These are illustrative, not connector requirements.
- Scout is a small body and four block wheels. Its top attachment faces inward at the right berth; the body and wheels are not an approved vehicle design.
- No connectors, hinges, opening walls, figures, radiator deployment, nozzle, interior or load-bearing details are modeled.

## Findings and next checks

1. With these orientations the three full cargo envelopes and central envelope do not intersect. Their nominal cross-section is approximately 129 × 129 mm; the three-part spine is approximately 172.7 mm long. The previous 350–400 mm Kestrel target was for an older design and is not validated by this blockout.
2. The Scout marker faces the right side of the carrier, illustrating one possible top-attachment orientation. It does not show a connector bridging the gap, release access, wheel motion or compatibility with the other three berths.
3. All four orange release placeholders at the command end intersect the command envelope. This placement is a failed example, not a proposed functional latch. This collision is historical: replace the tabs in the next model with candidate corner contacts and locating details.
4. Check removable long walls and their opening paths, clearance for the unfolded drive, detachment and replacement of a loaded fuel/carrier module, and a separate Wren berth. Model the other Scout berth orientations before claiming interoperability.
5. Follow geometric checks with physical mockups for magnetic holding and detachment forces, encapsulation, durability and handling. A 2 mm visual gap is not evidence that a child's finger can operate a release.
