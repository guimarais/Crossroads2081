#!/usr/bin/env python3
"""Preliminary planar Earth-Moon low-thrust sweep, not a transfer solution."""
import argparse
import csv
import math
from pathlib import Path

MU_E = 3.98600435507e14
MU_M = 4.902800118e12
R_E = 6378137.0
DIST = 384400000.0
OMEGA = math.sqrt((MU_E + MU_M) / DIST**3)
VE = 3000 * 9.80665
EFF = .6
DAY = 86400


def run(cargo_t, fuel_t, power_mw, alt_km, step):
    thrust = 2*EFF*power_mw*1e6/VE
    flow = thrust/VE
    m0 = (30 + cargo_t + fuel_t)*1000
    dry = m0-fuel_t*1000
    radius = R_E+alt_km*1000
    state = (radius, 0., 0., math.sqrt(MU_E/radius), m0)
    t = 0.
    closest = float('inf')
    time_closest = 0.
    max_r = radius
    low = high = 0.
    end_reason = 'propellant exhausted'

    def deriv(t, s):
        x,y,vx,vy,m = s
        mx,my = DIST*math.cos(OMEGA*t),DIST*math.sin(OMEGA*t)
        dx,dy = mx-x,my-y
        r = math.hypot(x,y)
        d = math.hypot(dx,dy)
        v = math.hypot(vx,vy)
        # Earth-centered non-inertial frame: subtract lunar acceleration of Earth.
        ax = -MU_E*x/r**3 + MU_M*(dx/d**3-mx/DIST**3) + thrust*vx/(m*v)
        ay = -MU_E*y/r**3 + MU_M*(dy/d**3-my/DIST**3) + thrust*vy/(m*v)
        return (vx,vy,ax,ay,-flow)

    while True:
        x,y,vx,vy,m = state
        r=math.hypot(x,y)
        d=math.hypot(x-DIST*math.cos(OMEGA*t),y-DIST*math.sin(OMEGA*t))
        max_r=max(max_r,r)
        if d<closest: closest,time_closest=d,t
        if d < 100_000_000:
            end_reason='within 100,000 km of Moon center'
            break
        if r > 150_000_000:
            end_reason='150,000 km Earth radius screen boundary'
            break
        if m <= dry + 1e-6:
            break
        dt=min(step,(m-dry)/flow)
        if dt<1e-7: break
        a=deriv(t,state)
        b=deriv(t+dt/2,tuple(s+dt*k/2 for s,k in zip(state,a)))
        c=deriv(t+dt/2,tuple(s+dt*k/2 for s,k in zip(state,b)))
        derv=deriv(t+dt,tuple(s+dt*k for s,k in zip(state,c)))
        if 2000000 < r-R_E < 35786000: low+=dt
        if r-R_E >= 35786000: high+=dt
        state=tuple(s+dt*(a0+2*b0+2*c0+d0)/6 for s,a0,b0,c0,d0 in zip(state,a,b,c,derv))
        t+=dt
    return {'cargo_t':cargo_t,'fuel_t':fuel_t,'power_mw':power_mw,'start_alt_km':alt_km,
            'elapsed_days':round(t/DAY,3),'fuel_used_t':round((m0-state[4])/1000,3),
            'max_earth_radius_km':round(max_r/1000),'closest_moon_km':round(closest/1000),
            'time_closest_days':round(time_closest/DAY,3),'proxy_2k_to_35786k_days':round(low/DAY,3),
            'above_35786k_days':round(high/DAY,3),'stop':end_reason}


if __name__ == '__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--step',type=float,default=30)
    p.add_argument('--output',type=Path,default=Path(__file__).with_name('earth_moon_sweep.csv'))
    args=p.parse_args()
    if not 0<args.step<=120: p.error('step must be in (0, 120] seconds')
    cases=[(30,10,1,400),(30,20,1,400),(15,10,1,400),
           (30,10,2,400),(30,10,1,20000),(30,20,2,400)]
    rows=[run(*case,args.step) for case in cases]
    with args.output.open('w',newline='') as f:
        writer=csv.DictWriter(f,fieldnames=rows[0].keys()); writer.writeheader(); writer.writerows(rows)
    for row in rows: print(row)
