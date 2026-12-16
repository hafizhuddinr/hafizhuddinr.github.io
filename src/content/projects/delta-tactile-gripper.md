---
title: Tactile three-finger gripper for a legged mobile manipulator
short: Delta gripper
summary: A lightweight gripper with vision-based tactile fingertips, built so a Kinova arm on a robot dog can open doors, press buttons and turn valves.
order: 1
publish: public
highlight: true
brief: "Three-finger tactile gripper for a Kinova arm on a legged robot, designed to replace a 4 kg gripper with a 1.5 kg target while keeping 20 N at each fingertip."
context: NTU and Delta Electronics research collaboration, RMML
role: Gripper design lead (mechanism, electronics architecture); now arm and gripper control
period: Feb 2026 to present
status: V6 in production, DG7 iteration in progress
tools: [Autodesk Inventor, Dynamixel XC430 and XC330, Jetson Orin Nano Super, ROS 2 Humble, micro-ROS, RealSense D405]
coverHint: Photo of the latest gripper on the arm, side light, plain background
revisions:
  - rev: V1–V3
    note: "Test prototypes for the finger linkage"
  - rev: V4
    note: "ChromaSense tactile sensor becomes the distal phalanx"
  - rev: V5
    date: Jul 2026
    note: "First demo prototype: 3D printed, Dynamixel servos with Raspberry Pi, electronics inside the body, about 2 kg"
  - rev: V6
    date: Nov 2026
    note: "Laser-cut metal plates, fingertip force sensors, Jetson main computer, part of the electronics moved to the wrist; target 1.5 kg"
  - rev: DG7
    date: Dec 2026
    note: "Longer crank linkage with rear idler, flanged bearings at the pivots, side-assembled cover"
todo:
  - "Results section: add a '## Results' heading with measured numbers only: mass per version, fingertip force, tasks completed in the Delta demo."
  - Confirm with Prof. Yen and Delta what can be shown publicly before setting publish to public
  - Add measured mass and fingertip force of V5 and V6
  - Add photos of V1 to V6 side by side, and a door-opening clip
---

## The problem

The robot is a Kinova Gen3 arm (4 kg payload) mounted on a legged robot. With the arm working at about half reach, the gripper has a budget of about 2 kg, yet it has to press buttons, open lever-handle and knob doors, and turn lever and handwheel valves. Lab tests with a two-finger gripper showed these tasks need 20 to 25 N at the fingertip, so the target is 20 N or more per finger. The gripper the project inherited weighed about 4 kg.

## What I did

- Chose a **three-finger** layout with two servos per finger: one rotates the finger base in the palm, one closes the finger.
- Designed a **parallel-adaptive (underactuated) linkage**, adapted from the INDEX gripper. With nothing in the hand the fingertip stays parallel, so the tactile sensor faces forward; contact at the proximal link makes the distal link wrap around the object.
- Used **ChromaSense**, a vision-based tactile sensor from our lab, as the distal phalanx, with a 1-axis force sensor behind it for a fast force loop.
- Laid out the electronics: Jetson as main computer, one Pi Zero per tactile camera, an RP2040 board reading the force sensors over micro-ROS, and a custom bus board distributing servo power and signal to the three fingers.
