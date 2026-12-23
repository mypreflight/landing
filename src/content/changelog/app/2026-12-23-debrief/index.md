---
title: "See how you flew the takeoff and the landing"
date: 2026-12-23T22:00:00Z
version: "2.182.0"
area: "Flight tracking"
summary: "The new Debrief shows your takeoff and your landing on one page: your path on the runway, the speed at lift-off, the sink rate at touchdown and the exit you took, with charts of the rotation, climb, approach and flare. Open it under Tracking once you're airborne, or on a finished flight."
figures:
  - after:
      light: ./page-light.avif
      dark: ./page-dark.avif
      alt: "The Debrief of LH40 from Frankfurt to New York. A band at the top reads takeoff 18:00Z, landing 02:30Z, 8h 30m in the air and 9h 00m block time. Below it the takeoff from runway 07C, with lift-off at 164 kt after a 2,027 m roll, and the landing on runway 31L, with touchdown at 168 fpm, each with its runway, four dials and two sets of charts."
      caption: "The takeoff in the top half, the landing in the bottom half."
  - after:
      light: ./touchdown-light.avif
      dark: ./touchdown-dark.avif
      alt: "The landing on runway 31L at JFK: touchdown 464 m past the threshold, a 1,663 m rollout and exit M marked in yellow. Under it a sink rate of 168 fpm, with pitch 5.0°, speed 139 kt, peak G 1.18 and an offset of 0.5 m to the right."
      caption: "Where you touched down, how firmly, and the exit you took."
  - after:
      light: ./charts-light.avif
      dark: ./charts-dark.avif
      alt: "The approach profile over the last 15 NM, with height beside a 3° path, ground speed and the position against the centreline, next to the flare, with sink rate, pitch and G around the touchdown."
      caption: "The approach beside a 3° path, and the flare second by second. Every chart zooms."
---

Until now a landing was over the moment you made it: MyPreflight kept the time, and how it went was a matter of memory. The Debrief draws it from [the recording the Transponder makes](/changelog/transponder/2026-12-21-takeoff-landing-recording/) near the ground, so you can see where the flare began, how much runway you used and whether you held the centreline. Airlines go over their flights the same way, from what the aircraft recorded. It gives you the figures and leaves the verdict to you.

Only you, the captain, can see it. It needs Transponder 1.14.0 or newer, and flights you've already recorded with it have a Debrief too. The taxiways and your exit show at airports whose ground we've imported; elsewhere you get the runway alone.
