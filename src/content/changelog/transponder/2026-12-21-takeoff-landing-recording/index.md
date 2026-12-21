---
title: "Every takeoff and landing is recorded in detail"
date: 2026-12-21T14:14:56Z
version: "1.14.0"
area: "Tracking"
summary: "The Transponder now records each takeoff and landing ten times a second, on the runway and below 5,000 ft: speeds, pitch, bank, G, gear and flaps, and the touchdown as the sim measures it. MyPreflight keeps every recording for the flight's debrief, which comes next."
figures:
  - before:
      light: ./before.avif
      alt: "Transponder 1.13.4 with AAL4912 climbing out of Boston and debug mode on: the log pane shows the flight's status and Discord activity lines from taxi-out and takeoff, and nothing else."
      caption: "Near the ground, MyPreflight only had a position every 10 seconds."
    after:
      light: ./after.avif
      alt: "The same moment in 1.14.0: between those lines, the log pane shows six chunks of profile samples sent, from lining up on runway 04L to passing 5,000 ft."
      caption: "Ten readings a second near the runway, sent every 30 seconds."
---

Until now MyPreflight saw a flight near the ground only through a position every 10 seconds, too coarse to show a rotation, a flare or where the wheels met the runway. The Transponder now keeps the detail from lining up to 5,000 ft, and from 5,000 ft back down to the runway exit, go-arounds and touch-and-goes included. It notes the sim rate and slew too, so a landing flown sped up can be told apart, and it holds about 20 minutes of recording if the connection drops. Airlines review every landing the same way, from what the aircraft recorded.

There's nothing to switch on: every flight you fly as captain is recorded, and with debug mode on, the log shows each part as it's sent.
