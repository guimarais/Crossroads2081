# Crossroads 2030

**Study opened 12 December 2026.** Crossroads 2030 is the promotional name for a study of how present-day technology could establish a modest human presence on the Moon. It uses flown lunar missions, crewed-spaceflight heritage and publicly documented vehicle development, and compares an original lunar cargo launcher against those alternatives.

[Open the study webpage and vehicle schematic](../site-preview/crossroads-2030.html).

For a project-wide assessment and prioritized internal and external reading, see the [study synthesis and reading guide](study-synthesis-and-reading-guide.md).

## Study decisions

- **First occupancy.** The crew stays in the habitat once delivery, commissioning, site support and the crew return chain are ready. The study assesses timing from vehicle and infrastructure readiness.
- **Starter habitat.** Pre-position a shelter for two people for seven days at a south-polar site. Design for six months unoccupied and test a year as a stress case. Use a crew-lander stay as the comparison case. [Decision record](docs/adr/0001-preposition-a-reusable-starter-habitat.md), [reference cargo](starter-habitat-manifest.md).
- **First delivery.** Carry the habitat and its essential checkout systems on one cargo launch. Use the cargo lander as the habitat's foundation if crew access, stability and protection from later landings can be demonstrated. Complete remote checkout before crew launch. [Decision record](docs/adr/0003-commission-the-habitat-from-a-single-cargo-flight.md).
- **Original launcher.** Design an uncrewed launcher for Earth departure onto a lunar trajectory. Prefer lower campaign cost, fewer Earth launches and more useful payload delivered. A design may reuse flown hardware. Charge its development to Crossroads in the base case and test shared demand separately. [Decision record](docs/adr/0002-assign-the-original-launcher-to-uncrewed-cargo.md), [launcher trade](launcher-trade.md), [launcher reference design](launcher-reference-design.md).

The first concept allocates 5 t for surface cargo and screens an 18 t translunar injection target with a high-efficiency lander. The carrier, lander and habitat must fit as one integrated stack. A purchased one-launch delivery is the cost benchmark.

The packaging and site screen uses a 5.6 m folded cargo width, a provider-integrated departure stage below the fairing, and a 100 W average dormant-power objective. It compares de Gerlache Rim 2 and Mons Mouton Plateau for separate cargo and crew landing areas. [Cargo integration and site screen](integration-and-site-screen.md).

The [integrated cargo reference case](integrated-cargo-reference-case.md) connects the preliminary geometry, mass, centre-of-gravity and commissioning assumptions and records the remaining provider and engineering checks. It is an analytical screen, not proof of fit or flight readiness.

The [launch-stage habitat and nuclear-electric tug trade](launcher-stage-habitats-and-nep.md) explores uncrewed transport of lunar-base construction materials and resources, including radiation and the lunar landing handoff. It does not change the selected reference architecture.

The [representative cargo radiation budget](cargo-radiation-budget.md) allocates illustrative electronics limits across the Earth-orbit spiral, reactor-powered transfer and lunar landing handoff; environmental and reactor transport calculations remain open.

The [Earth departure and radiation screen](earth-spiral-radiation-screen.md) provides a reproducible preliminary tug trajectory and shows that the assumed 10 t propellant case has not closed a lunar delivery.

The [cargo tug departure trade](cargo-tug-trajectory-trade.md) compares cargo, propellant, propulsion power and initial orbit in a simplified Earth–Moon screen; none of its cases is a complete lunar trajectory.

## Vehicles needed

See the [vehicle roster](vehicle-roster.md) for the working mission and the named alternatives studied so far. The [support infrastructure inventory](support-infrastructure.md) covers lunar satellites, ground networks, orbital transport and refueling, and surface support.

The minimum mission sequence is to survey the site, deliver and commission the habitat and its support equipment, bring a crew to the site, and return them to Earth. Repeat visits add uncrewed survival, replenishment and maintenance between crews. Several vehicle roles can share one spacecraft.

