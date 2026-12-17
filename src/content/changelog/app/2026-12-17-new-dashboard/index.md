---
title: "Your dashboard opens on your flight or where you are"
date: 2026-12-17T14:47:00Z
version: "2.162.0"
area: "Dashboard"
summary: "Your dashboard now opens on your flight, with your aircraft on a globe that grows into the tracking map. Between flights it opens on the airport you're at, replaying your last arrival. Your activity leads with lifetime block time, sends your distance to the Moon and back, and shows the last 7 days flight by flight."
figures:
  - before:
      light: ./current-flight-before-light.avif
      dark: ./current-flight-before-dark.avif
      alt: "The top of the dashboard during LH102: a Current flight card with a small globe strip showing the aircraft just out of JFK on a dashed line to FRA, then LH102, D-AIMG, JFK New York to FRA Frankfurt, 16:08Z est. on-block, 356 nm flown and 2,991 nm to go, est. block 2h 58m against 3h 18m scheduled, In cruise over a segmented bar, Next step: Report arrival and Manage. Current rotation, Postcards and Your activity cards fill a column on the right."
      caption: "The current flight card showed a strip of map over one row of figures and a bar of unnamed steps."
    after:
      light: ./current-flight-after-light.avif
      dark: ./current-flight-after-dark.avif
      alt: "Under Good afternoon, Rick, the new Current flight card across the dashboard: the Lufthansa fin and LH102 very large, New York to Frankfurt, New York JFK and Frankfurt Rhein/Main, and D-AIMG in the corner. Then 16:08Z est. on-block, 356 nm flown with 2,991 nm to go, and 2h 58m est. block against 3h 18m scheduled. Over a cloud rule: In cruise, time to arrival 1h 31m, the stages Check-in 12:00Z, Boarding 12:40Z, Taxi out 13:10Z, Cruise estimated at 2h 25m, Taxi in estimated at 15:50Z and Offboarding at 16:08Z, then Next step: Report arrival and Manage. A globe rises out of the card's top edge with the route from JFK across the Atlantic to FRA."
      caption: "The flight number leads, and clicking the globe opens its tracking map."
  - before:
      light: ./dashboard-before-light.avif
      dark: ./dashboard-before-dark.avif
      alt: "The top of the dashboard after LH40: a Current flight card with a small map of New York JFK, the local time 03:00, aircraft D-AIMD and 05:15:09 on the ground since on-block at 02:45Z, with Current rotation and Current location cards in a column on the right."
      caption: "Between flights, the card showed a small map of the airport, and a second card repeated where you were."
    after:
      light: ./dashboard-after-light.avif
      dark: ./dashboard-after-dark.avif
      alt: "Under Good morning, Rick, the new Current location card across the dashboard: JFK, New York JFK, local time 03:00 UTC-5, 05:15:10 on the ground since 02:45Z and D-AIMD, an Airbus A330-900. A globe rises out of the card's top edge with the great circle from FRA to JFK, and the footer reads Arrived from FRA on LH40, 3,350 nm, with New travel and Airport details."
      caption: "One card for the airport you're at, under the sky at its local time."
  - after:
      light: ./activity-light.avif
      dark: ./activity-dark.avif
      alt: "Your activity: total block time 27 h 22 m, a whole day gate to gate, since the first flight on 01JAN, then 9 flights, 120 t fuel burned, 7 airports and 4 countries. A tile draws the Earth and the Moon, with 8,310 nm flown, 38% of the way around the Earth, 2% of the way to the Moon and back and 406,809 nm to go. Below, the last 7 days from 27 December: waiting at BOS, AA4905 from Boston to Philadelphia on 1 January, a 9h00 flight overnight into 2 January, and the Now line at 08:00Z."
      caption: "Each flight sits at its real block times and opens its flight history."
---

The dashboard used to show your flight, or the airport you were at, in a small map with the details squeezed underneath. Now the top of the page is one card under the sky at the local time. In the air, the flight number leads, every stage is named with its time, and the globe shows how far along the route your aircraft is. Click it and it grows into the tracking map and flies straight on to the aircraft. On the ground, the globe's buttons dive down to your stand, or to the airport when you have none, and replay the flight or your last arrival.

Your activity no longer squeezes the week into one bar per day: every flight in the last 7 days appears at its real off-block and on-block times, with its block time, flight number and route, and the airport you waited at between flights. The flight you're on is there too, from check-in: dashed while it's still ahead, filling in as you fly it. The other dashboard cards now share the briefing's tinted style.
