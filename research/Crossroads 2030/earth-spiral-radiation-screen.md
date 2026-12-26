# Earth departure screen for the uncrewed cargo tug

**26 December 2026 · Reproducible two-body screen, not a lunar trajectory or a radiation prediction.** This is the first quantitative follow-up to the [cargo radiation budget](cargo-radiation-budget.md). It tests whether the budget's illustrative 30 t cargo, 30 t dry tug and 10 t propellant plausibly support its assumed 120-day shipment schedule. No AE9/AP9 environment or reactor transport calculation has been performed.

## Finding

With continuous, velocity-aligned thrust from an initially circular 400 km Earth orbit, the tug expends its assumed 10 t of propellant in **83.48 days**, at approximately **34,217 km instantaneous altitude**. The resulting orbit is still Earth-bound in this simplified model. No lunar arrival, capture or landing handoff occurs. The previous 60-day spiral and 120-day shipment schedule were accounting assumptions, and cannot be used as a credible basis for a dose calculation or lunar delivery claim.

This finding does **not** prove that an optimized Earth–Moon mission is impossible with 10 t: the screen ignores lunar gravity, realistic launch injection, steering and other mission design choices. It does show that the notional 4.53 km/s rocket-equation capability and 83.5 powered days alone do not close the mission. An operational trajectory would require its own numerical analysis.

## Method and results

[Runnable model](models/earth_spiral.py) and [time-tagged output](models/earth_spiral_ephemeris.csv). Run from the repository root:

```sh
python3 'research/Crossroads 2030/models/earth_spiral.py'
```

The initial time is **2030-01-01 00:00 UTC**, an arbitrary modeling epoch and not a launch commitment. Initial radius is Earth equatorial radius 6,378.137 km plus 400 km; the orbit is circular at 28.5° inclination with initial X on the ascending-node line. X/Y/Z form an idealized Earth-centered inertial equatorial frame in km, velocities in km/s. The CSV has 5-minute samples, plus the final engine cutoff, with elapsed time, mass, instantaneous spherical altitude and thrust flag. It is not in an agency-validated ephemeris format or transformed into Earth-fixed/geodetic or geomagnetic coordinates; a radiation tool's time, frame, interpolation and cadence requirements must be checked before using it. In particular, hourly or five-minute samples can miss brief changes in flux and should be tested for convergence against finer output.

Use Earth point gravity, 1 MW input to the electric thrusters, 60% efficiency, 3,000 s specific impulse, and initial 70,000 kg including 10,000 kg propellant. Thrust is 40.79 N and varies acceleration as mass falls. The tug points thrust along instantaneous velocity continuously; there are no eclipses, power outages, changing attitudes, launch injection uncertainty, propellant reserves or coast. A fourth-order Runge–Kutta integrator takes nominal 30 s steps. The power, mass and trajectory are hypothetical and not a qualified ESA RocketRoll design.

| Screen output | Result | Interpretation |
|---|---:|---|
| Propellant exhausted | 83.481 days | Continuous full-power operation, no contingency. |
| First crossing of 2,000 km altitude | 15.124 days | Geometric marker only, not a belt boundary. |
| First crossing of 10,000 km altitude | 51.884 days | Geometric marker only; the path can cross an altitude more than once. |
| Altitude at cutoff | 34,216.9 km | Instantaneous altitude, not a circular orbit radius or Moon distance. |
| Speed at cutoff | 3.1336 km/s | Earth-centered inertial, within the simplified force model. |
| Specific orbital energy at cutoff | −4.9092 km²/s² | Negative in the Earth-only model; not a lunar capture or a validated orbit. |
| Mass at cutoff | 60,000 kg | Includes assumed 30 t tug and 30 t cargo, with no remaining assumed propellant. |

Earth oblateness and rotation, atmosphere, Moon and Sun gravitation, solar pressure, actual electric propulsion and reactor characteristics, radiation-belt structure and mission-specific navigation are omitted. The resulting history is useful for developing interfaces and exposing a mission gap; it is not sufficiently realistic to substantiate radiation or safety claims. The 2,000 and 10,000 km markers are not definitions of the Van Allen belts. The actual trajectory may be influenced by the Moon, especially toward the upper end of this screen.

**Numerical checks:** rerunning at a 15 s step produced 34,217.0 km final altitude (about 0.10 km difference), and first-crossing times differed by under 30 seconds. A separate 50-hour unpowered 400 km circular-orbit propagation with 30 s steps conserved specific energy to a relative error of approximately 2.6 × 10⁻⁷. These checks address numerical implementation, not missing forces or physical validity. The ideal rocket-equation velocity budget is not the final orbital speed difference in the gravity field.

## Radiation implications and model inputs

The output supplies a candidate time history and mass for a **preliminary interface test**, not the time-tagged trajectory for an achievable shipment. [ESA's IRENE/AP9-AE9 documentation](https://nom.esa.int/models/irene) specifies trajectory input and model options. To run it responsibly, first solve a mission trajectory; define epoch, reference frame and Earth/magnetic transformations; verify sample convergence, model coverage, solar cycle, confidence and uncertainty; then propagate electron/proton spectra through the actual cargo shielding. A separate solar/GCR model, shielding transport, device response and reactor/activation analysis are also necessary. No validated model executable or accessible run was established in this workspace, so the existing 4 krad(Si) trapped-particle allocation remains an **unverified target**, not a result.

NASA's HERMES team studied a different solar-electric lunar-transfer concept with roughly 100 days in the belts; its predicted dose varied substantially with equipment location and shielding. That is evidence that slow-spiral exposure and packaging matter, not a dose or shielding prescription for this tug. [NASA HERMES study](https://ntrs.nasa.gov/api/citations/20210026350/downloads/IEEE%202022%20HERMES%20Final%20Paper%2001092022.pdf#page=5).

The 1 MW electrical propulsion assumption, reactor operating history, 30 t dry tug mass and 2 krad(Si) prompt-reactor allowance are not yet connected to a specified reactor source spectrum or actual shield. Neither the seven-day shutdown interval nor the illustrative cone establishes a safe handoff. Preserve separate calculations for (1) cargo and lander electronics TID, displacement damage and single events, (2) reactor neutron/gamma fields and cargo activation through shutdown, (3) cargo unloading and future crew dose, and (4) the tug's separate return and lifetime exposure.

## Next design decisions and calculations

1. Select the delivered cargo and actual tug dry-mass and power ranges, destination orbit, departure insertion and arrival deadline. Include reserve, lander mass separately, reactor/structure/radiator/shield mass and tug return.
2. Solve candidate Earth–Moon low-thrust trajectories including lunar gravity, eclipses, navigation and capture. Compare alternative insertion, power, cargo and hybrid departure cases; replace the placeholder 120-day schedule with results.
3. Run trapped-particle, solar and GCR models on each viable time-tagged trajectory; transport their spectra through defined 3D cargo geometry and compare individual parts against tested TID, displacement and single-event limits.
4. Obtain an actual reactor source term, geometry, shield and operation/decay profile. Model neutron/gamma transport, secondary production and material-specific activation at cargo and lander locations throughout approach, shutdown and separation; set acceptance criteria before claiming safe handoff.
5. Reconcile results with the [cargo radiation budget](cargo-radiation-budget.md), revise the mass and schedule, and run independent engineering review before treating this as a mission design.
