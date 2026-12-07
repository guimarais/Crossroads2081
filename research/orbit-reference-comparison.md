# Earth–Moon orbit reference comparison

**Research and calculation snapshot: 5 December 2026.** This is a preliminary physics screen for the [agreed mission](../docs/mission-architecture.md), not a trajectory solution, orbit selection or proof of year-round access. The two Earth and two lunar orbit candidates below are study inputs. A common time-of-flight, spacecraft and mission has not yet been solved for all four combinations.

## Study boundary

Crossroads is the normal Earth assembly and departure location; evaluate any transfer to a nuclear operating location separately. Compare 400 km circular Earth orbits at 28.5° and 51.6° inclination with lunar staging in near-polar low lunar orbit (LLO) or a southern-family near-rectilinear halo orbit (NRHO). Use a south-polar surface destination, without claiming a selected site. The desired outward trip is under three days and the ceiling is five days, measured from departure from the Earth operating orbit through capture at the lunar rendezvous orbit. Report waiting and return separately. Nuclear safety is a hard constraint; compare shut-down direct berthing with separated service, determine burn locations through radiation and plume analysis, and include manoeuvring propellant and return propellant. Kestrel waits during Heron sorties; no permanent lunar orbital base or lunar refuelling of Kestrel is assumed.

The reference cargo cases use two people aboard Kestrel and four cargo containers delivered in total, with 3 t and 5 t gross per container as separate illustrative load cases, not established ratings. Heron fuel and hardware occupy capacity and are Earth-supplied by Kestrel. Account for four containers across as many visits as the selected configuration requires; two-, four- and larger-position configurations are to be tested. Compare four Heron deliveries with three Heron deliveries plus one single-use cargo landing, counting the landing stage. Crew rotation and initial Heron assembly are separate cases. See the [mission architecture](../docs/mission-architecture.md) for all assumptions and uncertainties.

## Earth-orbit comparison

| Study case | What it supplies for comparison | Unresolved consequences |
|---|---|---|
| 400 km, 28.5° | Lower-inclination case near Cape Canaveral's latitude; compare launch access from actual sites. | Other launch latitudes and corridors may incur costs or need alternative launch/transfer arrangements. Lunar departure depends on date and the *whole orbital plane*, not inclination alone. |
| 400 km, 51.6° | ISS-like reference with established station operations and multiple historical launch providers. | The ISS's access rationale is not a lunar-transfer optimum. Station launch availability, performance, lunar departure windows and energy must be evaluated for the assumed sites and vehicles. |

