# Escaping gravity wells

**Crossroads 2081 · research study · 5 December 2026**

**Creator-confirmed brief:** compare Earth, Moon and Mars; distinguish surface-to-orbit, escape and propulsion after launch; survey demonstrated hardware, unbuilt engineering concepts and speculative physics; assess people/fragile modules separately from rugged bulk cargo. Use an illustrative **1-tonne launched package**, transparent physics and an interactive explorer. Develop a known-physics 2081 shortlist without selecting a launch architecture or changing the fleet.

[Open the physics explorer](prototypes/escaping-gravity-wells.prototype.html) · [Primary-source evidence dossier](escaping-gravity-wells-sources.md)

## 1. Assessment

**There is no single replacement for the chemical rocket. There are several ways to move energy, reaction mass and machinery off the departing vehicle—and several advanced rockets that change the energy source.** Their usefulness depends on where the journey begins and what can survive the launch.

For this setting, the most useful non-chemical-launch study candidate is a **lunar electromagnetic bulk-cargo exporter**, paired with a real receiving and capture system. Earth's atmosphere makes hypersonic surface exits much harder; crew transport imposes a different acceleration and abort problem. In-space electric propulsion is already a useful alternative for patient freight, but it does not supply a surface launch service. These are study conclusions, not adopted vehicle requirements. The lunar recommendation is an inference from the comparison below and the historical [lunar mass-driver transport study](https://ntrs.nasa.gov/citations/19770052951).

A useful comparison is the **complete transport chain**: prepare and package → accelerate or climb → clear the surface and atmosphere → insert or escape → navigate → rendezvous/capture → unload → recover equipment and replenish energy/momentum. A low electricity figure at the launcher answers only one part of that chain.

## 2. Four jobs that must stay separate

- **Surface-to-orbit:** reach an orbit whose path clears the body and, where relevant, the dense atmosphere.
- **Escape:** leave the selected body's gravitationally bound region in the relevant trajectory model. Lunar escape still leaves the payload in Earth's gravitational environment.
- **In-space transfer:** change an existing orbit or travel between bodies; high exhaust velocity can matter more than high instantaneous thrust.
- **Arrival and capture:** match the destination's position and velocity. Hitting a catcher, arriving in a safe orbit and docking with Crossroads are different requirements.

