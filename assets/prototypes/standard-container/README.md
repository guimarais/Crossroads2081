# Standard container — throwaway appearance prototype

**Question:** what shared container silhouette should establish the Crossroads 2081 toyline's visual language before composing the LEO base?

The creator redirected the active study from station composition to a single container on 29 November 2026. This is an appearance study of one unpressurised equipment container, not a new container standard or a crew pressure module. The accepted 4 × 3 × 3 m maximum envelope corresponds to approximately 55.6 × 41.7 × 41.7 mm at 1:72, including its carrier structure.

## Directory layout

- `C00-drafts/` — A/B/C appearance options and their comparison viewer.
- `C01-standard_frame/` — frame-only concept files, including the Blender render.
- `C02-habitat/` — habitat container concept and prompt.
- `C03-workshop/` — workshop container concept and prompt.
- `C04-connection/` — connection container concept and prompt.

New container concepts continue the `C0X-name` sequence.

## View

Double-click [draft viewer](C00-drafts/index.html), or from the repository root run:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/assets/prototypes/standard-container/C00-drafts/?variant=A`.

The viewer opens on the adopted A — Open frame concept. The floating bar and left/right keys let you compare it with retained B and C reference treatments. URL parameter `variant=A`, `B` or `C` retains the choice on reload. State is in memory; switching records the relevant proposal in the state panel. There is no application or production build; review controls only appear on local/file viewing.

| Variant | Structural appearance | Role |
|---|---|---|
| A — Open frame | Separate cuboid cage around a recessed equipment case | Adopted initial toy direction; refine for visual exploration. |
| B — Smooth shell | Continuous white shell with integrated corner nodes | Retained visual reference. |
| C — End collars | Repeated squared end frames and a lighter middle bay | Retained visual reference. |

## Adopted direction and status

**Current direction: A — Open frame.** Adopted as the initial toy design for investor-facing exploration, with a 4 × 3 × 3 m envelope (4:3:3 proportion; approximately 55.6 × 41.7 × 41.7 mm at 1:72). It is a visual concept only; no connector design, mechanism, or operational result has been validated. The former A render is preserved as [original A reference](C00-drafts/a-open-frame-reference-original.png). B and C remain visual references for future design work.

Archive branch: `codex/prototype-container-design`. This branch contains both the held base studies and the container studies; the accepted brief remains unchanged.

Every option proposes eight protected corner nodes, a recessed top grapple, a broad side access panel and separate utility connection. These are visual ideas only: exact latch, grapple, hinge, lock, pressure passage and service geometry, loads and tolerances remain open. Protrusions should fit inside the accepted maximum envelope; the generated pictures do not prove dimensional compliance.

## Identity and source artifacts

The approved source is [option C — Open crossroads](../../branding/selected-logo-board.png): cyan routes, warm orange upper-right route, simple navy lettering and white space. Predominantly white hardware is already part of the vehicle brief. Small orange handling accents and the precise cyan-band placement are proposed livery rules, not newly approved standards. Exact production colours and decal masters remain open.

Images were made with the **built-in image_gen tool**, using that board as the identity reference and the earlier station render solely for material/finish continuity. The original board was preserved. Prompts and reference roles are recorded verbatim in [prompts.json](C00-drafts/prompts.json). Final artifacts:

- [A — Open frame, current concept](C00-drafts/a-open-frame.png)
- [A — original render, retained reference](C00-drafts/a-open-frame-reference-original.png)
- [B — Smooth shell](C00-drafts/b-smooth-shell.png)
- [C — End collars](C00-drafts/c-end-collars.png)

## Habitat container concept

The initial [habitat concept render](C02-habitat/habitat-container-concept.png) applies the open-frame language to a 4 × 3 × 3 m, 1:72 habitat toy. It shows a removable roof and side panels, figure-passable end hatch, two elongated stacked berths, small windows, and a Tiangong-inspired work zone. The Tiangong references inform the zoning and modular equipment cabinets; the four-bunk arrangement and toy interfaces are project choices. See the [render prompt](C02-habitat/habitat-concept-prompt.txt).

This image is an investor-facing visual concept, not an engineering drawing or validated dimensional model. The latest render shows two stacked 2 × 1 m berths (about 27.8 × 13.9 mm each at 1:72), one per locker, without straps. The illustrated geometry and fit should be treated as approximate.

## Review check

The new A image was visually inspected. The original A, B and C renders remain available as reference material. The viewer defaults to A and retains the A/B/C comparison controls. This concept image communicates the requested 4:3:3 proportion but does not establish dimensional compliance; no automated test suite was added to this throwaway artifact.

The [earlier base studies](../crossroads-leo/README.md) remain on hold. This prototype remains a throwaway visual study; it does not change accepted product documentation or establish engineering validation. There is no implementation issue for this appearance study, so its context and provisional verdict are captured here and in the prototype commit instead of the unrelated naming issue.

This image is an investor-facing visual concept, not an engineering drawing or validated dimensional model. The illustrated geometry and fit should be treated as approximate.

## Workshop container concept

The [workshop concept render](C03-workshop/workshop-container-concept.png) applies the same 4 × 3 × 3 m frame, end hatches, removable roof and side panels. Its tool storage, repair bench, compact fabricator and sample-analysis station are grouped along one interior long wall; the opposite side is left clear. See the [render prompt](C03-workshop/workshop-concept-prompt.txt).

This is a visual toy concept; the illustrated geometry and equipment fit are not engineering-validated.

## Connection container concept

The [connection container render](C04-connection/connection-container-concept.png) shows the shared 4 × 3 × 3 m envelope with four figure-passable hatches (including both small ends), a special outer docking frame and collars, and a clear central crossing. The Tiangong-inspired experiment cabinet and storage remain clear of the second end hatch approach. The second view places the connector between the habitat and workshop. The [render prompt](C04-connection/connection-concept-prompt.txt) records the concept brief.

This visual concept does not validate the proposed docking structure, clearances or interface loads.

## Frame-only container concept

The [frame-only concept render](C01-standard_frame/frame-only-container-concept.png) presents an empty reusable 4 × 3 × 3 m cage with the shared corner nodes and open perimeter rails. The top and center of the base are left open, with no grapple or interior cross-rails. The [render prompt](C01-standard_frame/frame-only-concept-prompt.txt) records the design brief. The [Blender render](C01-standard_frame/frame-only-container-blender-render.png) uses black magnet inserts and a measured 55.556 × 41.667 × 41.667 mm envelope. This remains a visual concept, not a validated load-rated structure.

## Geometry study 1

**Status: closed as an exploratory comparison, 2 December 2026; no architecture selected or validated.** The preserved [Blender scene](C01-standard_frame/universal-access-study.blend) and [comparison render](C01-standard_frame/universal-access-study.png) show fixed-cage and opening-frame concepts in closed, figure-access and vehicle-loading views, including a proposed stacked arrangement. The scene and filenames are retained unchanged as the historical study.

The study makes the access trade-off visible: fixed rails surround the play opening, while the illustrated movable rail clears that opening but projects into adjacent space. The stack, hinge, magnetic contacts and panels are visual placeholders, not tested mechanisms. The figure and vehicle are generic proxies; the full figure family, distinct panel designs, panel-led alternative and physical fit were not completed.

On 2 December the creator abandoned the vehicle-inside-container concept. Consequently the vehicle-loading views are superseded; vehicles are instead intended to connect externally using the container's magnetic access points. The comparison can be closed as a record of initial exploration, not as evidence that any architecture, fit, stack strength or connection works. Future work must resolve figure access, interchangeable panels, stacking with an open side, rail clearance, external vehicle attachments and physical prototypes; the connector container remains deferred.
