---
title: "Pinned airports open in a drawer, and every map is a chart"
date: 2026-12-22T16:59:48Z
version: "2.176.0"
area: "Briefing"
summary: "Your pinned airports sit at the foot of every pilot page. A card opens a drawer over the page with the airport's weather, forecast, ATIS, NOTAMs and chart, and every map in the app draws that chart: runways tinted by the ATIS and your flight, an oval at each runway end, terminals and stands."
figures:
  - before:
      light: ./bar-before-light.avif
      dark: ./bar-before-dark.avif
      alt: "The Airports library before, with AA4908 from Boston to Philadelphia checked in. The side menu's Airports panel lists Airports library, then Pinned: BOS Boston Logan Intl, PHL Philadelphia Intl, JFK New York JFK and FRA Frankfurt Rhein/Main. The page shows Find an airport, then Your flight AA4908 BOS to PHL with the departure, BOS, 6 runways, longest 3,073 m, 175 stands, and the destination, PHL, 4 runways, longest 3,202 m, 140 stands, and JFK as destination alternate. Nothing sits under the view."
      caption: "Your pins sat in the side menu, and the bar under the view showed only on the flight page."
    after:
      light: ./bar-after-light.avif
      dark: ./bar-after-dark.avif
      alt: "The same page now. The side menu is the rail alone, and under the view a row of cards: BOS, KBOS, DEP, Boston Logan Intl; PHL, KPHL, ARR, Philadelphia Intl; JFK, KJFK, ALTN, New York JFK; and FRA, EDDF, Frankfurt Rhein/Main."
      caption: "The same cards at the foot of every pilot page, your flight's airports first with their role."
  - after:
      light: ./drawer-after-light.avif
      dark: ./drawer-after-dark.avif
      alt: "The drawer open on Boston over AA4908's briefing. Its tabs are All airports and the BOS, PHL, JFK and FRA cards, under the heading Boston, United States of America, KBOS, Departure airport of AA4908, local time 08:20 EDT, with Open in Airports library and the pin. Observation, VFR, from AviationWeather: METAR observed 11:54Z, 26 min ago, wind 210° 9 kt from the south-southwest, visibility 10 statute miles or more, a few clouds at 4,000 ft, no weather, 24 °C with dew point 16 °C, 30.00 inHg or QNH 1016 hPa, and the raw METAR. Forecast: TAF issued 11:20Z, valid to 09 JUL 18:00Z, VFR throughout. ATIS: Information Delta from SayIntentions AI, updated 11:30Z, with Runways in use: 04R for arrivals, 09 for departures and 04L, your departure runway, not in use, each with its head and crosswind, then the ATIS text and NOTAMs 0. The chart on the right says Your stand: B26 and wind 210° 9 kt."
      caption: "A card opens the airport over the page you're on, and its tabs are the same cards."
  - after:
      light: ./chart-boston-after-light.avif
      dark: ./chart-boston-after-dark.avif
      alt: "Boston's chart, widened. Runways 04R and 09, the ATIS's arrival and departure runways, are outlined and tinted green with green ovals. 04L, AA4908's departure runway, is outlined and tinted orange. Every other runway end has a maroon oval with its designator and course: 15R 150°, 15L 150°, 22R 220°, 22L 220°, 33R 330°, 27 270°, 33L 330°, 14 140° and 32 320°. Each runway is asphalt with its threshold and touchdown marks and its length, 2397 m, 3050 m, 3073 m, 2134 m, 1524 m, and 779 m beside the narrow 15L. Terminals are steel blue with their stands named on light patches, and the indigo B26 DEP pin marks your stand."
      caption: "Green for the ATIS, orange for your runway, and an oval at each runway end."
  - after:
      light: ./chart-frankfurt-after-light.avif
      dark: ./chart-frankfurt-after-dark.avif
      alt: "Frankfurt's chart. The arrival ATIS's 25R and 25L and the departure ATIS's 25C and 18 are outlined in green with green ovals; 07L, 07C and 07R keep maroon ovals. Lengths read 2800 m and 4000 m along the runways, and Terminal 1 and Terminal 3 are steel blue."
      caption: "Frankfurt's two ATIS put four runways in green."
  - after:
      light: ./chart-warsaw-after-light.avif
      dark: ./chart-warsaw-after-dark.avif
      alt: "Warsaw's runway 29 close up: yellow chevrons fill its displaced threshold before the maroon 29 288° oval. Runways 11/29 and 15/33, the ATIS's arrival and departure runways, are tinted green, with 3690 m along 15/33."
      caption: "A displaced threshold shows its chevrons."
  - after:
      light: ./chart-new-york-after-light.avif
      dark: ./chart-new-york-after-dark.avif
      alt: "New York JFK's chart, the destination alternate of AA4908. JFK has no ATIS, so every runway end has a grey oval: 13L, 13R, 31L, 31R, 22L, 22R, 04L and 04R. Lengths read 3048 m, 4423 m, 3682 m and 2560 m."
      caption: "Without an ATIS, the ovals stay grey."
  - after:
      light: ./runway-popup-after-light.avif
      dark: ./runway-popup-after-dark.avif
      alt: "Runway 22R's popup at Boston: 220°, 2397 × 46 m, Not in use in the ATIS, Asphalt, and a Set as departure runway button."
      caption: "A runway end opens its runway, and at your departure it offers to set it."
  - after:
      light: ./stand-popup-after-light.avif
      dark: ./stand-popup-after-dark.avif
      alt: "Stand C22's popup at Boston: Terminal C, Gate, Straight-in, No services recorded, and a Set as departure stand button. Below it, the indigo B26 DEP pin."
      caption: "A stand at your departure can become your stand."
  - after:
      light: ./stand-services-after-light.avif
      dark: ./stand-services-after-dark.avif
      alt: "Stand 445's popup at Frankfurt: Terminal 1, Remote, Angled, Passenger, with Stairs, GPU, Fuel truck and Marshaller."
      caption: "Every stand lists the services it has."
  - before:
      light: ./tracking-before-light.avif
      dark: ./tracking-before-dark.avif
      alt: "The tracking globe zoomed onto Logan for AA4908 before: terminal names in amber, stand B26 as a green dot, grey runways with dark designator plates, and 04L in indigo with its plate."
      caption: "Amber terminals, a stand dot and indigo runway plates."
    after:
      light: ./tracking-after-light.avif
      dark: ./tracking-after-dark.avif
      alt: "The same view now: steel blue terminals, the B26 pin, asphalt runways with their paint and lengths, maroon ovals at every end and 04L, the departure runway, in orange."
      caption: "The same chart, with ovals and lengths that grow as you zoom in."
  - before:
      light: ./picker-before-light.avif
      dark: ./picker-before-dark.avif
      alt: "Select departure runway for AA4908 before: the ATIS from SayIntentions AI, wind 210/09, and the runways listed with 04L selected, 04R marked ATIS D ARR and 09 ATIS D DEP. The map beside it draws 04L in indigo, the other runways grey with dark plates, and the terminals in amber."
      caption: "The runway picker had a map of its own."
    after:
      light: ./picker-after-light.avif
      dark: ./picker-after-dark.avif
      alt: "The same picker now: the same list, and a map drawn as the chart, with 04L in orange, maroon ovals, lengths on each runway and steel blue terminals."
      caption: "The runway picker draws the same chart."
  - before:
      light: ./stand-picker-before-light.avif
      dark: ./stand-picker-before-dark.avif
      alt: "Select parking stand for AA4908 before: the stands listed from B22 to B26, with B26, Gate, No air bridge, selected, beside a map of Terminal B in amber with each stand as a green dot and B26 filled."
      caption: "Stands were dots around an amber terminal."
    after:
      light: ./stand-picker-after-light.avif
      dark: ./stand-picker-after-dark.avif
      alt: "The same stand picker now: the same list, and a map with Terminal B in steel blue, each stand named on a light patch and B26 in indigo."
      caption: "Stands are their names, and the one you pick is indigo."
  - before:
      light: ./operations-before-light.avif
      dark: ./operations-before-dark.avif
      alt: "Operations' Airport area and runways map for Boston before: grey runways with dark designator plates."
      caption: "Operations' airport layout drew plain runways."
    after:
      light: ./operations-after-light.avif
      dark: ./operations-after-dark.avif
      alt: "The same map now: asphalt runways with their paint, maroon ovals with their courses, and lengths from 779 m to 3073 m."
      caption: "Operations see the airport as pilots do."
  - before:
      light: ./live-map-before-light.avif
      dark: ./live-map-before-dark.avif
      alt: "The live map with Boston open before. The card reads Boston Logan Intl, 4 leaving and 0 heading here: AA4908 and AA4909 to PHL at the gate, AA4912 in the air and AA4913 taxiing in, with 6 runways, 7 terminals, 110 gates and 175 stands. The map draws the terminals in amber, the stands as dots and the runways grey with small labels."
      caption: "The live map drew its own airport."
    after:
      light: ./live-map-after-light.avif
      dark: ./live-map-after-dark.avif
      alt: "The same live map now, Boston drawn as the chart: steel blue terminals, asphalt runways with their lengths and maroon ovals at every end."
      caption: "The same chart on the live map."
  - before:
      light: ./library-before-light.avif
      dark: ./library-before-dark.avif
      alt: "Boston Logan Intl in the Airports library before: the METAR and TAF in two boxes, then the Runways, Terminals, Parking stands, Gates and NOTAMs tabs listing 04L/22R, 04R/22L, 09/27 and 14/32, beside an Airport area and runways map with grey runways and dark designator plates."
      caption: "Raw reports, then the tabs and a map."
    after:
      light: ./library-after-light.avif
      dark: ./library-after-dark.avif
      alt: "The same airport now, laid out as the drawer: Observation, VFR, and Forecast on the left, and on the right ATIS Information Delta with 04R for arrivals and 09 for departures, then NOTAMs 0, No NOTAMs in force at KBOS."
      caption: "The airport page takes the drawer's layout."
  - after:
      light: ./library-tabs-after-light.avif
      dark: ./library-tabs-after-dark.avif
      alt: "Further down the same page: the Runways, Terminals, Parking stands and Gates tabs, with wind components from the METAR, 210° 9 kt, and arrivals and departures from ATIS D, 04R marked ATIS D ARR and 09 ATIS D DEP, beside the chart with 04L in orange and 04R and 09 in green."
      caption: "Below, the tabs sit beside the chart."
footnote: "The runway and stand pickers were opened for the shots and closed without setting anything."
---

Your pins used to sit in the side menu, the bar under the view showed only on the flight page, and a card took you away to the Airports library. The drawer opens where you are instead, so the departure and an alternate are one click apart, and Escape or a click on the dimmed page puts it away. Every pinned airport loads ahead, so its weather is there when you open it, though an airport no active flight uses shows its last stored reports, with their age.

The chart reads the ATIS: a runway it puts in use is outlined and tinted green, your own runway orange, or a stronger green when the ATIS gives it to you for the same use, and a runway it calls closed is outlined red. Each runway end carries its designator and course, the way an airport chart labels it, in an oval that is green when the ATIS uses the runway, maroon when it doesn't and grey at an airport without an ATIS. Open a runway end or a stand to see what's recorded about it and, at your departure or destination, set it for your flight. The tracking globe, the runway and stand pickers, Operations' airport layout, the live map and the Airports library all draw this chart.
