# Mission architecture — continuously occupied lunar outpost

**Status:** Creator-confirmed mission character, 30 November 2026. Numerical durations are design targets, not demonstrated spacecraft capabilities. Orbits, site, vehicle ratings and support budgets remain open. This document defines reference cases for analysis, not flight certification.

## Purpose and setting

Haven supports regolith sampling, resource mapping, habitat expansion and ground-based physics measurements that extend earlier work. Offstage satellites contribute observations and experiments. The activities also develop techniques for a future Mars mission; that mission is not yet defined.

Haven normally remains occupied by two people, rotating every 28 days; temporary vacancy is permitted during two-person field excursions. The incoming pair overlaps with the outgoing pair on the surface. Design the initial outpost to support four for at least seven days after a disruption is recognised, in addition to supplies consumed during normal handover. Validate available volume, life support, water, food, waste handling, sleeping and emergency protection; the existing small modules have not demonstrated this capacity.

The initial habitat is on an open surface site sheltered by nearby terrain, with engineered radiation protection still required. Later Earth-built pressure modules are installed in shallow excavations and covered with regolith. Background construction equipment prepares and covers them; excavation and construction equipment are planned future toyline additions. Suitability of the soil, module structural loads, shielding depth, access and thermal performance need analysis.

A dedicated reactor, commissioned before occupation, supplies Haven from a separate location. Its separation, shielding, cable route and design are unselected. Independent backup power must sustain essential life support, heating and communications; its endurance must be sized to the failure and recovery plan. A separate reactor accessory is a future toyline direction; display distances can be compressed.

## Containerised lander transport

Heron can be disassembled into components packed in multiple standard containers. Kestrel carries those containers to the lunar operating area for assembly before Heron's first mission; multiple Herons may be delivered over multiple missions. The number and contents of the containers, assembly and commissioning sequence, orbital handling, fuel delivery and number of trips are not yet designed. Kestrel targets four container positions; their fit and capacity are unverified, so no one-trip complete lander or simultaneous payload capacity is implied. This is a toy design requirement subject to layout and rough feasibility checks.

## Route and infrastructure

```text
Earth manufacture / launch
       ↓
Crossroads: LEO assembly and service → Kestrel + Wren
       ↓  target 2–5 days Earth orbit → lunar orbit
Direct Kestrel ↔ Heron rendezvous ← background bulk tanker / support
       ↓  one container, up to two crew
Prepared landing area ↔ Haven ↔ local Scout excursions
       ↓
Heron carries Scout + two explorers → distant field site → Haven
       ↑
Samples / outgoing team → Heron → Kestrel → Earth-orbit return network
```

Crossroads' exact berth and nuclear servicing boundary, the lunar rendezvous orbit and transfer windows are open. There is no lunar orbital base. Kestrel normally has two operating crew and carries the two incoming Haven personnel separately; usable accommodation and a pressure passage must be demonstrated. Its four provisional container positions and separate Wren berth remain subject to mass and layout analysis. Multiple Kestrels and other support vehicles exist in the setting, though the line depicts one Kestrel.

Earth launch and crew return are background services. For the first wave, all propellant comes from Earth via Kestrel; lunar water/oxygen production is a later iteration. Heron is the first candidate for delivering Haven's surface fuel stock, subject to the [fuel-cycle study](designs/heron-logistics-study.md); an additional specialist vehicle is a fallback. No orbital depot is assumed. Heron normally parks at the prepared landing area. Surface refuelling remains an option; the later [container trade study](designs/heron-container-trade-study.md) instead models a tank carried for both legs without surface refuelling. The operational policy, storage, servicing and autonomous-flight provisions require design. Heron is not assumed to supply bulk propellant for the entire network.

## Site and timing

