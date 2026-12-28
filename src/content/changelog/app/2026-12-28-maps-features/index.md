---
title: "See which way the traffic goes on the airport map"
date: 2026-12-28T11:30:00Z
version: "2.194.0"
area: "Maps"
summary: "Green chevrons lead in to the runway in use for landing and out from the one in use for takeoff. The airport map also turns under two fingers, an airport's page has its type, passengers, sunrise and sunset, and opening an airport brings its weather up to date."
figures:
  - before:
      light: ./before-light.avif
      dark: ./before-dark.avif
      alt: "Boston Logan's page before: the ATIS in the panel gives 04R for arrivals and 33L for departures, and both runways are green on the map."
      caption: "Green said which runways were in use, but not which way."
    after:
      light: ./after-light.avif
      dark: ./after-dark.avif
      alt: "The same page now: green chevrons point in to runway 04R from the south and lead out past 15R, the far end of runway 33L, and the panel has an Info tab."
      caption: "Landing on 04R, taking off from 33L."
  - after:
      light: ./turned-light.avif
      dark: ./turned-dark.avif
      alt: "The map of Boston Logan turned so that runway 33L lies almost level, with the taxiway names still upright and a compass above the filters button."
      caption: "Turn it with two fingers, or drag with Ctrl held. The compass brings north back up."
---

All of this started on [MyPreflight Maps](https://maps.mypreflight.io), and the app's own airport maps were left behind. Now the page of an airport, your pinned airports and the taxi views have it too, so when you taxi out you can turn the map to face the way you're going and still see where the landing traffic comes from. The Airports library also helps when a code is one letter off: it offers the airports you may have meant.
