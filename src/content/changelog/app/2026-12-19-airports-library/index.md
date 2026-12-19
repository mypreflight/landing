---
title: "The Airports library starts from where you are"
date: 2026-12-19T00:48:00Z
version: "2.168.0"
area: "Airport data"
summary: "The Airports library opens on your flight's airports, the departure and destination drawn with their runways, then the airports you pinned and the ten airports nearest you: from the airport you're at, or in the air from your aircraft."
figures:
  - before:
      light: ./before-light.avif
      dark: ./before-dark.avif
      alt: "The Airports library before: the title, Search any airport by name, IATA or ICAO code, a search box, and under Custom pins four tiles, each a small outline of the airport beside its code and name: BOS Boston Logan Intl, PHL Philadelphia Intl, KEF Reykjavik Keflavik and YYT St. Johns Intl."
      caption: "A search box and the airports you pinned."
    after:
      light: ./after-light.avif
      dark: ./after-dark.avif
      alt: "The Airports library now: Find an airport on a sky band with a search box reading Name, city, IATA or ICAO. Below, Next flight LH405 JFK to FRA: a Departure card for JFK, New York JFK, with 4 runways, the longest 4,423 m, 10 stands and its runways drawn to scale, reading You're here, on the ground since 18:44z, and a Destination card for FRA, Frankfurt Rhein/Main, with 4 runways, the longest 4,000 m and 4 stands. Under them, smaller cards for the destination alternate BRE Bremen, the ETOPS entry KEF Reykjavik and the ETOPS exit YYT St. Johns, then the drawings of four pinned airports."
      caption: "Between flights, your next flight's airports lead, each drawn with its runways."
  - after:
      light: ./nearest-light.avif
      dark: ./nearest-dark.avif
      alt: "Nearest airports from the aircraft, 41°26′N 073°08′W, during AA4912 from Boston to Philadelphia: JFK New York JFK 55 nm, BOS Boston Logan Intl 110 nm, PHL Philadelphia Intl 134 nm, YYR Goose Bay Intl 879 nm, then Gander, St. Johns, Keflavik, Knock, Shannon and Paris Orly at 3,098 nm. Each row shows a small drawing of the airport, the IATA code over the ICAO code, the name, city and country, and the local time, with a pin on the four pinned airports."
      caption: "In the air, the list follows your aircraft."
---

Until now the library was a search box and the airports you'd pinned, so you had to know which airport you were looking for. Now it starts from the flight in front of you: how many runways each end has, the longest of them, how many stands and the time on the ground there, with the alternates and ETOPS airports beside them. In the air the nearest list follows your aircraft and is measured again each time it has moved 25 nm.
