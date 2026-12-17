---
title: Makara Prime, autonomous underwater vehicle
short: Makara Prime
summary: A 20 kg six-thruster AUV with a bent-aluminium and POM frame, built for SAUVC and KRBAI 2024.
order: 3
parent: amv-ui
publish: public
context: AMV UI, Universitas Indonesia
role: Thruster-layout and enclosure research lead; my batch designed and built the frame
period: Nov 2023 to mid 2024
status: Competed
tools: [Autodesk Inventor, CNC cutting, laser cutting, FDM 3D printing, aluminium bending, POM]
cover: images/projects/amv-makara-prime/cad.jpg
coverAlt: CAD render of Makara Prime with its yellow buoyancy covers and white side plates
figures:
  - { value: "20 kg", label: "Total mass" }
  - { value: "6", label: "Thrusters (4 horizontal, 2 vertical)" }
  - { value: "35 × 25 × 15 cm", label: "Main enclosure" }
  - { value: "About Rp 1.9 M", label: "Frame cost" }
gallery:
  - { src: images/projects/amv-makara-prime/assembled.jpg, alt: "Makara Prime assembled on a table at a competition venue", caption: "Assembled, 2024." }
  - { src: images/projects/amv-makara-prime/build-mar-2024.jpg, alt: "Makara Prime with frame, thrusters and yellow covers fitted", caption: "Build progress, 9 March 2024." }
  - { src: images/projects/amv-makara-prime/frame-jan-2024.jpg, alt: "Bare frame with two white POM side plates and an aluminium centre plate", caption: "Frame, early January 2024." }
  - { src: images/projects/amv-makara-prime/side-plates.jpg, alt: "Two cut white POM side plates", caption: "8 mm POM side plates after cutting." }
  - { src: images/projects/amv-makara-prime/buoy-cover.jpg, alt: "Orange 3D-printed buoyancy cover being test-fitted", caption: "3D-printed cover for the foam buoyancy blocks." }
competitions:
  - { event: "Singapore AUV Challenge (SAUVC)", year: "2024", category: "AUV", result: "Competed" }
  - { event: "Indonesian Underwater Robot Contest (KRBAI), Kontes Robot Indonesia", year: "2024", category: "AUV", result: "Competed" }
sources:
  - { title: "RISET SAUVC 2024", note: "team research slides, Nov 2023; thruster and enclosure studies I led" }
  - { title: "Eval PRIME 2024 - MEK", note: "mechanical division review after SAUVC and KRBAI 2024" }
  - { title: "SAUVC 2024 event report, IEEE OES", url: "https://ieeeoes.org/?p=18075" }
todo:
  - Replace "Competed" with the real SAUVC 2024 and KRBAI 2024 results if any (not found online)
  - Better photos of the finished vehicle (slide images are low resolution)
---

## The vehicle

Makara Prime was the team’s AUV for both the Singapore AUV Challenge and Kontes Robot Indonesia’s underwater division (KRBAI) in 2024. It came out of a research round in late 2023 in which each part of the vehicle had an owner; I led the thruster-configuration study and the enclosure study, and my batch (class of 2021) designed and manufactured the frame.

- **Frame:** a 3 mm aluminium centre plate, bent to shape, between two 8 mm POM side plates. POM was picked over HDPE and polypropylene after a strength-and-cost comparison, and the plates were CNC and laser cut. The finished frame cost about Rp 1.9 million.
- **Thrusters:** six in total, four horizontal thrusters set diagonally and two vertical, giving five degrees of freedom (no pitch).
- **Enclosure:** an ABS junction box, 35 × 25 × 15 cm, closed with latches and O-rings, with penetrators for the thruster and sensor cables.
- **Buoyancy and trim:** foam blocks under 3D-printed covers on top, with clip-on wheel-balancing weights for trim.
- **Mission parts:** a marker dropper, front and bottom cameras and a magnetic killswitch.

## What we learned

The review after both events was blunt. The enclosure leaked at SAUVC through the latches and O-rings; after the seals were reworked it stayed dry at KRBAI. The diagonal four-plus-two thruster layout was hard to tune, and the recommendation for the next vehicle was the reverse: two horizontal and four vertical thrusters. Mass (20 kg) was still a concern, and a heat-pipe cooling idea for the Jetson never got past the concept stage.
