# Crossroads 2081 — astronaut suit study

Created 14 December 2026 in Blender 5.3 through Baku. The creator approved the simplified existing astronaut concept, a static 25 mm figure, separate editable parts, a relaxed standing pose, a dark navy visor, and front/rear renders.

- [Editable Blender scene](astronaut-suit.blend)
- [Front three-quarter render](astronaut-front.png)
- [Rear three-quarter render](astronaut-rear.png)
- [Baku build script](build.js)

## Design

Rounded white helmet and suit shells, cyan arm/shin bands and belt, small orange fittings, navy seals/soles/kneepads, curved navy visor, life-support backpack, and a simplified open-crossroads chest emblem. The [earlier astronaut concept](../standard-container/C06-smooth-shell-study/suited-astronaut-concept.png) supplied the appearance reference; the navy visor replaces its gold visor as approved for this study.

Accent materials use the existing website prototype colors: cyan `#00AFD0`, orange `#F6A000`, navy `#062346`. These are working values, not newly approved production color specifications. The shell uses an off-white `#F5F7F9` for the studio render.

## Scale and editing

The figure measures **25 mm from boot soles to helmet top**, checked from its world-space mesh bounds (25.000002 mm, floating-point tolerance). This follows the earlier simplified C06 Blender stand-in. The project brief's nominal 25 mm person before helmet allowances remains a separate scale convention; this study does not settle the toyline's final figure dimensions.

The `ASTRONAUT • editable components` collection contains the model, with millimetre geometry under a root scaled by 0.001 to physical metres. Named shell, visor, glove, boot, joint, trim, backpack and chest components remain separate. Studio ground, lights and two cameras are outside that collection. Select the root to move or scale the complete figure. Hide the studio objects when using it in another scene.

This is a visual prototype. There is no rig, working articulation, validated pressure system, or manufacturing/printing specification. The simple mitten gloves and joint shapes deliberately reduce detail. These reversible study choices do not require an ADR.

## Verification

Both final 1100 × 1300 renders were inspected. Baku scene validation reported zero errors and zero warnings. Rendering used Cycles, OptiX, 48 samples and denoising. The saved scene opens with the front camera; the rear camera is also included.

To rebuild, start a new empty Baku session and run `build.js` with `root` set to this directory and `params.out` set to its absolute path. It saves the scene and renders both cameras.
