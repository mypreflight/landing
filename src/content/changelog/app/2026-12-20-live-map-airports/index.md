---
title: "See airport layouts and the latest arrivals on the live map"
date: 2026-12-20T19:30:00Z
version: "2.172.0"
area: "Maps"
summary: "Zoomed in, the live map now outlines every airport in view, and an airport's card can load its runways, terminals, gates and stands onto the map, framing the airfield under a smaller card. While nobody is on a public flight, the panel lists the latest arrivals instead of an empty sky."
figures:
  - before:
      light: ./arrivals-before-light.avif
      dark: ./arrivals-before-dark.avif
      alt: "The live map before, with no public flights in the air: the panel reads 0 live, 0 in view, and Nobody is on a public flight right now. Airports stay on the map., with nothing under it."
    after:
      light: ./arrivals-after-light.avif
      dark: ./arrivals-after-dark.avif
      alt: "The live map now, with no public flights in the air: under the same message, Latest arrivals lists AA4914, AA4915, AA4916, AA4917, AA4918 and AA4919, American Airlines, BOS to PHL, on block at 14:41 UTC today, and AA4905 at 14:31 UTC today, each with the American Airlines tail fin."
    caption: "With nobody in the air, the panel lists who came on block last."
  - before:
      light: ./airport-before-light.avif
      dark: ./airport-before-dark.avif
      alt: "Before: zoomed in on Frankfurt with its card open above the airport's point: EDDF, FRA, Frankfurt Rhein/Main, Frankfurt, Germany, local time 16:12 CET, live from here 1, live to here 0, and LH880 to CDG in the air. Below it only the base map's grey runways and taxiways."
    after:
      light: ./airport-after-light.avif
      dark: ./airport-after-dark.avif
      alt: "Now: Frankfurt outlined in indigo under its card, with its runways drawn and labelled 07L and 25R, 07C and 25C, 07R and 25L, and 18, and its two terminals in amber. The card is shorter: EDDF, FRA, Frankfurt Rhein/Main, Frankfurt, Germany, 16:12 CET, 1 leaving, 0 heading here, LH880 to CDG in the air, and 4 runways, 2 terminals, 3 gates, 4 stands, with a Hide button."
    caption: "Runways, terminals, gates and stands on request, with the airport framed under a smaller card."
  - after:
      light: ./stands-light.avif
      dark: ./stands-dark.avif
      alt: "Close in at Philadelphia: the terminal piers in amber, gates A14, B6, B15, C25, D9 and E15 as amber rings and stands A14AIRBUS, B6, C25, D13 and E15 as dots, each named, and AA4913, N78881, taxiing in at the bottom."
    caption: "Zoom in further for every gate and stand by name."
---

Until now, zooming in on an airport showed only its point, and its card sat on the airfield you wanted to see. Now each airport in view draws its outline once you're close, and Show runways, gates and stands on its card puts them on the map and frames the airport below the card. They stay drawn after you close the card, until you hide them. The card itself is smaller: the local time sits beside the city, and an airport with no live flights says so in one line. When nobody is on a public flight, the panel lists the eight flights that came on block last, each one click from its flight page.
