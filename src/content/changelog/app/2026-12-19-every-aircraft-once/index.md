---
title: "See every aircraft you've flown, once each"
date: 2026-12-19T03:00:00Z
version: "2.169.0"
area: "App"
summary: "Aircraft history now shows each airframe you've flown once, grouped by airline, with its routes, your flights and block time on it, the days you flew it and where it stands now. An aircraft's page lists every flight you flew on it, draws its routes on a globe and says whether it has moved since you left it."
figures:
  - before:
      light: ./before-light.avif
      dark: ./before-dark.avif
      alt: "Aircraft history before: a table with a row per flight and the columns Aircraft, Type, Route, Operator and Livery, each row with a View link: LX-VCA, a Boeing 747-400F from FRA to JFK on CV2015 for Cargolux, then N767CX, N78881, D-AIMK, D-AIMF and F-GKXA, then D-AIDA twice, an Airbus A321-200 in Sunshine (2024) livery from FRA to JFK on DE1015 and on DE1014, then D-AIMD and D-AIMG."
      caption: "A row per flight, so a tail you flew twice appeared twice."
    after:
      light: ./after-light.avif
      dark: ./after-dark.avif
      alt: "Aircraft history now: a sky band reading The aircraft you've flown, with 23 airframes, 6 types, 5 airlines and 27h 22m of block time, a search box reading Registration, type, airline or airport, and chips for All, AA, AF, CV, DE and LH. Below, Cargolux, 1 airframe and 1 flight: the LX-VCA card, a Boeing 747-400F in Cargolux (2019) livery standing in its plate, flown FRA to JFK, 1 flight, not yet off block, with you on CV2015, checked in. Then American Airlines, 14 airframes, 15 flights and 10h 37m, its first cards N767CX, N78881, N730AN and N729AN."
      caption: "One card per airframe, by airline, with your totals, a search and a chip for each airline."
  - after:
      light: ./lineup-light.avif
      dark: ./lineup-dark.avif
      alt: "The American Airlines line-up, eight cards in two rows, each Boeing standing on the same line in its plate. N767CX, a 767-200ER flown FRA to JFK, and N78881, flown FRA to JFK and BOS to PHL, are both checked in, on AA2019 and AA2018. N730AN, N729AN, N727AN, N726AN and N725AN were each flown once from BOS to PHL, 1h 31m on 01JAN, and are now at PHL, where you left them. N728AN, flown the same way, is now at JFK, left at PHL on 01JAN."
      caption: "Each card says whether the aircraft is still where you left it. N728AN has moved on to JFK."
  - before:
      light: ./before-detail-light.avif
      dark: ./before-detail-dark.avif
      alt: "N728AN's page before: the Boeing 777-300ER beside its registration, a row of specifications from type code B77W to the Stand Up To Cancer (2023) livery, then cards for the base airport, JFK New York JFK, the current status, Idle at JFK, and the technical status, Airworthy with no open MEL items or deferred defects, and the cargo hold below."
      caption: "Specifications and status, and nothing about your flights on it."
    after:
      light: ./after-detail-light.avif
      dark: ./after-detail-dark.avif
      alt: "N728AN's page now: a sky band with N728AN, Boeing 777-300ER, American Airlines and Stand Up To Cancer (2023), the aircraft standing on the band's cloud line, then 1 flight, 1h 31m of block time, flown 01JAN, and Now at New York JFK. You left it at Philadelphia Intl on 01JAN. Below, Your flights with N728AN lists AA4917 from BOS to PHL, 1h 31m on 01JAN, and under it the specifications: B77W, Mach 0.84, 43,000 ft, Heavy, SELCAL AC-DE, not ETOPS certified and based at JFK, New York JFK. Beside them, Routes flown shows a globe with the route from Boston to Philadelphia, and the cargo hold runs below."
      caption: "Your flights on it, its routes, and where it is now against where you left it."
---

Until now the page was a table with a row for every flight, so a tail you flew three times took three rows, and nothing said where the aircraft went after you handed it over. Each airframe now has one card, the aircraft standing on the same line as the rest of the fleet, and a search finds any registration, type, livery, flight number or airport. Aircraft keep moving between your flights, so every card and every aircraft's page compares where it is now with where your last flight with it landed.
