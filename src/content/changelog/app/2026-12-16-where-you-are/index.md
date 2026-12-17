---
title: "See where you are and how far you've flown"
date: 2026-12-16T15:12:57Z
version: "2.162.0"
area: "Dashboard"
summary: "Between flights, your dashboard opens on the airport you're at, with a globe replaying your last arrival, the local time and your time on the ground. Your activity leads with your lifetime block time, sends your distance flown to the Moon and back, and lays out the last 7 days flight by flight."
figures:
  - before:
      light: ./dashboard-before-light.avif
      dark: ./dashboard-before-dark.avif
      alt: "The top of the dashboard after LH40: a Current flight card with a small map of New York JFK, the local time 03:00, aircraft D-AIMD and 05:15:09 on the ground since on-block at 02:45Z, with Current rotation and Current location cards in a column on the right."
      caption: "The current flight card showed a small map of the airport, and a second card repeated where you were."
    after:
      light: ./dashboard-after-light.avif
      dark: ./dashboard-after-dark.avif
      alt: "The new Current location card across the dashboard: JFK, New York JFK, local time 03:00 UTC-5, 05:15:09 on the ground since 02:45Z and D-AIMD, an Airbus A330-900. A globe rises out of the card's top edge with the great circle from FRA to JFK, and the footer reads Arrived from FRA on LH40, 3,350 nm, with New travel and Airport details."
      caption: "One card for the airport you're at, under the sky at its local time."
  - after:
      light: ./activity-light.avif
      dark: ./activity-dark.avif
      alt: "Your activity: total block time 27 h 22 m, a whole day gate to gate, since the first flight on 01JAN, then 9 flights, 120 t fuel burned, 7 airports and 4 countries. A tile draws the Earth and the Moon, with 8,310 nm flown, 38% of the way around the Earth, 2% of the way to the Moon and back and 406,809 nm to go. Below, the last 7 days from 27 December: waiting at BOS, AA4905 from Boston to Philadelphia on 1 January, a 9h00 flight overnight into 2 January, and the Now line at 08:00Z."
      caption: "Each flight sits at its real block times and opens its flight history."
---

The dashboard used to show the airport you were at in a small map, with a second card beside it saying the same thing. Now the airport leads the page. The sky over it follows the local time there, and the globe's buttons dive down to your stand, or to the airport when you have none, and replay the arrival. Your activity no longer squeezes the week into one bar per day: every flight in the last 7 days appears at its real off-block and on-block times, with its block time, flight number and route, and the airport you waited at between flights. The flight you're on is there too, from check-in: dashed while it's still ahead, filling in as you fly it. The other dashboard cards now share the briefing's tinted style.