A projectile launched from the surface onto a bound two-body trajectory still has a trajectory intersecting that surface. Reaching orbital altitude, or even briefly attaining a quoted orbital speed, does not establish a safe orbit. A later burn, capture device or continuing support must change the trajectory. Escape speed is a ballistic energy reference; a slowly climbing powered vehicle need not attain that speed instantaneously. These distinctions follow from [JPL's orbital-mechanics reference](https://spsweb.fltops.jpl.nasa.gov/portaldataops/mpg/MPG_Docs/MPG%20Book/Release/Chapter7-OrbitalMechanics.pdf).

## 3. The size of the wells

| Departure body | Surface gravity | Surface escape speed | Environment | Principal implication |
|---|---:|---:|---|---|
| Earth | 9.8 m/s² | 11.2 km/s | Dense air | High surface velocity creates severe heating and drag; infrastructure must address its exit into air. |
| Moon | 1.6 m/s² | 2.4 km/s | Essentially airless | Lower speed and no atmospheric transit make externally accelerated cargo attractive. |
| Mars | 3.7 m/s² | 5.0 km/s | Thin atmosphere | Intermediate speed; atmospheric transit still needs analysis. |

Rounded values from [NASA's planetary fact sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/) and its [definitions](https://nssdc.gsfc.nasa.gov/planetary/factsheet/planetfact_notes.html). The engineering implications are this study's interpretation. Standard Earth gravity, **g₀ = 9.80665 m/s²**, is used for every payload acceleration comparison; “100 g on the Moon” does not mean 100 times lunar gravity.

For gravitational parameter μ and distance r from the centre: circular speed is **√(μ/r)**; escape speed is **√(2μ/r)**. An ideal impulsive escape burn from circular orbit costs **(√2 − 1) times circular speed**, substantially less than launching from the surface. These relations exclude atmosphere and third-body effects. [JPL reference](https://spsweb.fltops.jpl.nasa.gov/portaldataops/mpg/MPG_Docs/MPG%20Book/Release/Chapter7-OrbitalMechanics.pdf).

## 4. Transparent launcher arithmetic

At constant acceleration a from rest, **track length L = v²/(2a)** and **acceleration time t = v/a**. A centrifuge at constant tip speed has **radial acceleration a = v²/R**. Thus, for the same speed and nominal acceleration, its radius is twice the straight-track length. This does not account for rotor stress or spin-up loads.

The launched package's kinetic energy is **K = mv²/2**. The table uses the rounded surface escape speeds above, a **1,000 kg total accelerated package**, and standard Earth g. These are author calculations, not launch-system specifications.

| Body / escape reference | Straight track at 3 g | Straight track at 100 g | Centrifuge radius at 100 g | Package kinetic energy | Electrical input at assumed 70% efficiency |
|---|---:|---:|---:|---:|---:|
| Earth / 11.2 km/s | 2,132 km | 64.0 km | 127.9 km | 62.72 GJ / 17.42 MWh | 24.89 MWh |
| Moon / 2.4 km/s | 97.9 km | 2.94 km | 5.87 km | 2.88 GJ / 0.80 MWh | 1.14 MWh |
| Mars / 5.0 km/s | 424.9 km | 12.75 km | 25.49 km | 12.50 GJ / 3.47 MWh | 4.96 MWh |

At **2 km/s in a 50 m radius**, the radial acceleration is approximately **8,158 g**. This illustrates the central centrifuge trade: a compact fast rotor places enormous loads on its contents. Increasing package mass increases energy and force, not the ideal track length at fixed speed and acceleration.

**3 g is a low-acceleration comparison setting, not a human rating; 100 g is not a blanket cargo qualification.** Acceleration direction, duration, onset, vibration, liquids and internal supports matter. The table omits gravity along the track, atmospheric loss, launch angle, terrain, structural support, carrier return, power conversion outside the assumed efficiency and insertion/capture. A straight 2,132 km accelerator cannot be laid along a spherical Earth's surface without addressing curvature. None of these lengths proves a buildable route.

The lunar case's 1.14 MWh per tonne implies **11.4 MWh/day for ten shots/day**, about **0.48 MW average** over 24 hours, for package acceleration under that efficiency assumption alone. At 100 g, the ideal straight-track acceleration lasts about **2.45 seconds**, implying roughly **1.68 GW average electrical input during the shot** under the same efficiency assumption. Storage discharge power, launcher auxiliaries, mining, refining and capture add separate requirements. Cheap energy per package is not cheap infrastructure or a transport price.

## 5. Centrifuges: SpinLaunch and related rotary launchers

A vacuum centrifuge stores rotational energy and releases a vehicle through a controlled exit. It exchanges onboard first-stage machinery for a large rotor, vacuum system and precise release mechanism.

**Evidence:** SpinLaunch documents suborbital flight tests, including a 2022 flight carrying selected partner components. That demonstrates flight and survival for those tested articles under those test conditions. Its orbital architecture is a proposed velocity boost with additional propulsion; the developer page's old service forecast is not an achieved milestone. [SpinLaunch Test 10](https://www.youtube.com/watch?v=M_50TM3OeEw), [orbital-system description](https://project-spinlaunch.webflow.io/orbital).

**Assessment:** potentially useful for qualified rugged payloads; a poor starting point for people or furnished habitat containers. On Earth, the projectile must survive a high-speed atmospheric exit. On the Moon, release accuracy, rotor integrity and payload loads remain even without air. Centrifuges are worth comparing with linear launchers, rather than assuming a smaller site means an easier machine. No orbital-service capability was established by the sources reviewed.

## 6. Magnetic catapults: mass drivers, coilguns, railguns and StarTram

A **mass driver** accelerates a package electromagnetically, potentially in a reusable carrier. A railgun uses a rail/armature electrical path; coil-driven systems use sequenced magnetic fields. These distinctions change wear and switching problems, not the need to control departure and arrival. NASA's historical [electromagnetic-launch study](https://www.nss.org/settlement/nasa/spaceresvol2/electromag.html) examines several arrangements.

**Lunar mass driver:** the original Moon-to-L5 proposal includes trajectories and a catcher. A later study investigates roughly lunar-escape-speed packet launch. These are unbuilt transport architectures with a substantial analytical history. A present-day magnetic launcher experiment is evidence for acceleration hardware, not proof of lunar industrial export. [1977 transport paper](https://ntrs.nasa.gov/citations/19770052951), [A Lunar Mass Transportation System](https://ntrs.nasa.gov/api/citations/19910073677/downloads/19910073677.pdf).

**StarTram:** its authors propose an evacuated electromagnetic track, a high or elevated exit and very high launch speed. Their 2010 Gen-1 example still includes about **0.5 km/s of rocket insertion**. Gen-2's elevated passenger exit adds another major infrastructure challenge. The vacuum tube solves the acceleration environment inside the tube; its exit into air remains decisive. Historical construction dates and prices are proposal assumptions. [Authors' paper](https://maglaunch.com/upload/StarTram2010.pdf).

**2081 inference:** prioritize a small-package lunar exporter before imagining an Earth passenger catapult. A mature system could export oxygen, feedstock or standardized material packets, but each cargo needs containment, trajectory dispersion control and an arrival architecture. Exported material does not automatically reach the LEO yard: Earth approach, capture energy, orbital plane and final delivery require a separate mission design.

## 7. Guns and light-gas launchers

Guns replace a long powered track with a short, extremely demanding acceleration event. NASA's two-stage light-gas guns provide real hypervelocity test capability; they shoot projectiles into test chambers. SHARP was investigated for eventual launch applications. Neither establishes intact tonne-class orbital delivery. [NASA facility description](https://www.nasa.gov/centers-and-facilities/white-sands/two-stage-light-gas-guns/), [LLNL institutional report](https://digital.library.unt.edu/ark:/67531/metadc1279919/).

For rugged pellets, launcher simplicity may justify studying the loads. For people, electronics assemblies, propellant tanks and modules, survivability is a major discriminator. High muzzle speed still leaves atmosphere, guidance and insertion unresolved.

## 8. Elevators, skyhooks and momentum exchange

| Architecture | What supplies the lift or velocity? | Evidence and dominant unresolved issue |
|---|---|---|
| Earth space elevator | Powered climber on a tensioned tether extending through geostationary altitude; rotational energy and power enter the transport budget | NIAC engineering concept. Full-scale tether material, manufacture, defects, debris survival, deployment and dynamics remain unresolved. |
| Lunar elevator | Long tether balanced around Earth–Moon L1 or L2, with powered climbers | NIAC concept with less severe material demands; deployment, lifetime, control and links to mines and destination orbits remain unproven. |
| Momentum-exchange tether / rotating skyhook | Capture and release exchange payload momentum with tether rotation/orbit | Tethers have flight heritage; repeated transport-scale captures and reboost are a further system. |

Sources: [Edwards Earth-elevator study](https://www.niac.usra.edu/studies/472Edwards.html), [Pearson lunar-elevator report](https://www.niac.usra.edu/files/studies/final_report/1032Pearson.pdf), [NASA tether transportation study](https://ntrs.nasa.gov/api/citations/19980151073/downloads/19980151073.pdf).

A skyhook's lower tip may reduce the launcher's required speed; it does not guarantee that an aircraft can simply fly up and dock. Capture geometry and timing are central. Each payload changes the tether's angular momentum and orbit; reboost or balanced returning traffic is needed. Electrodynamic reboost depends on the local magnetic/plasma environment and is not universally available.

A lunar elevator is **not a scaled-down Earth geostationary elevator**. Its L1/L2 geometry connects different places and trajectories. Neither elevator's anchor location automatically serves a polar mining base. For 2081, lunar elevators and momentum exchange are useful alternatives to study after specifying routes, traffic and construction capability.

## 9. Launch loops, orbital rings and other supported tracks

A **launch loop** uses a fast moving rotor to support elevated transport infrastructure. An **orbital ring** uses orbiting moving mass with electromagnetic support points and potentially hanging access cables. Both shift the problem from a departing rocket to continuously operating, enormous machinery. Their original papers are system proposals, not demonstrations. [Lofstrom's launch-loop paper](https://www.orionsarm.com/fm_store/launchloop.pdf), [Birch's orbital-ring paper](https://nss.org/wp-content/uploads/Orbital-Rings.pdf).

A cable ride to altitude still requires an orbital-velocity solution. Startup, power interruption, active control, maintenance and stored-energy failure behavior are integral, not late additions. These are compelling mature-civilization designs for a broad survey, but this study has no evidence establishing a 2081 construction path for the Crossroads network.

Space fountains and other actively supported towers belong to this same broad infrastructure family: supporting weight continuously is itself an energy, control and failure-management problem. No separate performance rating is assigned here without a specific sourced architecture.

## 10. Beamed launch and atmospheric assistance

**Laser or microwave thermal propulsion:** a remote source heats air or carried propellant to generate thrust. It moves the energy source off the vehicle but can still require reaction mass. Lightcraft experiments demonstrated small vehicles; microwave-thermal work includes thruster experiments and launch analysis. Beam tracking, atmospheric transmission, absorber temperature, weather and sustained vehicle performance separate these from orbital services. [Lightcraft experimental account](https://www.jstage.jst.go.jp/article/lsj/34/6/34_423/_article/-char/en), [Parkin's microwave-thermal thesis](https://thesis.caltech.edu/2405/).

**Photon-pressure beaming** is different: momentum comes directly from photons. Even perfect reflection gives **F = 2P/c**: an intercepted **1 GW** beam supplies only **6.67 N**, far below a tonne's Earth weight. Beamed ultralight probes do not demonstrate tonne-class surface launch. [Starshot developer concept](https://breakthroughinitiatives.org/concept/3).

**Air launch, balloons, ramjets and SABRE-like combined cycles:** altitude and atmospheric oxygen can reduce part of a rocket's burden; orbital speed still has to be supplied. SABRE remains partly chemical rocket propulsion, and an ESA-reported Mach-5-equivalent precooler test was a component test, not an integrated Mach 5 flight. Oxygen-consuming engines do not transfer directly to the Moon or the CO₂-dominated Martian atmosphere. [ESA precooler report](https://www.esa.int/Enabling_Support/Space_Engineering_Technology/Air-breathing_engine_precooler_achieves_record-breaking_Mach_5_performance).

## 11. Exotic engines: real physics, very different readiness

“Alternative to chemical propulsion” does not necessarily mean “non-rocket.” Nuclear thermal, fusion and antimatter engines are rockets when they expel reaction mass; the [rocket equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ideal-rocket-equation/) still applies.

| Method | What changes? | Evidence tier / useful job |
|---|---|---|
| Nuclear thermal | Fission heats propellant directly | Significant Rover/NERVA ground-test heritage; suited to studying high-thrust in-space stages. Surface use adds major contamination and operating constraints. |
| Nuclear electric | Reactor powers electric thrusters | Separately established reactor and electric-thruster principles; integrated vehicle power, heat rejection and mass must close. Patient in-space freight, not a drop-in surface launcher. |
| Ion / Hall / plasma | Electrical energy accelerates expelled material | Operational electric-propulsion heritage; high exhaust velocity generally trades against thrust for available power. A plasma label alone does not establish a new performance class. |
| Nuclear pulse / Orion | Repeated external pulses push a vehicle | Known nuclear physics and historical engineering studies; no qualified full transport vehicle. Surface operation brings severe fallout and radiation problems. |
| Fusion | Fusion energy couples into exhaust | Advanced engine concepts; a useful integrated spacecraft engine has not been established by the cited study. Fuel reaction, repetition rate, shielding, nozzle and vehicle mass all matter. |
| Antimatter / catalysed concepts | Annihilation supplies energy or triggers other reactions | Underlying particle physics established; propulsion-scale production, storage and coupling unresolved. |
| Solar sail | Sunlight transfers momentum | Flight heritage; useful only where illumination and trajectory permit, with very low acceleration. |
| Electric / magnetic sails | External plasma or fields exchange momentum | Distinct concepts with different evidence; do not inherit solar-sail maturity. Require a suitable environment and large effective interaction area. |

Primary references: [NASA nuclear thermal stage study](https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/20140008777.pdf), [NASA nuclear thermal/electric distinction](https://www.nasa.gov/space-technology-mission-directorate/tdm/space-nuclear-propulsion/), [JPL Deep Space 1 ion propulsion](https://www.jpl.nasa.gov/nmp/ds1/tech/sep.html), [NASA nuclear-pulse review](https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/20000096503.pdf), [NASA Fusion Driven Rocket concept](https://www.nasa.gov/general/the-fusion-driven-rocket-nuclear-propulsion-through-direct-conversion-of-fusion-energy/), [CERN antimatter explanation](https://home.web.cern.ch/science/physics/antimatter/), [NASA in-space propulsion survey](https://www.nasa.gov/smallsat-institute/sst-soa/in-space_propulsion/).

For an ideal electrically accelerated exhaust, **F ≈ 2ηP/vₑ**. At an assumed 1 MW input, 60% efficiency and 30 km/s exhaust speed, thrust is only **40 N**—well below the weight of a tonne on any of the three bodies. This is an author example explaining why an efficient orbital freight engine can be a poor liftoff engine. Low thrust can slowly raise an orbit once the vehicle is already in free fall.

## 12. Speculative physics: include, but do not promote to capability

**Reactionless drives, EMDrive and inertia/gravity manipulation:** no verified useful propulsion capability is established here. Improved EMDrive measurements reported no anomalous thrust and investigated false positives. Sails and tethers are different because their external momentum exchange can be identified. [Tajmar, Neunzig and Weikert's measurements](https://link.springer.com/article/10.1007/s12567-021-00385-1).

**Warp metrics and traversable-wormhole shortcuts:** mathematical spacetime models are not manufactured engines. A metric must still have a physically realizable source, formation/control mechanism and acceptable energy conditions; the existence of equations does not establish any of these. Warp energy-condition analyses underline that boundary. These concepts belong to speculative discussion and conflict with treating the setting's known-physics constraint as an engineering promise. [Santiago, Schuster and Visser on warp metrics](https://arxiv.org/abs/2105.03079), [Morris, Thorne and Yurtsever on wormholes](https://authors.library.caltech.edu/records/m644f-tbz27).

This category differs from fusion or antimatter propulsion: their energy-releasing physics is observed, while an integrated engine remains unproven. Evidence tiers refer to **the claimed transport system**, not the most impressive experiment sharing one word in its name.

## 13. Provisional 2081 shortlist

| Job | First comparison to develop | Alternative worth retaining | Main gate |
|---|---|---|---|
| Earth crew and fragile modules | Chemical launch baseline, including reusable architectures | Launch assistance, beamed thermal or future tether assistance | Full ascent, survivable loads, abort and insertion; no new system selected |
| Earth rugged cargo | Chemical baseline versus magnetic/rotary assist | Elevated electromagnetic architectures | Atmospheric exit, hardware lifetime, upper stage and sustained throughput |
| Moon bulk material export | Linear electromagnetic launcher plus capture chain | Centrifuge, lunar elevator or rotating tether | Mines → packaging → launch → safe destination delivery, including failed shots |
| Moon people and finished modules | Controlled-thrust vehicle baseline | Low-acceleration track/elevator route | Gentle acceleration implies large infrastructure; also provide landing and return |
| Mars surface departure | Chemical baseline versus electromagnetic assistance | Longer-term elevator/tether architecture | Atmospheric transit, power, site, destination geometry and bootstrap mass |
| Earth–Moon industrial freight after launch | Electric versus chemical/nuclear-thermal transfer | Beamed energy and momentum exchange | Time, total power/thermal mass, capture and route-specific mission budgets |

These are **author recommendations for further study**, not a forecast of technology deployment by 2081. Electricity, specific impulse and launch speed alone cannot rank system economics. The freight mix and yearly demand determine whether expensive infrastructure can justify itself.

For the toyline, a lunar cargo accelerator could create a distinct industrial site: packet preparation, a carrier loading station, launch track, power/storage equipment and a receiving tug. That is a creative implication, not a Wave 1 addition. People and finished containers can continue to use separate vehicles while bulk material follows a different route.

## 14. Explorer, decision tree and next work

The [single-file explorer](prototypes/escaping-gravity-wells.prototype.html) exposes body, speed reference, acceleration, package mass, assumed efficiency, track length and payload class. Free play and guided comparisons show **Moon → Earth**, **cargo → people**, and **the orbit trap**. Its radius and track results are kinematic bounds; it does not size tethers, elevators, active structures, thermal protection or engines. The “200 km circular speed” option deliberately shows a reference speed, not an orbit-delivery calculation.

**Prototype status:** throwaway, no persistence, verdict pending creator review. Once it answers its question, capture the verdict and preserve the prototype on a throwaway branch with a pointer from the implementation record. No validated launch decision exists yet, so no prototype result is promoted into the fleet designs.

**Settled research tree:** three departure bodies → four separate transport jobs; broad concept survey → evidence tiers; two payload classes → transparent package-level physics; deliverables → cited study and explorer linked from Studies. The creator confirmed this entire research brief on 5 December 2026.

**Future architecture tree:** choose a cargo route and annual demand → define package and allowable loads → select launch/transfer/capture candidates → size power, storage and construction deliveries → assess maintenance, recovery and failed-shot handling → compare complete service economics. These are future design choices, not hidden assumptions needed to read this survey.

The next useful numerical case is **a lunar mine delivering standardized material packets to a specified Earth–Moon receiving orbit**, compared against the same material carried by conventional vehicles. Specify throughput, package fraction, destination, dispersion, catcher loads and catcher reboost before attempting a cost ranking. Export to an Earth–Moon collection site and final delivery to Crossroads in LEO should be separate mission legs.

## 15. Evidence and limits

The [evidence dossier](escaping-gravity-wells-sources.md) retains additional primary sources and cautions. Evidence categories used here are: **operational transport heritage**, **component/suborbital/ground demonstration**, **unbuilt engineering concept using established physics**, and **speculative or unsupported propulsion physics**. A proposal may contain components in several categories.

Historical source dates are preserved; an old projected service date is not a current achievement. No operational orbital launch service was verified here for centrifugal launch, StarTram, launch loops, orbital rings or space elevators. This describes the evidence reviewed, rather than claiming an exhaustive search has proved their absence. No present-day commercial, regulatory or cost claims are needed for the 2081 comparisons.
