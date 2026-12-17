---
title: Makara Sentinel, autonomous underwater vehicle
short: Makara Sentinel
summary: A 15 kg six-thruster AUV on an HDPE and aluminium-profile frame, built for the 2023 Indonesian underwater robot contest.
order: 2
parent: amv-ui
publish: public
context: AMV UI, Universitas Indonesia
role: TODO, my role on this vehicle (listed as the team's contact in the KRBAI 2023 selection results)
period: "2023"
status: Competed
tools: [Autodesk Inventor, laser cutting, HDPE, aluminium extrusion, Nvidia Jetson]
cover: images/projects/amv-makara-sentinel/cad.jpg
coverAlt: CAD render of Makara Sentinel, a black HDPE frame with four horizontal thrusters
figures:
  - { value: "About 15 kg", label: "Mass" }
  - { value: "55.3 × 53.5 × 30 cm", label: "Size" }
  - { value: "6 thrusters", label: "Five degrees of freedom" }
  - { value: "28 × 28 cm", label: "Junction box, 10 penetrators" }
gallery:
  - { src: images/projects/amv-makara-sentinel/cad-top.jpg, alt: "Top view of the Makara Sentinel CAD model with red battery packs inside", caption: "Top view of the CAD model." }
  - { src: images/projects/amv-makara-sentinel/frame.jpg, alt: "Exploded CAD of the frame: HDPE plates joined by aluminium profiles", caption: "Frame: one bottom plate, two vertical plates, aluminium profiles." }
  - { src: images/projects/amv-makara-sentinel/junction-box.jpg, alt: "Junction box CAD with red penetrators and a camera dome", caption: "Junction box with penetrators and a camera dome." }
competitions:
  - { event: "Indonesian Underwater Robot Contest (KRBAI), Kontes Robot Indonesia", year: "2023", category: "AUV", result: "2nd regional, national finalist" }
sources:
  - { title: "RISET SAUVC 2024", note: "team slides reviewing Sentinel before the next build" }
  - { title: "KRBAI 2023 stage 1 selection results, Puspresnas", url: "https://kri.kemdikbud.go.id/" }
  - { title: "SOP Makara Sentinel AMV UI", note: "team checklist for electrical setup and launch" }
todo:
  - Fill my role on Sentinel
  - Photos of the real vehicle (only CAD so far)
---

## The vehicle

Makara Sentinel was the team’s KRBAI 2023 vehicle. It reached the national final at Universitas Semarang in June 2023.

- **Frame:** 8 mm HDPE plates (one bottom, two vertical) joined with aluminium extrusion and 12 corner joints, laser cut.
- **Thrusters:** six T200-class thrusters, four horizontal and two vertical, for five degrees of freedom without pitch. The vertical thrusters had to sit outside the frame, which made the vehicle wider.
- **Enclosure:** a 280 × 280 mm junction box with 10 penetrators, a LAN port and two camera domes.
- **Buoyancy:** two PVC pipes on top.
- **Mission parts:** a working dropper and a depth sensor mounted on the lower aluminium profile.

The team’s later review found HDPE too flexible and slightly positively buoyant, the junction-box seal easy to damage, and the lid slow to open. Those notes fed directly into the frame and enclosure choices for [Makara Prime](/projects/amv-makara-prime/).
