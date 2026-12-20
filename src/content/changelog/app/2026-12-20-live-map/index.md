---
title: "See every public flight and airport on one live map"
date: 2026-12-20T15:41:00Z
version: "2.171.0"
area: "Maps"
summary: "The live map now shows every public flight from check-in to on-block, and every airport we hold. The panel lists the flights in view by phase with each airline's tail fin; pick one to see the path it has flown and pin it with its aircraft's drawing, altitude, ground speed and track."
figures:
  - before:
      light: ./before-light.avif
      dark: ./before-dark.avif
      alt: "The map page before: Follow flights live, a card over a still world map listing LH880 FRA to CDG in cruise, AA4909, AA4910, AA4911, AA4912 and AA4913 from BOS to PHL with their statuses, and under it a Flight ID box and a Track flight button."
      caption: "A list of flights over a map that showed none of them."
    after:
      light: ./after-light.avif
      dark: ./after-dark.avif
      alt: "The live map now: the North Atlantic, with AA4912 labelled with its American Airlines fin and N724AN off the US east coast, LH880, D-AIML, near Frankfurt, and airports as points and numbered clusters. The panel on the left reads 5 live, 5 in view, with AA4912 pinned at the top: Boston to Philadelphia, a drawing of the Boeing 777-300ER, B77W · N724AN, FL330, 347 kt, track 244°, and a Track flight button. Below it, At the gate: AA4908 checked in and AA4909 boarding; In the air: AA4912 and LH880 at FL260, 456 kt; Taxiing in: AA4913."
      caption: "Every aircraft where it is, the flights in view by phase, and the one you picked pinned on top."
  - after:
      light: ./track-light.avif
      dark: ./track-dark.avif
      alt: "Zoomed in on the US northeast with AA4912 picked: its path drawn in indigo from Boston past Providence and Hartford to the aircraft near New Haven, with KJFK and KPHL below. The panel reads 5 live, 4 in view, with AA4912 pinned at the top and the flights in view listed by phase."
      caption: "Pick a flight to see the path it has flown so far."
  - after:
      light: ./airport-light.avif
      dark: ./airport-dark.avif
      alt: "The globe with the PHL card open above Philadelphia: KPHL · PHL, Philadelphia Intl, Philadelphia, United States of America, local time 08:51 GMT-5, live from here 0, live to here 4, and the four flights: AA4908 and AA4909 from BOS at the gate, AA4912 from BOS in the air and AA4913 from BOS taxiing in. The panel shows the search for Philadelphia, with one airport found."
      caption: "Pick an airport for its local time and the live flights on their way."
---

Until now the map page was a list of flight numbers and statuses over a world map that showed none of them, so you had to open a flight to see where it was. Now every aircraft sits where its Transponder last placed it, labelled with its airline's fin and registration, and the list follows what you're looking at: zoom in on Boston and it lists only the flights there. Pick one and the map draws the path it has flown so far. With more than 80 flights in view, the panel sums them up by phase, busiest airport and airline instead of listing each one. The search takes a flight number, an airline, an airport or a flight ID, so a link-only flight still opens from the same box.
