---
title: GPS-denied drone for a tomato greenhouse
short: Greenhouse drone
summary: A scouting drone that flies inside a greenhouse with visual-inertial odometry to find ripe tomato clusters for a harvesting robot.
order: 3
publish: draft
context: Agriculture team, RMML, NTU (research internship)
role: Drone lead engineer and pilot
period: Apr to Jul 2025
status: Internship finished
tools: [Pixhawk Cube Orange, QGroundControl, VINS-Fusion, Luxonis OAK-D Pro, Jetson Orin Nano Super, ROS 2 Humble]
coverHint: The drone in the greenhouse, or on the bench with camera and Jetson mounted
todo:
  - Check firmware (ArduPilot or PX4) and add flight test numbers
---

## The idea

The drone flies first, scans the crop from above for clusters ready to pick, guides the ground robot to them and returns to its dock. Inside a greenhouse there is no GPS, so it has to localise from a camera.

## What I did

- Worked on GPS-denied flight using visual-inertial odometry (VINS-Fusion) with an OAK-D Pro camera, and moved the onboard computer from a Raspberry Pi to a Jetson Orin Nano Super. <!-- TODO: state exactly what you set up yourself -->
- Ran preflight, calibration and flight with a Pixhawk Cube Orange in QGroundControl; upgraded the telemetry radio.
- Designed and printed the camera and computer mounts; fixed unstable flight by securing the battery and rebalancing the centre of gravity.
- First task in the lab: brought up the dual RoboSense E1R LiDARs on Ubuntu and ROS 2.
- Designed the mounts, indenters and test plates for a load-cell rig behind a GelSight Mini, the starting point of the force sensing later used in the tactile gripper.
