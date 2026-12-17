---
title: Makara Cataluna, autonomous surface vessel
short: Makara Cataluna
summary: A one-metre catamaran tour-boat prototype with azimuth thrusters and onboard object detection, for KKCTBN 2023.
order: 1.5
parent: amv-ui
publish: public
context: AMV UI, Universitas Indonesia
role: Hull lines plan (with a teammate); fibreglass layup of the first hull; filling and fairing the final hull
period: Jul to Oct 2023
status: Competed
tools: [Maxsurf, Autodesk Inventor, AutoCAD, laser cutting, fibreglass and resin, Nvidia Jetson Xavier NX, ROS]
cover: images/projects/amv-makara-cataluna/on-water.jpg
coverAlt: Makara Cataluna, a black and white catamaran with a windowed superstructure, on a lake
figures:
  - { value: "100 cm", label: "Length overall" }
  - { value: "36 cm", label: "Beam" }
  - { value: "11 kg", label: "Mass with the final hull" }
  - { value: "7 kn", label: "Design service speed" }
gallery:
  - { src: images/projects/amv-makara-cataluna/trial.jpg, alt: "Makara Cataluna on the water during a lake trial", caption: "Lake trial, September 2023." }
  - { src: images/projects/amv-makara-cataluna/hull.jpg, alt: "Bare twin hulls on grass before the superstructure was fitted", caption: "Twin hulls before fit-out." }
  - { src: images/projects/amv-makara-cataluna/azimuth-mount.jpg, alt: "CAD of the azimuth thruster mount with servo, rod and bearing", caption: "Azimuth thruster mount: servo, carbon rod, bearing." }
competitions:
  - { event: "KKCTBN (National Unmanned Fast Boat Contest)", year: "2023", category: "Autonomous tourism surface vehicle (ATSV)", result: "4th" }
sources:
  - { title: "Proposal KKCTBN 2023, AMV UI", note: "design report: dimensions, hydrostatics, power, electronics" }
  - { title: "Eval KKCTBN 2023 - MEK", note: "mechanical division review and task split" }
  - { title: "KKCTBN 2023 finalist announcement, Puspresnas", url: "https://kki.kemdikbud.go.id/storage/unduhan/pengumuman-peserta-lolos-final-kkctbn-2023-675008.pdf" }
  - { title: "UI news on KKCTBN 2023", url: "https://www.ui.ac.id/en/?p=2501964" }
todo:
  - Check the KKCTBN 2023 result - UI news page is contradictory
---

## The vessel

Makara Cataluna was AMV UI’s entry in the autonomous tourism surface vehicle division of KKCTBN 2023, held at Universitas Indonesia on 22 to 25 October 2023. The brief was a passenger tour boat; the design took its look from the Hotaluna river cruiser in Tokyo and put it on a symmetric catamaran hull for stability.

- **Hull:** designed in Maxsurf. Length overall 100 cm, waterline length 79.4 cm, beam 36 cm, draught 12 cm, displacement 8.4 kg. The maximum righting arm is 7.8 cm at 33.6° of heel.
- **Propulsion:** five thrusters. Three at the stern, two of them on servo-driven azimuth mounts, plus two bow thrusters for turning, giving surge, sway and yaw.
- **Power and electronics:** two 4S 5200 mAh LiPo packs, one for the thrusters and one for everything else. An Nvidia Jetson Xavier NX runs ROS and YOLOv4-tiny (TensorRT) for buoy detection; an STM32 sends thruster PWM and a Raspberry Pi Pico handles the killswitch and IMU.

## Building the hull

My parts were the lines plan, together with a teammate, the fibreglass and resin layup of the first hull, and later the filling and fairing of the final one. The first hull, fibreglass over a foam master, came out heavy and leaked, mostly because of how it was laid up, and changing methods cost about five weeks. Less than a week before the event the team switched to a laser-cut plywood hull sealed with resin, which brought the boat down to 11 kg. Leaks and a drifting azimuth mount were both fixed by competition day; the review’s main lesson was to pick one build method early and stick to it.
