---
title: "Follow GSX boarding, cargo and deboarding live"
date: 2026-12-03T13:00:00Z
version: "2.143.0"
area: "Briefing"
summary: "With the GSX integration on, the Preflight briefing shows boarding as GSX counts it: passengers, bags and the ULDs in each hold with its trip, and when it should finish. The Arrival briefing does the same for deboarding, and the flight progress card shows the estimated finish."
figures:
  - before:
      light: ./briefing-before-light.avif
      dark: ./briefing-before-dark.avif
      alt: "The second column of the Preflight briefing while boarding: the Fuel card with taxi 0.80 t, trip 60.70 t, contingency 3.00 t, alternate 4.20 t, final reserve 2.90 t and block fuel 71.64 t, then the Loadsheet card with 348 passengers and the weather at New York."
      caption: "While GSX boarded, the briefing showed the fuel and the loadsheet, and nothing of the boarding itself."
    after:
      light: ./briefing-after-light.avif
      dark: ./briefing-after-dark.avif
      alt: "The same column opening with a Boarding card, as counted by GSX: estimated finish 08:41Z, in 11m. Passengers 87/180, done about 08:39Z. Bags 60%. Front hold 12/20 ULDs, trip 3 of 5, done about 08:41Z. Rear hold 16/16 ULDs, trip 4 of 4. The Fuel card follows."
      caption: "The finish is the latest of the passengers and the holds."
  - before:
      light: ./phase-before-light.avif
      dark: ./phase-before-dark.avif
      alt: "The flight progress card while boarding: Boarding in progress, time to off-block 00:20:00 against 08:50Z, the lifecycle track and the Finish boarding button."
      caption: "The progress card counted down to off-block only."
    after:
      light: ./phase-after-light.avif
      dark: ./phase-after-dark.avif
      alt: "The same card with a line under the countdown: Boarding ends about 08:41Z, in 11m, per GSX."
      caption: "GSX's estimated finish sits under the countdown to off-block."
---

Until now GSX boarded and loaded the aircraft out of MyPreflight's sight: you watched the counters in the sim and the time to off-block in the app, and put the two together yourself. The [Transponder](/changelog/transponder/2026-12-03-gsx-turnaround-progress/) now passes along what GSX counts, and the estimate comes from how fast each count has moved so far, so you can read it right next to your off-block time. The figures are GSX's own. It takes the passenger count from SimBrief and simulates its own cargo, so its holds and ULDs won't match the cargo manifest. If GSX or the Transponder stops reporting, the card keeps the last counts with the time they arrived, and drops the estimate.
