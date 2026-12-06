---
title: "Open your whole fuel plan from the briefing"
date: 2026-12-06T00:00:00Z
version: "2.149.0"
area: "Briefing"
summary: "The Fuel card now leads with block fuel, endurance and landing fuel, and opens a fuel plan: the fuel breakdown in the flight plan's order, fuel on board along the route, fuel per phase, the ETP sector with its critical fuel, the alternates and what if. In cruise, a fuel check reads your reports against the plan."
figures:
  - before:
      light: ./card-before-light.avif
      dark: ./card-before-dark.avif
      alt: "The Fuel card for LH83 from Frankfurt to New York on the preliminary loadsheet: a ladder from taxi 0.80 t and trip 42.77 t to block fuel 51.66 t and 4.54 t at the alternate."
      caption: "The card was the fuel ladder and nothing else."
    after:
      light: ./card-after-light.avif
      dark: ./card-after-dark.avif
      alt: "The same card leading with 51.66 t of block fuel beside a fuel truck, then an endurance of about 9:28, 8.1 t of landing fuel and a 2.4 t final reserve with KBOS as the alternate, and a Fuel plan link."
      caption: "The figures you check first, with the full fuel plan one click away."
  - after:
      light: ./panel-light.avif
      dark: ./panel-dark.avif
      alt: "The fuel plan panel for LH83: block fuel 51.66 t, takeoff fuel 50.86 t, landing fuel 8.09 t at KJFK, endurance 9:28 at 5.46 t/h, cost index 30, levels FL360, FL370 and FL400, and the fuel breakdown from trip 42.77 t to block fuel 51.66 t."
      caption: "The fuel breakdown follows the flight plan, from trip fuel to the minimum, takeoff and block fuel."
  - after:
      light: ./route-light.avif
      dark: ./route-dark.avif
      alt: "Fuel on board falling from 50.86 t to 8.09 t at KJFK with the ETP sector shaded, fuel per phase, and the ETP sector fuel plan from 5406N 02112W to 5253N 04455W with a critical fuel of 21.10 t against 26.16 t at the equal-time point."
      caption: "On an ETOPS crossing, the ETP sector shows the critical fuel at each equal-time point against the fuel you'll have there."
---

Until now the Fuel card showed the loadsheet's ladder, and the rest of the flight plan's fuel figures sat in the OFP text. The fuel plan puts them in one place: the fuel you'll have at every point of the route, what each phase of the flight burns, and on an ETOPS crossing whether the fuel at each equal-time point covers the critical diversion. Airline crews check their fuel against the plan at set waypoints, and in cruise the fuel check does the same with your reports, projecting your landing fuel from the trend so you see early when a stronger headwind starts eating into the reserves.
