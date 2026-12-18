---
title: "Find any flight you've flown, month by month"
date: 2026-12-18T20:55:00Z
version: "2.167.0"
area: "Maps"
summary: "Flight history now shows every flight you've flown at once, grouped by month with each month's block time. Search by flight number, airport or city, or pick an airline, and the globe follows with the path you flew on each one. A stamp marks your first landing in each city, and cancelled flights are left out."
figures:
  - before:
      light: ./before-light.avif
      dark: ./before-dark.avif
      alt: "Flight history as a narrow list of 4 flights over a grey globe: AA4917 and AA4905 from BOS to PHL, LH40 from FRA to JFK, and AA4920 from BOS to PHL marked Cancelled, Change of plans, each dated 01JAN. LH40 is pointed at, so its track from Frankfurt to New York is indigo."
      caption: "Ten flights at a time, cancelled ones included, with only the date beside each."
    after:
      light: ./after-light.avif
      dark: ./after-dark.avif
      alt: "Flight history with 3 flights, a search box reading Find a flight, airport or city, and the chips All, AA and LH. Under January 2026, 3 flights and 12h 02m: LH40 FRA to JFK, Frankfurt to New York, 9h 00m, with a first-landing stamp; AA4917 BOS to PHL, Boston to Philadelphia, 1h 31m; AA4905 BOS to PHL, 1h 31m, with a first-landing stamp. The globe sits on a pale blue sky, with LH40's track in indigo."
      caption: "Every flight at once, a month at a time, with its block time and both cities."
---

Flight history used to load ten flights at a time, so finding an older trip meant scrolling until it turned up, and the globe drew only the flights the list had loaded. Now the whole logbook is there at once. Type part of a flight number, an airport or a city, accents optional, and the list narrows as you type; pick an airline, and the list and the globe fade to its flights. Each month adds up its flights and block time, and each route on the globe follows the path you flew rather than a straight line between the airports.

The postcard stamp beside a flight marks the one that first brought you to its city. Cancelled flights no longer sit among the flights you finished.
