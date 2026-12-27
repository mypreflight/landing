---
title: "Sign in on Maps for NOTAMs, closures and the weather"
date: 2026-12-27T17:30:00Z
version: "1.18.0"
area: "Airports"
summary: "Sign in on MyPreflight Maps with your MyPreflight account and an airport's card shows its NOTAMs, with closed runways and taxiways in red on the map. You also get the latest METAR, TAF and ATIS, with the runways in use in green."
figures:
  - before:
      light: ./map-before-light.avif
      dark: ./map-before-dark.avif
      alt: "Boston on MyPreflight Maps for a visitor: the Weather tab says weather is for signed-in users, and every runway on the map is black."
    after:
      light: ./map-after-light.avif
      dark: ./map-after-dark.avif
      alt: "Boston once signed in: the Weather tab shows wind 210 degrees at 9 knots, visibility 10 miles, few clouds at 4,000 ft and 24 degrees. On the map runway 04L/22R and parts of taxiways T, P and D are red, runways 04R and 33L are green. Green chevrons lead in to 04R and out past the far end of 33L."
      caption: "Red is closed, green is in use. The chevrons show which way aircraft land and take off."
  - after:
      light: ./closure-after-light.avif
      dark: ./closure-after-dark.avif
      alt: "The popup of runway 04L: Closed, then ATIS D with the words Runway 4 left, 22 right is closed, and NOTAM A5501/26 until 10 July 21:00z with RWY 04L/22R CLSD."
      caption: "Press a closed runway or taxiway to read the ATIS or NOTAM that closes it."
  - after:
      light: ./notams-after-light.avif
      dark: ./notams-after-dark.avif
      alt: "The NOTAMs tab of Boston: 3 closures not on the map, then 7 NOTAMs from the FAA, starting with a closed runway and two closed taxiways."
      caption: "A closure the map can't draw is listed above the tab, so you don't miss it."
footnote: "Boston is shown with demo weather and NOTAMs."
---

Until now, Weather and NOTAMs on Maps sent you to the app, and the map drew a closed runway like any other. Press Sign in and the app takes care of it: if you're signed in there already, you come straight back to the same airport and tab. Weather is fetched when you open an airport and kept up to date while it stays open. Some airports publish no METAR or ATIS. A METAR says how old it is, and an ATIS more than 4 hours old isn't shown. The button beside each report picks its source: AviationWeather, or atis.guru and the FAA, for real life, or SayIntentions AI, which is realistic but not the same as real life. The map itself still needs no account. Maps now has its own line under [Signed-in devices](/changelog/app/2026-12-27-maps-in-signed-in-devices/) in the app, where you can sign it out.
