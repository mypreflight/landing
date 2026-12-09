---
title: "Read the Transponder at a glance, or press v for the basics"
date: 2026-12-09T22:47:16Z
version: "1.10.0"
area: "Dashboard"
summary: "The Transponder's console is redrawn around the transponder itself: callsign, squawk, mode and tail read like a real one, everything it talks to sits on one line, and the keys stay on the bottom row. Press v for a simple view with just those four readings, and it opens that way next time."
figures:
  - before:
      light: ./before.avif
      alt: "Transponder 1.9.0 at Boston, gate B30, with AAL4908 boarding: six numbered boxes for crew, current service, transponder, Discord, status and ground, with every value in brackets."
      caption: "Six numbered boxes, with the readings split between them."
    after:
      light: ./after.avif
      alt: "The same moment in 1.10.0: Rick Doe and v1.10.0 in the header, then the simulator, tracker, ADS-B receiver and Discord all connected on one line. The XPNDR box reads AAL4908, 2000, a green MODE C badge, N720AN, 0 kt and 12:41:10z. Below it the flight from BOS to PHL with its Discord activity, the ground services at KBOS gate B30 with a bar for boarding, and the keys on the bottom row."
      caption: "The readout on top, every connection on one line, and the keys on the bottom row."
  - after:
      light: ./simple.avif
      alt: "The simple view in 1.10.0: the MyPreflight wordmark and v1.10.0, then CALLSIGN AAL4908, SQUAWK 2000, MODE with a green MODE C badge and TAIL N720AN, with the keys below."
      caption: "Press v for the simple view, and again for the full dashboard."
---

Until now the readings you glance at in flight were spread over six numbered boxes, between connection details and brackets, and an open log could outshine all of them. The log now fills whatever room the window has left and shows the time and the source of each line instead of a full timestamp, and boarding and cargo in the GSX turnaround get a bar that follows whatever is furthest behind. The simple view stays out of the way without hiding anything you have to act on: a sign-in code or a fault still appears under the four readings.
