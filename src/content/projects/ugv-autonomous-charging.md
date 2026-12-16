---
title: Autonomous wall-outlet charging for a farm robot
short: UGV charging
summary: The robot’s own arm picks up a plug module, finds the outlet with layered visual markers and plugs itself in behind an electrical safety interlock.
order: 2
publish: public
highlight: true
brief: "The robot’s own arm picks up a plug module and plugs into a wall outlet, guarded by an ESP32 safety interlock."
context: UGV team, RMML, NTU
role: Led the design and build of the charging system
period: Sep 2025 to Jan 2026
status: Demo plugs in with a dummy connector; live charging not yet done
tools: [Techman TM5-700, ESP32, PZEM current sensor, AprilTag, OpenCV, YOLO, Roboflow, Autodesk Inventor]
coverHint: Arm holding the plug module next to the receptacle and its markers
todo:
  - Check wording of who did what (arm motion, YOLO) before publishing
  - Add the January 2026 lab-meeting slides and video as source material
  - "Add numbers: detection distance, alignment tolerance of the receptacle"
---

## The problem

The greenhouse robot has a high-power wireless dock, but in a greenhouse without a dock it must charge from an ordinary wall outlet, using the arm it already carries for harvesting.

## What I did

- **Plug module like a tool changer.** The arm docks onto the module, locks it with a sliding pin, plugs it in, and returns it after charging, so harvesting is not affected.
- **Connector, two iterations.** First a standard US plug, detected with a YOLO model I trained with a labmate on our own labelled data; a senior taught me to program the arm. Then, at my advisor’s request, a custom coaxial connector that works at any rotation, with a spring-centred receptacle that follows the arm’s angle of approach.
- **Layered detection.** A large AprilTag for approach, a small tag beside the socket, and a thick yellow ring around it found with colour detection and RANSAC circle fitting, all transformed to the socket centre.
- **Safety interlock on an ESP32.** Two-level sleeve limit switches confirm full insertion and stop the arm from pushing too far, a current sensor confirms current flow, and a relay switches mains only when all checks pass.

## Also on this robot

- Cooling shroud, fans and wiring for the dual RoboSense E1R LiDARs, on swivel mounts.
- Multicolour 3D-printed AprilTags (tag36h11) on magnetic swap mounts, calibrated with an NDI optical tracker.

## Status

The demo detects the outlet and plugs in with real arm motion; the connector is still a 3D-printed dummy, so it does not yet charge.
