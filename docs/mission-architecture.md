# Mission architecture — direct lunar rendezvous

**Date:** 29 November 2026  
**Status:** provisional operating sketch. Accepted constraints and proposed implementation are distinguished below; no orbit, flight duration or payload rating is selected.

## 1. Constraints and roles

- Crossroads, the orbital assembly station, is in LEO.
- There is **no lunar orbital base**.
- Kestrel, the Earth–Moon cargo ship, transports two standard loads and its utility tug between Earth orbit and the lunar operating region.
- The lunar lander carries one container between orbit and the surface.
- The lunar outpost includes the rover and a simple surface container-transport function.
- Expansion modules are made on Earth.
- Propellant production and larger industrial services exist in the background. The small playset is not the refinery.

**Proposed operating pattern:** the lander meets the visiting cargo ship directly. Apollo demonstrates the general principle of lunar-orbit rendezvous between a landing craft and a separate transport spacecraft without an intervening station. It does not establish our reusable cargo handling, mass ratings or propellant-transfer system. [NASA, The Apollo Program](https://www.nasa.gov/the-apollo-program/)

References below to the LEO yard mean Crossroads; references to the carrier or cargo ship mean Kestrel. The [Wave 1 naming roster](wave-1-vehicles.md#naming-roster) proposes Wren for the utility tug, Heron for the lunar container lander, Haven for the lunar outpost and Scout for its included rover. Those names await creator acceptance; the functional descriptions used here retain their existing meanings.

“Lunar orbit” is a trajectory and rendezvous destination. It does not require a physical platform.

## 2. Earth-built module delivery

### A. Prepare and transport

1. Manufacture and equip the module on Earth.
2. Launch it using the background Earth launch system.
3. Prepare or inspect it at the LEO yard where the mission requires this, then secure it in the cargo ship's appropriate berth.
4. Transfer to the selected lunar rendezvous orbit.

Every step must accommodate the complete module's mass, frame, centre of gravity, attachments and handling clearances. Sharing the external envelope does not establish a module's gross mass or lander compatibility.

### B. Direct orbital handoff

5. The lander rendezvouses with the cargo ship. Both match their trajectories and control the final approach.
6. Transfer crew if required through an arrangement still to be designed. A pressure-compatible docking passage is a candidate.
7. Move one container from the cargo berth to the lander's load position, using defined grapples, guides and restraints. The tug may assist within its eventual rating.
8. Secure the flight latches and confirm the lander's propellant, reserves and centre-of-mass limits.

The lander's ground hoist does not automatically reach a cargo berth in every orbital docking orientation. The joined layout and load-transfer path must be drawn.

Nuclear operating and shielding geometry remain applicable. Direct rendezvous does not mean the lander can approach the carrier's reactor end or that an inactive engine is instantly free of radiation/heat constraints.

### C. Descent and unloading

9. The carrier remains in orbit while the lander performs its powered descent.
10. The lander touches down in a prepared unloading area separated from occupied modules.
11. With the lander standing securely, lower the container onto the surface handler and release it.

The exact separation requires plume/ejecta analysis. Display distances can be compressed; the fictional operation should preserve the distinction between a landing point and an occupied habitat.

### D. Surface installation

12. Move the container toward the outpost using its simple handling mechanism.
13. Align it at its receiving position, establish stable support and secure the structural attachment.
14. Connect the appropriate utilities and, for an occupied module, complete and check the isolated pressure connection before use.

The current mechanism proposal is a **low trolley pulled by a manual winch along a prepared/guided path**. A sliding cradle is another option. The actual wheels/guides, anchoring, load retention, final support transfer and repeated use remain open. The hand-operated toy can represent powered or mechanically assisted machinery.

The rover is not assigned the job of towing a full habitat container. No additional powered transporter is required by this proposal.

## 3. Return, pickup and crew rotation

A return flight can carry a different compatible container, equipment for service or a selected crew complement. Confirm the mass case explicitly; delivering a heavy module and returning empty is different from lifting a heavy load from the surface.

The lander accelerates into the rendezvous orbit, meets the carrier directly and transfers its load/crew through the designed interfaces. The carrier can then continue its mission. No permanent lunar orbital base supplies missing docking, accommodation or storage.

The outpost's normal occupancy target remains two. A crew-rotation plan must not silently assume extra residential or rescue capacity in the outpost, lander or cargo ship.

## 4. Which station functions can the lander cover?

| Function | Proposed provision | Limit |
|---|---|---|
| Surface-to-orbit crew link | Lander cabin and direct rendezvous | Two normal crew positions; extra occupants are not established. |
| Container exchange | Lander's single load position, matched ship handling and compatible interfaces | One load, within mass/centre-of-mass limits. |
| Temporary waiting | Docked to the carrier or operating independently for a specified period | Power, thermal control, consumables and propellant must support that period. |
| Consumable or fuel delivery | Appropriate tank/equipment container and transfer equipment | Capacity must be calculated; it is not a full carrier refill by default. |
| Transport coordination | Vehicle navigation and communications | Contact coverage and contingency rendezvous still require a plan. |

Long-term habitation, a permanent warehouse, major ship repair and industrial bulk-fuel supply are not assigned to the small lander.

## 5. Parking and refuelling options

The normal parking pattern is still open:

- **Surface-based between visits:** supports local servicing and access to surface propellant, but needs suitable utilities, storage and ascent readiness.
- **Orbiting between sorties:** needs independent endurance, navigation, attitude control, communications, thermal support and propellant.
- **Temporarily docked to the carrier:** uses a visiting vehicle as the transfer point and depends on its schedule and supported interfaces.

These are choices, not three simultaneous requirements.

Refuelling the carrier at the lunar end remains part of the setting. A lander may deliver limited quantities if equipped for it. Routine large refills can use larger background tankers meeting the carrier directly; a permanent lunar orbital depot is not required.

The feasibility study shows why this capacity must be explicit: a container-sized hydrogen vessel carries much less than a typical illustrative carrier refill. Surface production also pays the energy and propellant needed to get its products into orbit. [NASA, lunar-supplied depot architecture study](https://ntrs.nasa.gov/citations/20160012100)

## 6. Next design checks

1. Select a reference lunar rendezvous orbit and arrival/departure windows.
2. Choose a normal lander parking/refuelling pattern.
3. Draw crew and container transfer geometry for the joined ship/lander.
4. Establish delivery, pickup and temporary-waiting load/endurance cases.
5. Draw a simple surface-handler prototype and the module's final support arrangement.
6. Confirm the background bulk-propellant delivery assumption.

See [open design points](open-design-points.md) for the wider work list and [physics and engineering](physics-and-engineering.md) for the supporting constraints.
