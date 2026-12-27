# Uncrewed lunar cargo tug: departure trade

**26 December 2026 · Preliminary Earth–Moon gravity screen.** This follows the [Earth-only departure screen](earth-spiral-radiation-screen.md) and [radiation budget](cargo-radiation-budget.md). It compares ways to move the representative cargo outward, not completed Earth–Moon deliveries. None of the cases reaches lunar orbit, performs a capture, delivers cargo, or establishes a radiation dose.

## Findings

- Increasing propellant from 10 t to 20 t lets the 30 t cargo/30 t dry tug case reach the screen boundary, but only **14.856 t** is consumed before that boundary; the 5.144 t remaining is not a demonstrated lunar-capture, landing or return reserve.
- Halving the assumed cargo to 15 t gives substantially more outward reach with 10 t of propellant. It also halves the shipment size; the number of cargo flights and their combined campaign costs remain uncalculated.
- Doubling electric propulsion input from 1 to 2 MW approximately halves powered time for a fixed propellant load in this setup, but does not materially change the 10 t case's reached Earth radius. Holding tug dry mass at 30 t conceals the possible mass of larger reactors, radiators, shielding, structure and power equipment.
- Starting at an assumed 20,000 km circular altitude reaches the screen boundary faster and spends less time in the chosen altitude band. Placing the full **70 t** stack in that orbit is an additional unpriced and unproven launch/transfer service. It is not a free replacement for the 400 km starting orbit.

These are comparisons of one simplified steering law, not evidence that any configuration completes the task or is preferable after full costs and safety are included.

## Assumptions

Each case is uncrewed and begins in a circular Earth orbit; no lander or crew spacecraft is carried. Dry tug is **30 t**, electric-thruster specific impulse **3,000 s**, propulsion efficiency **60%**, and thrust points along the instantaneous Earth-centered velocity. Full power is applied continuously while propellant remains, with no eclipse, coast, reserve, reactor limits or navigation errors. Initial total mass is cargo + dry tug + propellant. Neither dry mass nor high-orbit injection is validated.

The Moon follows a hypothetical circular **384,400 km** orbit in the same plane as the tug, starting on the positive X axis. This is an arbitrary planar case, not an actual 2030 ephemeris, inclination, launch date or optimized Moon phase. The acceleration includes Earth point gravity, the Moon's direct attraction, and the indirect acceleration of Earth due to the Moon. The Sun, Earth oblateness, actual lunar ephemeris and orbit inclination are omitted. See [JPL gravitational parameters](https://ssd.jpl.nasa.gov/astro_par.html). The chosen plane cannot characterize all practical launches or trajectories.

The integration stops at the first of propellant exhaustion or **150,000 km Earth-centered radius**; a separate 100,000 km Moon-distance stop is present but cannot trigger first in this geometry while the Earth radius is below 150,000 km. The boundary intentionally prevents extrapolating a simple outward-steering screen into a lunar arrival claim. The Moon is about 384,400 km from Earth in this model; the study does not simulate lunar targeting or capture. A future target could be a specified lunar orbit with direct cargo-lander handoff; it need not imply an orbital base.

## Results

Earth radius is distance from Earth's center, not altitude; closest-Moon distance is from the Moon's center. Times in the 2,000–35,786 km altitude band are simple geometric counters **not** time in the radiation belts, particle fluence or dose. They depend on the simulated path and are included only as potential radiation-analysis inputs.

| Cargo / propellant | Propulsion input | Circular start altitude | Time / stop | Propellant used | Max Earth radius | Time in geometric altitude band |
|---|---:|---:|---|---:|---:|---:|
| 30 t / 10 t | 1 MW | 400 km | 83.48 d; fuel exhausted | 10.00 t | 40,596 km | 68.36 d |
| 30 t / 20 t | 1 MW | 400 km | 124.02 d; screen boundary | 14.86 t | 150,003 km | 79.27 d |
| 15 t / 10 t | 1 MW | 400 km | 83.48 d; fuel exhausted | 10.00 t | 127,251 km | 54.51 d |
| 30 t / 10 t | 2 MW | 400 km | 41.74 d; fuel exhausted | 10.00 t | 40,589 km | 34.18 d |
| 30 t / 10 t | 1 MW | 20,000 km | 43.29 d; screen boundary | 5.19 t | 150,003 km | 15.92 d |
| 30 t / 20 t | 2 MW | 400 km | 62.13 d; screen boundary | 14.88 t | 150,004 km | 39.64 d |

Distances at the numerical boundary can overshoot slightly because events are detected at the next integration step. All durations are elapsed from the start of this segment: there is no prior delivery of the stack to the starting orbit and no subsequent lunar approach, rendezvous or cargo landing in the table.

## Radiation and architecture consequences

The band counters show why power and injection orbit can affect accumulated exposure, but Earth’s radiation belts vary with position, particle energy, time and shielding; the numbers cannot be converted into dose without an environmental model and time-tagged trajectory. The calculated band-time differences do not by themselves prove either trajectory is safer. Similarly, higher propulsion power can shorten some natural-radiation exposure while changing the reactor's power, radiation source, shield and thermal design. A 2 MW tug is not assumed to produce the same reactor dose as a 1 MW tug, or to have the same mass.

The 20 t-fuel case and high-start-orbit case are useful candidates for the next design iteration. Compare each with a smaller cargo shipment and a hybrid chemical/electric insertion, on a consistent full mission basis: launch and orbital-injection performance; power, reactor, shield and radiator masses; reliable lunar targeting and capture; lunar cargo lander compatibility; cargo exposure and activation; tug return or disposal; and price, launch count and arrival deadline. ESA's [SMART-1 mission](https://www.esa.int/et/articles/about-us/directorates/science/smart-1/smart-1-overview) demonstrates that electric propulsion can reach lunar orbit using a tailored trajectory, but its hardware, launch orbit and flight times do not rate this cargo tug. NASA's [low-thrust trajectory work](https://ntrs.nasa.gov/api/citations/19890004073/downloads/19890004073.pdf#page=22) treats departure, translunar targeting and capture as distinct guidance phases.

## Reproduction and checks

Run [earth_moon_sweep.py](models/earth_moon_sweep.py) to regenerate [earth_moon_sweep.csv](models/earth_moon_sweep.csv):

```sh
python3 'research/Crossroads 2030/models/earth_moon_sweep.py'
```

The script uses fourth-order Runge–Kutta with 30 s nominal steps and truncates its final burn step at fuel exhaustion. Halving the step to 15 s changed reported elapsed times by at most 0.001 d, maximum Earth radius by at most 3 km, and closest Moon distance by at most 42 km across these examples. This is an integrator consistency check, **not** validation of the model, lunar phase, initial conditions, or a flight trajectory. Radiation model runs, reactor source terms and component test data are not available in these results.

Next: select and model a complete Earth–Moon trajectory with realistic ephemerides, variable thrust, attitude, eclipses, capture and reserves; create a time-tagged ephemeris; run a trapped-particle environment plus solar/GCR models at a stated confidence level; then combine device shielding and a separate reactor/activation analysis for the lunar handoff.
