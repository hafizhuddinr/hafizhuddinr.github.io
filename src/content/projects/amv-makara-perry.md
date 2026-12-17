---
title: Makara Perry, autonomous semi-submarine drone
short: Makara Perry
summary: A five-degree-of-freedom underwater vehicle with onboard vision that took 2nd place at the 2022 national unmanned boat contest.
order: 1
parent: amv-ui
publish: public
context: AMV UI, Universitas Indonesia (18-member team)
role: TODO, my role on this vehicle
period: Sep to Nov 2022
status: Competed
tools: [Nvidia Jetson Xavier NX, Razer Kiyo X camera, depth sensor, acrylic enclosures]
coverHint: Makara Perry out of the water, side view
competitions:
  - { event: "KKCTBN (National Unmanned Fast Boat Contest)", year: "2022", category: "Autonomous semi-submarine drone, performance and prototype", result: "2nd" }
sources:
  - { title: "Makara Perry at KKCTBN 2022, Faculty of Engineering UI", url: "https://eng.ui.ac.id/en/?p=18143" }
todo:
  - "frame, thrusters, waterproofing, wiring? Describe one design decision in detail."
  - Fill my role (which parts I designed or built)
  - Add dimensions, mass, battery, max depth if known
  - Use own photos; the Instagram images belong to UI
---

## The vehicle

Makara Perry was the team’s entry in the autonomous semi-submarine drone category of KKCTBN 2022, the national unmanned boat contest run by Puspresnas. The final stage ran on 11 to 15 November 2022, with navigation and weapon missions. The name comes from Perry the Platypus, after the colour of its body.

- **Motion:** five degrees of freedom. Four vertical thrusters control heave and roll; thrusters and rudders control surge and yaw.
- **Housing:** two waterproof acrylic enclosures, one of them dedicated to the electronics.
- **Sensing and computing:** a depth sensor, a Razer Kiyo X camera for computer vision, and an Nvidia Jetson Xavier NX running image processing, object recognition and data aggregation.
