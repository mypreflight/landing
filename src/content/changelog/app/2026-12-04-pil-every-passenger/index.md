---
title: "See every passenger on the PIL, beside the seat map"
date: 2026-12-04T23:19:49Z
version: "2.144.0"
area: "Briefing"
summary: "The briefing's PIL now lists every passenger by seat, with their class and PNR and no-shows marked, not only those with a special service request. On a wide screen the seat map sits beside it: point at a passenger to see their seat, or at a seat to find the passenger. A request such as UMNR narrows both."
figures:
  - before:
      light: ./before-light.avif
      dark: ./before-dark.avif
      alt: "The PIL of a Boeing 777-300ER with 296 passengers: four cabin counts, ten request chips over two rows, and a table of the 42 passengers with a special service request, with columns for seat, passenger, cabin and request."
      caption: "The PIL listed only the passengers with a special service request."
    after:
      light: ./after-light.avif
      dark: ./after-dark.avif
      alt: "The same PIL with all 296 passengers: the count and the cabin breakdown on one line beside a Request select, the seat map of the 777 on the left, and a table of every passenger by seat with their class, request code and PNR."
      caption: "Every passenger, seat by seat, with the seat map beside the list."
  - after:
      light: ./pointing-light.avif
      dark: ./pointing-dark.avif
      alt: "The pointer on the row for seat 02D, an unaccompanied minor in First: the row is shaded and seat 2D on the seat map is enlarged and outlined."
      caption: "Point at a passenger and their seat lights up. Point at a seat and the list scrolls to its passenger."
  - before:
      light: ./request-before-light.avif
      dark: ./request-before-dark.avif
      alt: "The PIL with the UMNR chip picked: five unaccompanied minors, each with the request spelled out next to its code."
      caption: "A request was one of ten chips above the list."
    after:
      light: ./request-after-light.avif
      dark: ./request-after-dark.avif
      alt: "The PIL with UMNR, Unaccompanied minor (5), picked in the Request select: the five passengers in the table and only seat 2D amber in the First cabin of the seat map."
      caption: "The Request select narrows the list and the seat map to one code."
---

Until now the PIL left out everyone without a special service request, so it couldn't tell you who was sitting in a given seat. It now carries the whole manifest, and the seat map shows at a glance where in the cabin the passengers who need help are seated.