Compare NASA-identified south-polar candidate regions using terrain, illumination and thermal conditions, communications, science, evidence of resources, repeat landing access and the selected vehicles' trajectories. No candidate has been demonstrated to be a complete base site or a productive deposit. If the comparison is inconclusive, use the lunar South Pole region as the setting without claiming a specific validated site. A prepared landing/unloading area must be separated from Haven; separation and ejecta protection require analysis. See [NASA's candidate regions](https://www.nasa.gov/news-release/nasa-provides-update-on-artemis-iii-moon-landing-regions/) and [site selection assessment](https://ntrs.nasa.gov/citations/20250011660).

Kestrel's target transit is **2–5 days from Earth orbit to lunar orbit**; return transit, arrival windows and turnaround need analysis. This travel-time target is distinct from the roughly 28-day service cadence. It does not select a propulsion system or establish that the target fits Kestrel's mass and envelope. Kestrel normally waits in lunar orbit through handover. Heron's independent orbital loiter capability and a delayed-rendezvous contingency must be sized; no duration is yet approved.

A seven-day response to Haven is a target for emergency assistance, including vehicle availability, departure, flight and surface access. Assess whether the fleet and windows actually meet it; adjust contingency supplies and recovery arrangements if not. Four-person capacity does not by itself establish emergency evacuation capability.

## Reference missions

### 1. Delivery and crew rotation

1. Launch Earth-built supplies or an expansion module to Earth orbit; Crossroads prepares the load where needed. Kestrel departs with its two operating crew, two incoming Haven personnel, Wren and compatible loads.
2. Heron ascends from its surface base and directly rendezvouses with Kestrel. Transfer the incoming pair and one container through interfaces yet to be designed. The preferred case lands crew and cargo together; if mass, balance or reserves prevent this, schedule a separate cargo sortie.
3. Heron descends to the prepared area. The arriving pair joins the outgoing pair at Haven for handover. The load is lowered onto the surface handling system and installed or distributed. An expansion module is excavated for and covered by background construction equipment after delivery.
4. Service and refuel Heron as required. Kestrel waits in lunar orbit, with its own crew and support systems sized for the visit. The outgoing pair boards Heron and ascends directly to Kestrel. Heron requires a subsequent return to the surface, potentially uncrewed, with a separately budgeted landing and refuelling sequence.
5. Kestrel returns the outgoing pair and selected samples through the Earth-orbit network. Track container occupancy: a returned sample load must fit an available berth and meet ascent and handling ratings. Rotation continues even if no expansion module is delivered.

The actual handover duration, number of cargo sorties, reactor operating zones, crew-transfer geometry and Kestrel waiting endurance remain open. Both crewed lander legs and the later uncrewed descent need propellant and reserves; no empty orbital leg is necessary to exchange the crews.

### 2. Distant science excursion

Heron carries Scout in its compatible carrier and the two Haven explorers to a distant field site beyond practical rover range from Haven. Heron remains at the site; the team deploys Scout, collects regolith samples, maps resources and deploys a long-running geophysical instrument, using background orbital observations to guide or complement the work. They return to Heron and fly back to Haven the same day. Suit consumables, battery energy, site illumination, navigation, communications, ascent propellant, landing effects and recovery must be demonstrated. Haven is temporarily unoccupied during the excursion, an accepted exception to normal continuous occupation. Remote monitoring, unattended operations and safe return arrangements require analysis.

### 3. Local orbital assistance

Wren deploys from Kestrel to inspect and help secure a disabled spacecraft or loose module in the immediate operating area. The task uses a compatible grapple and requires a defined local manoeuvre budget, load, safe approach and casualty arrangement if applicable. It does not assume interorbital towing or long-range rescue.

## Decisions and analysis still required

- Compare candidate lunar orbits and actual surface access, transfer times, Kestrel waiting and Heron ascent/descent energy. Select Earth berth and nuclear operating/service boundaries.
- Define remote monitoring, unattended operations and contingency arrangements during temporary vacancy for two-person excursions.
- Budget the 28-day rotation, direct cargo transfer, propellant, empty Heron return, contingency reserves and background tanker throughput. Define response times and fallback if seven days cannot be met.
- Check starter habitat volume and four-person support against the seven-day contingency. A NASA concept studies two people for about 30 days and four for seven contingency days, but uses a different, larger habitat; it is not evidence that Haven fits. [NASA habitat study](https://ntrs.nasa.gov/citations/20220013669).
- Select a site only after comparing evidence and access; analyse reactor, backup power, radiation protection, landing ejecta and regolith-covered module loads.
- Determine standard container gross mass, delivery and pickup ratings, occupied-module compatibility and detailed interfaces in the subsequent design points.
