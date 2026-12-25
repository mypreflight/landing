---
title: "Maps suggests the airport you meant"
date: 2026-12-25T18:00:00Z
version: "1.10.0"
area: "Airports"
summary: "Mistype an airport on MyPreflight Maps and it now lists the closest ones it has. For a code, that's the airports one letter away, with the letter that differs in bold. For a name, it's the closest spellings. On a computer, the map also opens without the splash screen."
figures:
  - before:
      light: ./before-light.avif
      dark: ./before-dark.avif
      alt: "MyPreflight Maps before, with eddd typed in the search. The panel is empty apart from one line saying no airport matches."
      caption: "A mistyped code used to end in an empty panel."
    after:
      light: ./after-light.avif
      dark: ./after-dark.avif
      alt: "MyPreflight Maps now, with eddd typed in the search. Under a small drawing of a folded map with a question mark, the panel says EDDD isn't on the map and lists Frankfurt, Stuttgart, Berlin, Bremen and Cologne, each with the last letter of its code in bold."
      caption: "Frankfurt and Stuttgart come first, because F and S are next to D on the keyboard."
---

ICAO codes look alike within a country, and one wrong key used to leave you with nothing to go on. Now the airport you were after is usually one click away, also when it's the city you misspelled. If nothing comes close, Maps tells you how many airports it has so far, because the one you want may not be in yet.
