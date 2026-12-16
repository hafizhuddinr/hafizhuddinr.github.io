---
title: ChromaSense, a vision-based tactile sensor
short: ChromaSense
summary: A camera-based fingertip sensor that sees contact shape and slip, with a pattern design method that cuts false depth and jitter.
order: 10
featured: false
publish: public
context: RMML, NTU (paper with Nabila Keishafa Luthfiah, first author)
role: Second author. Pattern study fixes, data validation, live pipeline on Jetson
period: 2025 to 2026
status: Paper submitted to ICRA 2027 (confirm)
tools: [Python, OpenCV, Jetson, IMX219 camera, GStreamer]
coverHint: Photo of the sensor on a fingertip, or a contact image it produced
figures:
  - { value: "16.9% → 0.03%", label: "False-depth leakage" }
  - { value: "7.1× lower", label: "Depth jitter" }
  - { value: "0.069–0.070 mm", label: "Depth RMSE" }
todo:
  - Do not show the internal cross-section (layer stack, dimensions, lighting layout)
  - Confirm submission status and add the paper link once public
  - Describe my own contribution precisely; check wording with Keisha
---

## What it is

ChromaSense is a vision-based tactile sensor: a camera looks at a patterned gel from behind, and the pattern’s deformation gives the contact geometry and slip. The paper treats imaging, pattern design and runtime estimation as one design framework.

## My part

- Fixed a neighbourhood bug in the random-pattern generator and updated the signal-to-noise results.
- Kept data and tables consistent across the paper.
- Debugged the live sensing pipeline on the Jetson (optical flow, camera gain warm-up, adaptive reference frames).
- Co-wrote the calibration and validation part of the patent disclosure.

## Where it is used

ChromaSense is the distal phalanx of the [tactile gripper](../delta-tactile-gripper/).
