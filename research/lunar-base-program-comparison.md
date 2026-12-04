# Lunar base programs: NASA Artemis and China-led ILRS

Research snapshot: **3 December 2026**. Prepared as a design reference for Crossroads 2081. Program plans and schedules change; public descriptions are not engineering specifications. This is a comparison of the NASA-led Artemis/Moon Base effort and China's International Lunar Research Station (ILRS), including the related, separately managed Chinese crewed lunar program. Partners and suppliers are named where relevant. It is not a claim that either base is operational.

Companion study: [Large modular LEO stations and spacecraft shipyards](leo-station-and-shipyard-study.md).

## Executive comparison

NASA describes a phased south-polar Moon Base: robotic exploration and early demonstrations, followed by infrastructure and ultimately a permanent outpost. Its 2026 plan changes the mission sequence: Artemis III is an Earth-orbit test, while a later crewed landing is targeted for 2028. NASA has paused Gateway in its current form. Its November 2026 lander description has Starship HLS rendezvous with Orion in Earth orbit, then help transport it to lunar orbit. [NASA mission update](https://www.nasa.gov/missions/artemis/nasas-artemis-iii-mission-to-test-future-moon-lander-operations/); [NASA lander update](https://www.nasa.gov/missions/artemis/nasa-partners-accelerate-lander-development-for-2028-moon-missions/); [NASA policy update](https://www.nasa.gov/news-release/nasa-unveils-initiatives-to-achieve-americas-national-space-policy/); [Moon Base phases](https://www.nasa.gov/moonbase-phases/).

China describes ILRS as an international surface-and-orbit research facility, with a basic south-polar system planned by 2035 and an expanded system by 2045; it is intended for long autonomous operation and short crew visits. Chang'e-7 and Chang'e-8 contribute to the basic system. Separately, China's crewed concept sends the Mengzhou spacecraft and Lanyue lander on separate launches for lunar-orbit rendezvous. [CNSA ILRS description](https://www.cnsa.gov.cn/n6758823/n6758844/n10663475/n10663416/c10666346/content.html); [CNSA international cooperation](https://www.cnsa.gov.cn/english/n6465652/n6465653/c10670178/content.html); [Chinese government: crewed vehicles](https://english.www.gov.cn/news/202402/24/content_WS65d9e616c6d0868f4e8e4528.html).

**Key design lesson:** neither architecture should be copied as a fixed blueprint for the fictional 2081 program. Both separate several functions across vehicles and infrastructure; NASA's described crew transfer and China's lunar-orbit rendezvous make different choices about where interfaces and logistics occur. Neither establishes that Crossroads requires a lunar orbital base or a LEO assembly station.

## Reusable description template

Use one entry for each major system, nested under its comparison category:

```markdown
### [System name] — [program / responsible organization]
- **Mission and interfaces:** [job; launch, rendezvous, cargo, crew and destination interfaces]
- **Status and date:** [operating/flown; in development or contracted; proposed; heritage; unknown]. [Source publication date or access date].
- **Design and specifications:** [configuration, crew, payload, dimensions, propulsion and power, where supported; otherwise “not publicly specified”].
- **Dependencies:** [other vehicles, power, communications, fuel, crew, infrastructure].
- **Sources:** [direct links to authoritative evidence].
- **Open questions:** [not publicly specified / no evidence found / competing or outdated descriptions].
- **Crossroads relevance:** [design lesson, comparison or explicit difference; not a requirement].
- **Image:** [local file or source, creator, license, attribution and historical/concept status].
```

**Status language:** operating/flown means evidence exists of the stated operation; development/contracted is not flight qualification; proposed is an announced intention; heritage is a prior example, not a commitment. “Not publicly specified” means the consulted sources do not give a detail; “no evidence found” is a search limitation, not proof it does not exist. Sites and dates below are targets, not promises. Capacity figures should not be transferred across different mission profiles.

## Comparison by requested category

### 1. Launch vehicles

| Program | Systems and status | Crossroads relevance and gaps |
|---|---|---|
| NASA | **Space Launch System (SLS)** launches Orion; Artemis I flew uncrewed and Artemis II flew a crewed lunar flyby. NASA's revised architecture also relies on commercial launch systems for landers and supporting flights. [NASA Artemis III](https://www.nasa.gov/missions/artemis/nasas-artemis-iii-mission-to-test-future-moon-lander-operations/); [NASA Artemis II recording](https://www.nasa.gov/artemisaudio/). | Separate crew launch from cargo and fuel logistics; a rocket's Earth-orbit capacity is not its delivered lunar surface capacity. Exact manifest and later configurations remain subject to change. |
| China | **Long March-10** is under development for the crewed architecture: two rockets separately send Mengzhou and Lanyue toward lunar orbit. **Long March-5** is planned for Chang'e-8 around 2029. [Chinese government](https://english.www.gov.cn/news/202402/24/content_WS65d9e616c6d0868f4e8e4528.html); [CNSA](https://www.cnsa.gov.cn/n6758823/n6758844/n10663475/n10663416/c10666346/content.html). | Dual-launch architecture creates rendezvous and launch-readiness dependencies. ILRS's complete future launch manifest is not publicly established in the sources consulted. |

### 2. Fuels and propellants

| Program | Systems and status | Crossroads relevance and gaps |
|---|---|---|
| NASA | SLS core and the Interim Cryogenic Propulsion Stage use liquid hydrogen and liquid oxygen; its boosters use solid propellant. SpaceX Starship HLS uses liquid methane and oxygen; its architecture entails Earth-orbit propellant transfer. [NASA OIG HLS report](https://oig.nasa.gov/wp-content/uploads/2026/03/final-report-ig-26-004-nasas-management-of-the-human-landing-system-contracts.pdf); [NASA lander update](https://www.nasa.gov/missions/artemis/nasa-partners-accelerate-lander-development-for-2028-moon-missions/). | Distinguish oxidizer from fuel, stage-specific propellants and storage needs. Cryogenic boil-off and tanker logistics affect depot design. Exact future delivery and reserve budgets remain open. |
| China | Long March-10 uses kerosene, liquid oxygen and liquid hydrogen across its propulsion systems; its first-stage engines use liquid oxygen and kerosene. [Chinese government: rocket](https://english.www.gov.cn/news/202307/21/content_WS64ba44b5c6d0868f4e8de04a.html); [engine](https://english.www.gov.cn/news/202307/23/content_WS64bcc0d1c6d0868f4e8de0ca.html). | Do not assume the lander uses the launch vehicle's propellants. Mengzhou and Lanyue propellant details were not verified in the sources consulted. |

### 3. Low Earth orbit stations and infrastructure

| Program | Systems and status | Crossroads relevance and gaps |
|---|---|---|
| NASA | The **International Space Station** is a LEO research facility and relevant operational heritage; it is not shown as a required Artemis staging base in the cited landing sequence. Planned Starship propellant storage and transfer are separate LEO logistics functions. [NASA lander update](https://www.nasa.gov/missions/artemis/nasa-partners-accelerate-lander-development-for-2028-moon-missions/). | A station, tanker/depot and crew rendezvous point have distinct functions. A LEO workshop is a Crossroads design choice, not a demonstrated NASA requirement. |
| China | **Tiangong** is an operating LEO station and crewed-flight heritage. No evidence found that it is required as an ILRS or crewed lunar staging point. The announced crewed lunar concept uses separate launches and lunar-orbit rendezvous. [Chinese government](https://english.www.gov.cn/news/202402/24/content_WS65d9e616c6d0868f4e8e4528.html). | Station operations inform habitation and servicing, but do not establish a station-to-Moon supply chain. |

### 4. Lunar transfer vehicles and orbital staging

| Program | Systems and status | Crossroads relevance and gaps |
|---|---|---|
| NASA | **Orion** carries crew from Earth and back; NASA's November 2026 description has **Starship HLS** dock with it in Earth orbit and propel the combined spacecraft toward low lunar orbit. **Gateway**, a multinational lunar orbital station in earlier Artemis plans, is paused in its current form. [NASA lander update](https://www.nasa.gov/missions/artemis/nasa-partners-accelerate-lander-development-for-2028-moon-missions/); [NASA policy update](https://www.nasa.gov/news-release/nasa-unveils-initiatives-to-achieve-americas-national-space-policy/). | Transfer, landing and Earth return can be split differently from Crossroads' Kestrel/Heron handoff. Older Gateway-first diagrams are historical. |
| China | **Mengzhou**, the crew spacecraft in development, and **Lanyue** rendezvous in lunar orbit; the crew transfer into the lander. The ILRS expanded architecture also describes a lunar-orbit hub, but its hardware and operating schedule are not specified here. [Chinese government](https://english.www.gov.cn/news/202402/24/content_WS65d9e616c6d0868f4e8e4528.html); [CNSA architecture](https://www.cnsa.gov.cn/n6758823/n6758844/n10508760/n10508820/c10517520/content.html). | A direct lunar-orbit rendezvous can perform the handoff without assuming an existing station. Orbit, docking interface and contingencies matter. |

### 5. Lunar landers

| Program | Systems and status | Crossroads relevance and gaps |
|---|---|---|
| NASA | **SpaceX Starship HLS** and **Blue Origin's Blue Moon** are development programs under NASA's human landing system effort; robotic commercial landers also deliver scientific or infrastructure payloads. NASA's 2026 plans include Earth-orbit lander operations testing and planned Blue Origin deliveries. [NASA HLS update](https://www.nasa.gov/missions/artemis/nasa-partners-accelerate-lander-development-for-2028-moon-missions/); [NASA Moon Base](https://www.nasa.gov/moonbase-phases/). | Crew landers, cargo landers and robotic payload delivery are distinct services. Surface unloading height, reliability and cargo interfaces matter as much as nominal payload mass. |
| China | **Lanyue** is the developing crewed lander; the announced profile transfers astronauts from Mengzhou for surface operations and return to orbit. **Chang'e-7 and Chang'e-8** are robotic lander missions supporting ILRS investigation and technology trials. [Chinese government](https://english.www.gov.cn/news/202402/24/content_WS65d9e616c6d0868f4e8e4528.html); [CNSA Chang'e-8 call](https://www.cnsa.gov.cn/english/n6465645/n6465648/c10393163/part/10393179.pdf). | Distinguish crew descent/ascent from one-way infrastructure delivery; public mass and cargo-interface details need further verification. |

### 6. Lunar rovers

| Program | Systems and status | Crossroads relevance and gaps |
|---|---|---|
| NASA | NASA selected **Astrolab** and **Lunar Outpost** for early lunar terrain vehicle services, planned for crewed and uncrewed work. A future **pressurized rover** is described for extended exploration; NASA describes missions up to 28 days, with up to 14 days between cargo resupplies. These are future capabilities, not currently deployed Moon Base vehicles. [NASA rover update](https://www.nasa.gov/news-release/nasa-provides-update-on-moon-base-rovers-landers-missions/); [Moon Base phases](https://www.nasa.gov/moonbase-phases/). | A small unpressurized rover is plausible for short excursions; pressurized mobility changes range, life-support and resupply requirements. |
| China | **Yutu-2** is flown Chang'e-4 heritage. Chang'e-7 and Chang'e-8 include robotic mobility; a Pakistan-developed 30 kg rover is identified for Chang'e-8. **Tansuo** is the named crewed lunar rover under development. [CNSA partnership](https://www.cnsa.gov.cn/english/n6465652/n6465653/c10670178/content.html); [Chinese government: names](https://english.www.gov.cn/news/202502/13/content_WS67ad619cc6d0868f4e8ef9bc.html). | Robotic scout and crew transport have different loads, range and controls. Yutu-2 is heritage, not the ILRS crewed rover. |

### 7. Auxiliary satellites

| Program | Systems and status | Crossroads relevance and gaps |
|---|---|---|
| NASA | **LunaNet** is a communications and navigation framework, not itself one satellite. NASA describes commercial lunar relay capability as a planned implementation. Lunar orbiters also provide mapping and science. [NASA LunaNet](https://www.nasa.gov/communicating-with-missions/lunanet/). | Coverage, timing, navigation and relay are services, potentially supplied by different spacecraft. Actual availability depends on deployment and orbit geometry. |
| China | **Queqiao-2** is a launched relay spacecraft; CNSA says it will serve Chang'e-7. The broader **Queqiao constellation** is under study and is intended to integrate communications and navigation. [CNSA](https://www.cnsa.gov.cn/n6758823/n6758844/n10663475/n10663416/c10666346/content.html). | Relay coverage is particularly important for far-side and polar terrain. A proposed constellation is not an operating network. |

### 8. Other lunar vehicles

| Program | Systems and status | Crossroads relevance and gaps |
|---|---|---|
| NASA | **MoonFall** is a proposed set of four propulsive survey drones for south-pole terrain mapping, targeted for delivery in 2028. Robotic orbiters, cargo craft and potentially remote machines add mobility roles beyond crewed rovers. [NASA Moon Base phases](https://www.nasa.gov/moonbase-phases/). | A lunar flying vehicle needs thrust; do not model an atmospheric helicopter as a Moon vehicle. Add task-specific robots only where their jobs justify them. |
| China | Chang'e-7 includes a small **flying/hopping probe** as well as orbiter, lander and rover; Chang'e-8 includes a **work robot**. These are mission plans, not proof of a functioning base fleet. [CNSA](https://www.cnsa.gov.cn/n6758823/n6758844/n10663475/n10663416/c10666346/content.html); [Chang'e-8 call](https://www.cnsa.gov.cn/english/n6465645/n6465648/c10393163/part/10393179.pdf). | Hopper, rover and manipulator cover different terrain and handling tasks. Detailed payload and endurance figures need verification. |

### 9. Lunar habitats

| Program | Systems and status | Crossroads relevance and gaps |
|---|---|---|
| NASA | NASA's phase-three description anticipates habitats as part of a permanent outpost from 2032 onward. Earlier Artemis Base Camp concepts show surface habitation but should not be mistaken for an approved final layout. [Moon Base phases](https://www.nasa.gov/moonbase-phases/); [NASA 2022 habitation concepts](https://ntrs.nasa.gov/api/citations/20220000245/downloads/Artemis%20Deep%20Space%20Habitation%20Enabling%20a%20Sustained%20Human%20Presence%20on%20the%20Moon%20and%20Beyond%20%283%29.pdf). | Separate initial lander/rover living volume from a longer-duration habitat. Final module architecture, shielding and occupancy details remain open. |
| China | ILRS is described as autonomous for long periods with short human participation; a detailed permanent crew habitat was not identified in the sources consulted. Lanyue is part of the crewed landing architecture, not proof of a permanently occupied ILRS habitat. [CNSA](https://www.cnsa.gov.cn/n6758823/n6758844/n10663475/n10663416/c10666346/content.html). | A base can begin as a robotic installation. Crossroads' short-stay habitat and separate airlock need their own life-support and logistics budgets. |

### 10. Lunar installations

| Program | Systems and status | Crossroads relevance and gaps |
|---|---|---|
| NASA | The phased Moon Base describes robotic precursors followed by power, communications, mobility and habitat infrastructure. Specific final facility layout and deployed capabilities are not established by that roadmap. [NASA](https://www.nasa.gov/moonbase-phases/). | A habitat is only one part of a functional outpost. Identify unloading, power cables, thermal control, landing separation and maintenance access. |
| China | The planned ILRS includes surface, orbit and ground segments, power, control, communications, transport and science. Chang'e-8 is intended to test in-situ resource use and a small terrestrial ecosystem. [CNSA architecture](https://www.cnsa.gov.cn/n6758823/n6758844/n10508760/n10508820/c10517520/content.html); [Chang'e-8 call](https://www.cnsa.gov.cn/english/n6465645/n6465648/c10393163/part/10393179.pdf). | Treat ISRU experiments as technology tests, not evidence that industrial-scale lunar propellant supply exists. |

## Additional categories and design gaps

These are cross-cutting functions; they complement the ten categories above rather than implying that a separate vehicle exists for each.

| Area | NASA / China evidence and uncertainty | Questions for Crossroads |
|---|---|---|
| **Power and storage** | Both roadmaps identify energy supply; final station ratings, night survival and distribution designs are not established here. [NASA](https://www.nasa.gov/moonbase-phases/); [CNSA](https://www.cnsa.gov.cn/english/n6465652/n6465653/c10670178/content.html). | Solar versus other sources, storage, peak loads, cables, backup and polar shadows? |
| **Communications and navigation** | LunaNet is a framework; Queqiao-2 is an actual relay and the larger constellation is proposed. See category 7. | Surface line of sight, orbital relay, timekeeping, navigation and degraded operation? |
| **Life support, EVA and health** | Crewed spacecraft and future habitats require life support; exact base system capacities and autonomy remain unspecified here. China has named the **Wangyu** lunar suit. [Chinese government](https://english.www.gov.cn/news/202502/13/content_WS67ad619cc6d0868f4e8ef9bc.html). | Air, water, CO₂ removal, airlock cycling, waste, suit servicing, medical supplies and emergency shelter? |
| **Resource use** | Chang'e-8 plans ISRU demonstrations; NASA's phased program includes investigation and technology development. Production rates and dependable commercial supply are not established. [CNSA](https://www.cnsa.gov.cn/english/n6465645/n6465648/c10393163/part/10393179.pdf); [NASA](https://www.nasa.gov/moonbase-phases/). | What arrives from Earth; what, if anything, can be made locally; what power, consumables and backup are needed? |
| **Cargo and logistics** | NASA anticipates commercial delivery and China's plans include Earth–Moon transport; complete steady-state manifests and operational costs are not established here. [NASA](https://www.nasa.gov/moonbase-phases/); [CNSA](https://www.cnsa.gov.cn/english/n6465652/n6465653/c10670178/content.html). | Container mass, delivery frequency, hoisting, spares, propellant and return/disposal? |
| **Construction and maintenance** | Robotic systems and surface mobility are planned, but the eventual assembly method and support equipment are not fully specified in these sources. | Landing pad/site preparation, cranes, alignment, module connections, inspection and repair? |
| **Environmental protection** | Polar shadows, temperature variation, dust, radiation and impact hazards affect both concepts. Exact shielding and design limits remain architecture-specific. | Safe separation from lander plumes; dust control, thermal design, radiation shelter and micrometeoroid protection? |
| **Site and science** | Both target the south polar region. Chang'e-7 is intended to study its environment and resources; NASA's MoonFall is intended to map candidate terrain. Final common base coordinates and resource availability should not be assumed. [CNSA](https://www.cnsa.gov.cn/n6758823/n6758844/n10663475/n10663416/c10666346/content.html); [NASA](https://www.nasa.gov/moonbase-phases/). | Specific terrain, illumination, slopes, communications visibility, nearby science and water evidence? |
| **Ground operations and governance** | NASA's effort includes commercial and international suppliers; ILRS is a China-initiated international project. The consulted roadmaps do not establish a stable life-cycle cost or complete operating agreement. [NASA](https://www.nasa.gov/moonbase-phases/); [CNSA](https://www.cnsa.gov.cn/english/n6465652/n6465653/c10670178/content.html). | Crew rotations, mission control, responsibilities, ownership, rescue and cost assumptions? |

## Openly reusable image research

Direct download from the workspace failed because the network could not resolve Wikimedia Commons. The following source pages provide the images and licensing evidence; no local copies are claimed. Both images are **historical illustrations or heritage**, not depictions of an established 2026 base. Review the actual rights and context before use in toy packaging or marketing.

1. **Artemis Base Camp concept (2020):** [image and license record](https://commons.wikimedia.org/wiki/File:Artemis_Base_Camp.png). Credit: NASA. Commons identifies it as US public-domain NASA work; it is not a Creative Commons license. Historical artist concept; current plans differ. NASA's [media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/) cover attribution, third-party material, logos and endorsement considerations.
2. **Yutu-2 leaving Chang'e-4 (2019):** [image and license record](https://commons.wikimedia.org/wiki/File:Yutu-2_leaving_Chang_e-4-iau1901a.jpg). Credit: CNSA; source International Astronomical Union; **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)**. The linked file is a crop of the original panorama; preserve that indication and note any further changes. This is a real heritage mission, not a planned ILRS habitat or crewed rover.

No suitably licensed, current ILRS architecture illustration was verified in this pass. A more representative present-day image for each planned architecture remains a research gap; program artwork is not automatically reusable simply because an official page displays it.
