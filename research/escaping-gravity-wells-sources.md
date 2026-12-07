# Escaping gravity wells — primary-source evidence dossier

Research snapshot: **5 December 2026**. Supporting evidence for a new Crossroads 2081 study, not a choice of fleet propulsion or an accepted change to the setting. Earth, Moon and Mars are comparison environments. Sources below distinguish demonstrated hardware from proposed integrated systems. Historical schedules and cost estimates remain historical author claims.

## Physics that the comparison must preserve

**Surface launch**, **orbital insertion**, **escape**, and **in-space transfer** are separate jobs. A ballistic shot can reach space and still return to the surface. In an ideal two-body model, an unpowered trajectory launched at a surface point passes through that point again unless it escapes or encounters something; a bound orbit with safe periapsis normally requires a later impulse, a catcher, or continuous infrastructure. Escape from the Moon does not imply escape from Earth or arrival at a useful destination. [JPL orbital mechanics manual, chapter 7](https://spsweb.fltops.jpl.nasa.gov/portaldataops/mpg/MPG_Docs/MPG%20Book/Release/Chapter7-OrbitalMechanics.pdf).

Useful ideal relations, with μ the body's gravitational parameter and r distance from its centre:

- Circular speed: `v_c = sqrt(μ/r)`.
- Local escape speed: `v_e = sqrt(2μ/r)`.
- Specific orbital energy: `ε = v²/2 − μ/r`; escape in this model requires ε ≥ 0.
- A prograde impulsive escape burn from circular orbit costs `(sqrt(2)−1)v_c`, rather than the full local escape speed. Low-thrust spirals do not follow this impulsive budget.

Escape velocity is a local ballistic energy condition, not a speed that every powered vehicle must instantaneously attain during a slow climb. [JPL manual](https://spsweb.fltops.jpl.nasa.gov/portaldataops/mpg/MPG%20Book/Release/Chapter7-OrbitalMechanics.pdf).

| Body | Approximate surface gravity | Surface escape speed | Launch environment |
|---|---:|---:|---|
| Earth | 9.8 m/s² | 11.2 km/s | Dense atmosphere; strong heating/drag penalty for very fast low-altitude exit |
| Moon | 1.6 m/s² | 2.4 km/s | Negligible atmosphere; low speed makes electromagnetic material export especially interesting |
| Mars | 3.7 m/s² | 5.0 km/s | Thin atmosphere, still requiring an aerodynamic/thermal model |

Numerical values: [NASA planetary fact sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/), [definition of escape velocity](https://nssdc.gsfc.nasa.gov/planetary/factsheet/planetfact_notes.html). The launch implications are author inference from these conditions, not NASA vehicle endorsements. More precise Mars values are 3.73 m/s² mean gravity and 5.03 km/s escape speed. [Mars fact sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html).

For externally accelerated payloads, elementary constant-acceleration kinematics gives `L = v²/(2a)` and `t = v/a`; kinetic energy is `E = mv²/2`. For centrifuges `a = v²/R`. These are **illustrative screening calculations**, excluding gravity along the track, drag, curvature, jerk, launcher carriage mass, losses and infrastructure. “g” in payload examples should mean standard Earth gravity, 9.80665 m/s², on every body.

At 2.4 km/s and 100 g, a straight accelerator needs about 2.94 km; at 3 g it needs 97.9 km. A 1 t accelerated package at that speed carries 2.88 GJ, or 0.80 MWh, of kinetic energy. At 8 km/s these become 32.6 km, 1,088 km and 32 GJ/8.89 MWh respectively. A 50 m centrifuge radius at 2 km/s produces about 8,158 g. A payload's mass does not alter these ideal acceleration lengths; it changes energy and structural forces. Three g is a comparison setting, **not human-rating approval**.

Rocket alternatives also need proper labels. Nuclear thermal, fusion and antimatter engines remain rockets if they expel reaction mass. The ideal rocket equation is `Δv = g₀ Isp ln(m₀/mf)`; external launch infrastructure can reduce the onboard Δv obligation but does not erase the remaining mission. [NASA Glenn ideal rocket equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ideal-rocket-equation/).

## Mechanical and electromagnetic launch

### Centrifuge / SpinLaunch

SpinLaunch's own **Flight Test 8**, dated 22 April 2022, describes a 3 m vehicle released at more than 1,000 mph. **Flight Test 10**, 27 September 2022, carried partner payloads from NASA, Airbus US, Cornell and Outpost; the company reports recovery after prior high-g qualification. These are first-party suborbital demonstrations and selected-component survival evidence. They do not prove universal satellite compatibility, a crew-capable launcher, or orbital delivery. [Company Test 8 record](https://www.youtube.com/watch?v=qEVD9k2GLXk), [company Test 10 record](https://www.youtube.com/watch?v=M_50TM3OeEw).

A preserved company orbital-system page describes a velocity boost and reduced fuel use, with an old planned 2025 service date. Treat its multipliers as developer projections and its schedule as stale, not achievements. The architecture is a launch assist: orbital insertion and additional velocity remain necessary. [Company orbital overview](https://project-spinlaunch.webflow.io/orbital).

The centrifuge's compact footprint is purchased with extreme radial acceleration and rotor/release engineering. Fragile assemblies, liquids, pressure vessels and crew require separate qualification. The Moon removes atmosphere but does not remove acceleration or release loads. This paragraph is engineering inference from the kinematics, not a measured SpinLaunch rating.

### Mass driver, coilgun, railgun and StarTram

The 1977 Heppenheimer paper describes a magnetically levitated tracked launcher, precision Moon-to-L5 trajectories and a receiving catcher. Thus the original architecture studied the **destination and capture system**, not merely departure speed. [NTRS abstract and bibliographic record](https://ntrs.nasa.gov/citations/19770052951). A later lunar transportation report targets roughly 2,400 m/s packet launch. [A Lunar Mass Transportation System](https://ntrs.nasa.gov/api/citations/19910073677/downloads/19910073677.pdf).

NASA's historical space-resource study discusses linear accelerators, levitated reusable buckets, and a lunar quenchgun concept launching oxygen tanks toward 100 km lunar orbit. These are engineering studies; their payload and economic assumptions are not operational ratings. Railguns use conductive rail/armature current paths; coil-driven systems avoid that particular sliding electrical contact. Both still face switching, thermal, structural and trajectory-control constraints. [NASA Space Resources, electromagnetic launch chapter, preserved copy](https://www.nss.org/settlement/nasa/spaceresvol2/electromag.html).

**StarTram:** Powell, Maise and Rather's 2010 proposal accelerates vehicles to ≥8 km/s in evacuated tunnels. Its Gen-1 reference uses a 100 km tunnel, high-terrain exit and a **~0.5 km/s rocket insertion burn**. Gen-2 proposes a magnetically supported elevated exit for lower-acceleration passenger transport. These are author calculations, not a built launcher. An evacuated tube does not solve atmosphere at the exit; the proposal's window and heating assumptions are critical. Historical cost, throughput and 2020 operation claims should not be carried forward as verified facts. [Authors' 2010 paper](https://maglaunch.com/upload/StarTram2010.pdf).

### Guns and light-gas launchers

NASA operates two-stage light-gas guns for hypervelocity impact testing: compressed light gas accelerates a sabot/projectile into an evacuated target chamber. This demonstrates high-speed projectiles, not space transportation or intact human-scale payloads. [NASA White Sands facility description](https://www.nasa.gov/centers-and-facilities/white-sands/two-stage-light-gas-guns/). LLNL's SHARP was explicitly investigated as a step toward launch; it remains a distinct engineering proposal from a successful orbital system. [LLNL Energy & Technology Review, July 1993, institutional report archive](https://digital.library.unt.edu/ark:/67531/metadc1279919/).

## Tethers and dynamically supported infrastructure

| Concept | Primary evidence | What remains to establish |
|---|---|---|
| Earth space elevator | Edwards' NIAC study investigates a rotating tether through geostationary altitude. [NIAC study record](https://www.niac.usra.edu/studies/472Edwards.html) | Continuous tether strength per density, manufacture, defects, debris survival, deployment, climber power and dynamic control at full scale. A short climber or exceptional small material sample is not an Earth elevator. |
| Lunar space elevator | Pearson et al.'s 2005 Phase I report proposes a tether balanced about Earth–Moon L1 or L2 using existing high-strength composites, plus climbers and transfer vehicles. [Original report](https://www.niac.usra.edu/files/studies/final_report/1032Pearson.pdf) | Extremely long tether manufacture, deployment, lifetime and autonomous control. Easier material demands do not mean a completed engineering system. Polar mines also need transport to the anchor. |
| Momentum-exchange tether / skyhook / rotovator | NASA describes tether deployment and electrodynamic flight heritage. [Affordable In-Space Transportation](https://ntrs.nasa.gov/api/citations/19980151073/downloads/19980151073.pdf) | Repeated high-speed payload capture/release at useful scale, survivable tether, collision control and reboost. Payload momentum comes from the tether's spin/orbit; it must be restored by propulsion, electrodynamic interaction where available, or appropriately balanced traffic. |
| Launch loop | Lofstrom's 2009 paper proposes a fast moving rotor supporting a high-altitude acceleration track. [Author paper, preserved copy](https://www.orionsarm.com/fm_store/launchloop.pdf) | Full dynamic support, startup, control, rotor containment, energy management and failure behavior. A magnetic accelerator demonstration does not demonstrate the supported loop. |
| Orbital ring | Birch's 1982 paper proposes orbiting mass and electromagnetic stationary support points with hanging access cables. [Original JBIS paper, preserved copy](https://nss.org/wp-content/uploads/Orbital-Rings.pdf) | Global construction, continuous operation, control, repairs and failure containment. Ascending a cable provides access to altitude; an orbital-speed injection mechanism is still part of the transport architecture. |

Lunar elevators should not be illustrated as a miniature Earth geostationary elevator. Their balancing environment and trajectory connections are different. “Skyhook” is historically overloaded; define whether the study means a rotating momentum-exchange tether or a stationary support riding an orbital ring. These are terminology recommendations, not new accepted glossary entries.

## Beamed energy and atmospheric alternatives

**Laser thermal / Lightcraft:** beam energy heats air or onboard propellant to create thrust; this differs from photon-pressure sails. NASA's historical overview documents a laser-powered Lightcraft reaching 125 ft with a 10 kW laser. A separately published author account reports a 50.6 g, 12.2 cm vehicle reaching 71 m in October 2000. Neither is an orbital launch. [NASA advanced propulsion overview](https://ntrs.nasa.gov/api/citations/20010088172/downloads/20010088172.pdf), [Myrabo's experimental history](https://www.jstage.jst.go.jp/article/lsj/34/6/34_423/_article/-char/en).

**Microwave thermal:** Parkin's thesis combines thruster experiments with a proposed launch architecture; the NASA-hosted later paper documents the research and millimetre-wave launch program. Central uncertainties include beam generation and tracking, atmospheric propagation/weather, absorber temperature, propellant storage and integrated flight performance. [Caltech thesis](https://thesis.caltech.edu/2405/), [Microwave Thermal Propulsion paper](https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/20170009162.pdf).

**Air launch / airbreathing:** starting from an aircraft offers altitude and some speed, but does not supply most orbital velocity. SABRE proposes airbreathing operation followed by rocket operation, so it remains chemical propulsion while reducing carried oxidizer during atmospheric flight. ESA reports a precooler test under Mach-5-equivalent conditions; that was a heat-exchanger test, not a Mach 5 flight or integrated orbital engine demonstration. [ESA test account](https://www.esa.int/Enabling_Support/Space_Engineering_Technology/Air-breathing_engine_precooler_achieves_record-breaking_Mach_5_performance), [UK Space Agency 2022 program evaluation](https://www.gov.uk/government/publications/synergetic-air-breathing-rocket-engine-sabre-programme-evaluation-report-2022/synergetic-air-breathing-rocket-engine-sabre-programme-evaluation-report-2022). Oxygen-consuming airbreathing cycles are not directly portable to the Moon or CO₂-dominated Martian atmosphere.

## Alternative onboard propulsion and the speculative boundary

| Method | Evidence and appropriate interpretation |
|---|---|
| Nuclear thermal rocket | Fission heats propellant directly. Rover/NERVA produced substantial ground-test heritage; NASA's later stage work discusses >900 s potential. Ground testing establishes a stronger basis than a paper engine but is not a flown modern stage. High thrust makes it different from nuclear electric propulsion. [NASA Nuclear Cryogenic Propulsion Stage paper](https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/20140008777.pdf) |
| Nuclear pulse / Orion | External pulses couple energy/momentum to a pusher arrangement. NASA's historical review documents the studies and later variants. Known nuclear physics does not establish a qualified full vehicle, and surface operation introduces fallout and radiological constraints. [Schmidt, Bonometti & Morton, 2000](https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/20000096503.pdf) |
| Electric propulsion: ion, Hall, plasma variants | High exhaust velocity trades against thrust and power-system mass; ideal jet power gives `F ≈ 2ηP/v_e`. A system with thrust below local weight cannot lift itself vertically from rest; it can still accumulate large Δv in orbit. [JPL Deep Space 1 ion propulsion](https://www.jpl.nasa.gov/nmp/ds1/tech/sep.html). These are in-space transport options, not interchangeable Earth launch engines. |
| Solar / electric / magnetic sails | Momentum is exchanged with sunlight, plasma or fields. Solar sailing has flight heritage; electric-sail and magnetic-sail proposals have different maturity and environmental dependencies. The umbrella is not evidence that every sail variant works at transport scale. [NASA in-space propulsion survey](https://www.nasa.gov/smallsat-institute/sst-soa/in-space_propulsion/) |
| Laser photon sail | A remote beam transfers momentum to a sail. Starshot's own concept discusses ultralight probes and potentially ~100 GW beam arrays, a conceptual scale very different from tonne-class cargo. This source is not proof of present program status or a practical surface launcher. [Developer concept](https://breakthroughinitiatives.org/concept/3). Perfect reflection gives `F=2P/c`: even an ideal 1 GW intercepted beam gives only ~6.67 N. |
| Fusion rocket | Fusion energy is real; a flight engine's ignition, repetition, net useful exhaust, shielding and mass remain separate achievements. NASA's NIAC Fusion Driven Rocket study proposes direct coupling into propellant to limit electric conversion and radiator burdens. It is an advanced concept, not a demonstrated integrated fusion spacecraft. [NIAC report overview](https://www.nasa.gov/general/the-fusion-driven-rocket-nuclear-propulsion-through-direct-conversion-of-fusion-energy/) |
| Antimatter / antimatter-catalysed propulsion | Annihilation is established physics; affordable fuel production, bulk storage and useful energy/momentum coupling are unresolved. CERN's own production figures illustrate the gap between particle experiments and propulsion quantities. [CERN antimatter explanation](https://home.web.cern.ch/science/physics/antimatter/). NASA's positron concept is a study, not a qualified engine. [NIAC concept](https://www.nasa.gov/general/radioisotope-positron-propulsion/) |
| Reactionless cavity drives | Evidence does not justify a working drive. Tajmar, Neunzig and Weikert found no anomalous EMDrive thrust in improved measurements and identified false-positive mechanisms. Do not equate this category with sails/tethers that have an external momentum exchange. [Authors' peer-reviewed paper](https://link.springer.com/article/10.1007/s12567-021-00385-1) |
| Warp / engineered gravity | Mathematical spacetime proposals do not establish a propulsion mechanism, manufacturable stress-energy distribution, controllable bubble or experimental vehicle. Energy-condition problems persist in analyses; these belong in a speculative-physics appendix, not a known-physics 2081 capability table. [Santiago, Schuster & Visser, Generic warp drives violate the null energy condition](https://arxiv.org/abs/2105.03079) |

## Research limits and useful next checks

This dossier deliberately gives no universal cost-per-kilogram ranking. Electricity cost is only one part of an installed transport service; utilization, carriage/packaging, site, maintenance, recovery, capture and orbit matching can reverse the result. No verified current operational orbital launch service was established here for centrifugal launch, StarTram, launch loops, orbital rings or space elevators. That is a limit of the evidence gathered, not an exhaustive registry search proving a negative.

For any shortlisted 2081 scenario, specify: body/site; cargo or crew; accelerated package mass rather than payload alone; acceleration duration and direction; departure trajectory; destination and capture; net throughput; power and storage; installed mass and construction route; maintenance and failure recovery. A one-way high-g lunar ore exporter and a crew return system are different products even when both depart the same gravity well.