| Vehicle role | What it must do | Candidate evidence |
|---|---|---|
| Earth launch and crew spacecraft | Launch the crew, support transit and rendezvous, and bring them through Earth entry and recovery. The translunar propulsion stage can be part of the crew or lander stack. | SLS and Orion flew Artemis II around the Moon and back. Long March-10 and Mengzhou are the crew-launch and return candidates in China's separate program. [NASA Artemis II return](https://www.nasa.gov/news-release/nasa-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/), [China's lunar vehicles](https://english.www.gov.cn/news/202402/24/content_WS65d9e616c6d0868f4e8e4528.html). |
| Lunar crew lander | Land the surface crew and retain a credible ascent and rendezvous path for their full stay. | Starship HLS and Blue Moon Mark 2 Alpha are developing along different transfer architectures. China's Lanyue is designed to rendezvous with Mengzhou in lunar orbit. [NASA lander concepts](https://www.nasa.gov/missions/artemis/nasa-partners-accelerate-lander-development-for-2028-moon-missions/), [China's lunar vehicles](https://english.www.gov.cn/news/202402/24/content_WS65d9e616c6d0868f4e8e4528.html). |
| Cargo launch and lunar cargo lander | Place the pressure vessel, power equipment, surface gear, spares and consumables within reach of the site. Size the service against the largest indivisible payload and the means of deploying it. | Blue Ghost has landed robotic payloads. Blue Moon Mark 1 advertises a 3-tonne delivery class. NASA has described 12–15-tonne cargo derivatives for larger assets in the 2030s. [NASA robotic cargo update](https://www.nasa.gov/missions/moon-base/nasa-provides-updates-on-moon-base-cargo-landers-tech-demonstrations/), [Blue Origin payload claims](https://www.blueorigin.com/blue-moon), [NASA heavy cargo plan](https://www.nasa.gov/news-release/nasa-plans-to-assign-missions-for-two-future-artemis-cargo-landers/). |
| Surface handling or mobility vehicle, where needed | Inspect the area, move supplies or reach a separated landing site. A deck-mounted lift, ramp or manipulator can cover some tasks. A rover becomes a requirement if the crew or cargo cannot cover the distance safely by other means. | Apollo demonstrated crew mobility. NASA's developing lunar terrain vehicles and robotic infrastructure flights supply candidates for later-assisted deployment. [Apollo 17](https://www.nasa.gov/missions/apollo/apollo-17-mission-details/), [NASA rover and lander awards](https://www.nasa.gov/news-release/nasa-provides-update-on-moon-base-rovers-landers-missions/). |
| Transfer or relay spacecraft, where needed | Provide propellant, translunar propulsion, or communications coverage that the core vehicles and site cannot provide. | The Starship HLS concept requires tanker and depot flights. The Blue Moon Alpha concept uses three separate transfer stages and defers orbital propellant transfer. A relay depends on site visibility and operations; Queqiao provides flown lunar-relay heritage. [NASA lander concepts](https://www.nasa.gov/missions/artemis/nasa-partners-accelerate-lander-development-for-2028-moon-missions/), [CNSA relay and exploration architecture](https://www.cnsa.gov.cn/n6758823/n6758844/n10663475/n10663416/c10666346/content.html). |

**The pressure vessel is the delivery constraint to test first.** For a pre-positioned habitat, close one actual chain from launch to a crew-usable installation, including payload envelope, integrated mass, landing location, access or unloading, and power and communications hookups. Several successful pallet deliveries cannot substitute for landing an indivisible pressure vessel. Staying inside the crew lander is a simpler reference case. NASA's Artemis IV profile already targets roughly one week with two astronauts on the surface. [NASA Artemis IV](https://www.nasa.gov/mission/artemis-iv/).

**Program plans put crew sorties ahead of dedicated habitation.** NASA places early infrastructure in 2029–2032 and its Italian-led Multi-Purpose Habitation module in the phase beginning in 2032. The December 2026 agreement assigns design and development to ASI and integration, launch and delivery to NASA. China's crewed landing target is 2030, while the basic ILRS is targeted for 2035. For Crossroads, use readiness, site access and mission integration to establish a credible sequence. [NASA Moon Base phases](https://www.nasa.gov/moonbase-phases/), [NASA–ASI agreement](https://www.nasa.gov/news-release/nasa-italian-space-agency-partner-to-build-launch-moon-base-habitat/), [China crewed landing target](https://english.www.gov.cn/news/202605/23/content_WS6a118ca1c6d00ca5f9a0b33c.html), [CNSA ILRS schedule](https://www.cnsa.gov.cn/n6758823/n6758844/n10663475/n10663416/c10666346/content.html).

## Technologies that can enable it

The first trade is between a short sortie supported by the crew lander and a pre-positioned habitat that survives between visits. Both need a pressure system, life support, thermal control, power, communications, lunar EVA equipment and a return path. A separate habitat adds deployment, verified usability before crew dependence, remote monitoring, and an energy budget for the full uncrewed interval.

Start the mass and energy comparison with delivered consumables and solar power with storage. Compare regenerative life support where the visit schedule justifies the added equipment. Size power across sunlight, darkness, crew peaks and uncrewed survival. Evaluate fission as a dependent option with its own readiness and delivery requirements. [NASA Moon Base User’s Guide](https://www.nasa.gov/wp-content/uploads/2026/04/moon-base-architecture-users-guide.pdf), [NASA Lunar Reactor-1](https://www.nasa.gov/technology/nasa-seeks-partners-to-design-first-nuclear-reactor-for-the-moon/).

- [Vehicle evidence](vehicle-evidence.md) follows the candidate transport chains and their maturity.
- [Mission heritage](mission-heritage.md) records the mission families and outcomes that inform the study.
- [Enabling technologies](enabling-technologies.md) maps habitat functions to demonstrations, development work and the tests the study needs.
- [Study glossary](GLOSSARY.md) records the agreed milestone and habitat terms.

## Connection to Crossroads 2081

The [lunar program comparison](../lunar-base-program-comparison.md) and [NASA Moon Base guide comparison](../nasa-moon-base-guide-comparison.md) provide the program and infrastructure starting points. The [Earth–Moon reference study](../earth-moon-reference-study.md) supplies the method of tracing each payload and handoff, and the [Haven working design](../../docs/designs/lunar-outpost.md) supplies cases to test, including pre-positioning, unloading and backup power. Crossroads 2030 derives its vehicle capabilities and operating limits from contemporary evidence.
