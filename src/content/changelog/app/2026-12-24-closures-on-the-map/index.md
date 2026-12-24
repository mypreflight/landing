---
title: "See what's closed, and who says so, on the airport map"
date: 2026-12-24T01:30:00Z
version: "2.184.0"
area: "Maps"
summary: "Runways and taxiways the ATIS or a NOTAM closes are now red on MyPreflight Map, only within their hours and only along the closed stretch. Press one to read what closes it, in the ATIS's or NOTAM's own words. NOTAMs now come from the FAA and stay up to date through the day."
figures:
  - before:
      light: ./map-before-light.avif
      dark: ./map-before-dark.avif
      alt: "Boston Logan on MyPreflight Map before: runways 04R/22L and 15R/33L in green for the ATIS, and every other runway and taxiway drawn as open, 04L/22R among them."
      caption: "The ATIS and NOTAMs closed all of it, and the map showed none."
    after:
      light: ./map-after-light.avif
      dark: ./map-after-dark.avif
      alt: "The same view now: runway 04L/22R is bright red from end to end, taxiway T and the closed stretches of P and D are red between the runways, and a note above the map says 3 closures are not on the map."
      caption: "Runway 04L/22R and the closed parts of T, P and D, all in red."
  - after:
      light: ./popup-light.avif
      dark: ./popup-dark.avif
      alt: "Runway 04L/22R in red with an outline, and a popup reading Closed: ATIS D, Runway 4 left, 22 right is closed, and NOTAM A5501/26 until 31 March 2099, RWY 04L/22R CLSD. Both names are links."
      caption: "Press the red to see who closes it, until when and in which words."
---

A closed taxiway used to be a line of text somewhere among the NOTAMs, and it was up to you to find it on the chart. NOTAMs also came with your SimBrief plan, so they were as old as the plan. Now the map reads both the ATIS and the NOTAMs, and if either says a runway or taxiway is closed, it's red. In the Airports library and the pinned airport drawer, the popup's links take you straight to that ATIS or NOTAM. What the map can't draw, such as a closure for wide wings only or a NOTAM it can't read for certain, is listed over it, so nothing closed goes unsaid.

A runway in use now keeps its usual asphalt with a light green tint, so red stands out. You can still pick a closed runway. The picker tells you who closes it.
