#!/usr/bin/env python3
"""Earth-only low-thrust screen; NOT a lunar trajectory or radiation model."""
import argparse
import csv
import math
from datetime import datetime, timedelta, timezone
from pathlib import Path

MU = 3.986004418e14
R_EARTH = 6378137.0
G0 = 9.80665
POWER = 1_000_000.0
EFFICIENCY = 0.6
VE = 3000 * G0
THRUST = 2 * EFFICIENCY * POWER / VE
MASS_FLOW = THRUST / VE
EPOCH = datetime(2030, 1, 1, tzinfo=timezone.utc)  # Assumed, not a launch plan.


def derivative(state, powered):
    x, y, z, vx, vy, vz, mass = state
    r = math.sqrt(x*x + y*y + z*z)
    speed = math.sqrt(vx*vx + vy*vy + vz*vz)
    accel = THRUST / mass if powered else 0.0
    return (vx, vy, vz, -MU*x/r**3 + accel*vx/speed,
            -MU*y/r**3 + accel*vy/speed, -MU*z/r**3 + accel*vz/speed,
            -MASS_FLOW if powered else 0.0)


def rk4(state, dt, powered):
    a = derivative(state, powered)
    b = derivative(tuple(s + dt*k/2 for s, k in zip(state, a)), powered)
    c = derivative(tuple(s + dt*k/2 for s, k in zip(state, b)), powered)
    d = derivative(tuple(s + dt*k for s, k in zip(state, c)), powered)
    return tuple(s + dt*(w + 2*x + 2*y + z)/6
                 for s, w, x, y, z in zip(state, a, b, c, d))


def simulate(step, output):
    r0 = R_EARTH + 400_000
    v0 = math.sqrt(MU/r0)
    inc = math.radians(28.5)
    s = (r0, 0., 0., 0., v0*math.cos(inc), v0*math.sin(inc), 70_000.)
    burn = 10_000 / MASS_FLOW
    t = 0.
    next_sample = 0.
    events = {}
    max_r = 0.
    with output.open('w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(('utc', 'elapsed_s', 'x_km', 'y_km', 'z_km',
                         'vx_km_s', 'vy_km_s', 'vz_km_s', 'mass_kg',
                         'altitude_km', 'power_on'))
        while True:
            r = math.sqrt(sum(x*x for x in s[:3]))
            max_r = max(max_r, r)
            altitude = (r-R_EARTH)/1000
            for threshold in (2000, 10000, 35786):
                if altitude >= threshold and threshold not in events:
                    events[threshold] = t/86400
            if t + 1e-8 >= next_sample or t >= burn - 1e-8:
                writer.writerow(((EPOCH + timedelta(seconds=t)).isoformat(), f'{t:.3f}',
                                 *(f'{v/1000:.6f}' for v in s[:6]), f'{s[6]:.3f}',
                                 f'{altitude:.3f}', int(t < burn - 1e-8)))
                next_sample += 300
            if t >= burn - 1e-8:
                break
            dt = min(step, burn-t, max(0.0, next_sample-t) or step)
            s = rk4(s, dt, True)
            t += dt
    energy = sum(v*v for v in s[3:6])/2 - MU/math.sqrt(sum(x*x for x in s[:3]))
    print(f'burn_days={burn/86400:.6f} thrust_N={THRUST:.6f} final_mass_kg={s[6]:.3f}')
    print(f'final_alt_km={altitude:.3f} final_speed_km_s={math.sqrt(sum(v*v for v in s[3:6]))/1000:.6f} specific_energy_km2_s2={energy/1e6:.6f}')
    print('first_altitude_crossing_days=' + str(events))
    return s


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--step', type=float, default=30)
    parser.add_argument('--output', type=Path, default=Path(__file__).with_name('earth_spiral_ephemeris.csv'))
    args = parser.parse_args()
    if not 0 < args.step <= 120:
        parser.error('step must be greater than 0 and no greater than 120 seconds')
    assert abs(MASS_FLOW * (10_000/MASS_FLOW) - 10_000) < 1e-8
    simulate(args.step, args.output)