Both 400 km cases experience drag and require reboost; solar activity, attitude, area-to-mass ratio and station geometry determine the amount. Changing altitude alters drag, debris exposure, launch energy and departure conditions. Neither case establishes a suitable reactor disposal orbit. NASA explains inclination and launch-site latitude in its [Earth orbit guide](https://science.nasa.gov/earth/earth-observatory/catalog-of-earth-satellite-orbits/) and station orbital variation in its [ISS orbit tutorial](https://eol.jsc.nasa.gov/Tools/orbitTutorial.htm).

**A reproducible orientation check, not a window calculation:** In a circular point-mass orbit with first-order Earth J2 nodal precession, taking Earth radius 6,378.137 km, μ = 398,600.4418 km³/s², J2 = 0.00108263 and radius 6,778.137 km, the period is approximately **92.56 min** for either case. The inertial ascending-node drift `−(3/2) J2 n (R/a)² cos(i)` is approximately **−7.08°/day at 28.5°** and **−5.00°/day at 51.6°**. These averaged estimates are illustrative: they omit other perturbations and do not establish departure opportunities, transfer cost or launch windows. Relative orientation to the Moon and a specified departure trajectory, not the precession rate in isolation, determines access.

## Lunar-orbit comparison

| Issue | Near-polar 100 km circular LLO study case | Southern-family NRHO study case |
|---|---|---|
| Surface flights | Close to the surface; expect shorter and generally lower-energy surface access than NRHO, subject to alignment, site and trajectory. | A lander must travel farther in lunar space; transfer timing and additional propellant are potentially significant on each repeated sortie. A particular NRHO-to-LLO transfer must not be blindly added to a direct landing. |
| Earth access | Lunar capture/escape and parking-plane access demand explicit budgets; NASA rates polar LLO Earth access expensive in its Artemis comparison. | NASA rates the reference NRHO's Earth access more favourably within its architecture; that does not prove a specific ≤5-day Kestrel trajectory. |
| Waiting and support | Lunar gravity is nonuniform, and orbit maintenance, eclipses and Earth/site visibility must be calculated for the chosen orbit and wait. | NASA's reference NRHO has a roughly 6.5-day period and comparatively low stationkeeping; communications and eclipse performance depend on the exact orbit and geometry. No orbital station is implied. |
| Repeated deliveries | Surface-flight savings can compound with the number of Heron sorties, while Kestrel pays for lunar access and wait. | Potential savings for Kestrel must be weighed against each lander or disposable stage flight and their added wet mass carried from Earth. |

NASA's [Artemis orbit comparison](https://www.nasa.gov/wp-content/uploads/2023/10/acr22-wp-why-nrho-the-artemis-orbit.pdf) supports the qualitative trade and cites around 10 m/s per year of stationkeeping for its chosen NRHO, not for every halo orbit. Artemis has its own vehicles and objectives; its orbit preference is not automatically applicable to Kestrel. A particular NASA [site-access study](https://ntrs.nasa.gov/api/citations/20200002920/downloads/20200002920.pdf) examines NRHO-to-LLO transfers with specific geometry and durations; its figures are not a universal allowance for Kestrel or Heron.

For an independent two-body scale check, μ Moon = 4,902.8 km³/s² and mean radius 1,737.4 km yield a **117.8-minute period** and **1.634 km/s circular speed** at 100 km altitude. This ignores lunar gravity harmonics, Earth and Sun perturbations, and does not prove the orbit is stable. NASA's broad overview calls the period roughly 90 minutes, which is inconsistent with a 100 km circular orbit using these parameters; this document uses the explicitly reproducible two-body calculation instead. NASA's [Moon facts](https://science.nasa.gov/moon/facts/) provide the lunar size context. Orbital speed is not descent Δv: lunar descent, ascent, loiter, reserves and site access need their own trajectory model.

## Nuclear propulsion and time

Hydrogen and ammonia nuclear-thermal concepts, chemical propulsion and other credible alternatives are to be compared on the *same* geometry, payload, time limits, dry masses, reserves and return case. Nuclear propulsion's specific impulse and thrust are separate inputs: stronger thrust can shorten burns, but neither a chosen thrust nor high specific impulse alone proves a fast transfer, safe station operation or low total mass. Include engine/reactor, tanks, structural mass, crew and station shielding, burn duration, shutdown, restart, cool-down and disposal. See [NASA nuclear thermal fundamentals](https://ntrs.nasa.gov/api/citations/20220009141/downloads/NTP1-PPT-22-0206_Rev000.pdf) and the [operating-boundary review](kestrel-nuclear-operating-boundary.md).

Fast arrivals require a lunar capture solution, potentially with a larger arrival burn. One cannot use a reduced-energy, many-week trajectory as evidence for the under-three-day goal. [JPL's lunar trajectory monograph](https://descanso.jpl.nasa.gov/monograph/series12/LunarTraj--Overall.pdf) distinguishes direct and low-energy transfers; a matched Kestrel calculation is needed.

## Required annual comparison

No actual year-long flight-window sample or four-way solved trajectory is supplied here; this is an outstanding work item, not an established result. To produce one:

1. Fix an analysis year, lunar ephemerides, the two initial Earth orbit states including ascending node, permissible departure time and finite-burn constraints. Propagate station orbits and the lunar ephemeris for at least 12 months; assess multiple initial node values or explain how a 2081 station is phased.
2. Define exact lunar orbits and phases, surface site, approach direction, reachable burn locations and reactor safety limits. Evaluate consistent outbound and return constraints, including 3-day target, 5-day ceiling, capture, reserve and perigee limitations.
3. For each case and date, solve an actual Earth-departure-to-lunar-capture trajectory and a separately timed return with the same model fidelity. Include finite-thrust burn performance, coast duration, staging if any, eclipse and communication constraints. Record failed dates and wait to next *feasible* departure as well as Δv, flight time and capture conditions.
4. Model Kestrel waiting, Heron descent/ascent and rendezvous for both lunar orbits; add direct single-use cargo landing as its own trajectory rather than reusing a crewed two-leg budget. Include contingency, phasing, stationkeeping, stage mass and all fuel in Kestrel's manifest.
5. Report feasibility and min/median/max or percentile waiting across sampled dates, sampling resolution, missed windows and sensitivity to thrust, payload and date. A coarse date grid cannot prove year-round access or 28-day crew rotation. Compare with full transfer duration, lunar operations, Earth turnaround and available vehicles.

Until these results exist, a 28.5° or 51.6° station, LLO or NRHO, under-three-day flight, five-day ceiling, and the 28-day rotation remain **unverified**. Select a provisional route only after comparing matched trajectories and complete operational burdens, and record uncertainty instead of treating an attractive architecture as proven.
