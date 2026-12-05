---
title: "Leave Tracking open and the map clears itself"
date: 2026-12-05T12:00:00Z
version: "2.145.0"
area: "Flight tracking"
summary: "Left alone for 15 seconds anywhere but a phone, the Tracking view slides its cards off the map. The vertical profile goes in any phase, and in cruise the flight and phase cards go too, while a diversion banner stays. Move the mouse, tap or press a key and they slide back."
figures:
  - before:
      light: ./before-light.avif
      dark: ./before-dark.avif
      alt: "AA4912 in cruise from Boston to Philadelphia, 16 minutes from arrival: the phase card across the top of the map and the vertical profile along its bottom, reading 33,000 ft and 347 kt."
      caption: "The phase card and the vertical profile stayed over the map for the whole flight."
    after:
      light: ./after-light.avif
      dark: ./after-dark.avif
      alt: "The same flight after 15 seconds without input: only the map, with the route from Boston to Philadelphia and the aircraft over Connecticut."
      caption: "Fifteen seconds later, just the map, the route and your aircraft."
---

In cruise there's often little to do but watch the flight, and the phase card and the vertical profile covered almost half the map while you did. Now the page gets out of the way when you leave it, so a second screen beside the sim shows the route and the ground below, and the first touch puts every card back where it was.
