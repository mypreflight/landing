---
title: "Cancel a flight and say why"
date: 2026-12-09T11:42:31Z
version: "2.151.0"
area: "Flight tracking"
summary: "The captain and Operations can cancel a flight from check-in until landing with Cancel flight, at the bottom of the flight page. Pick a reason and add a note. A flight Operations planned can be flown again or dropped, and the cancelled flight stays in your history with its reason."
figures:
  - before:
      light: ./bar-before-light.avif
      dark: ./bar-before-dark.avif
      alt: "The right end of the bar at the bottom of AA4908's flight page after check-in: Records with Timesheet, Activity log and Delay report, then Declare emergency and Report diversion."
      caption: "Nothing on the flight page could end a flight you weren't going to fly."
    after:
      light: ./bar-after-light.avif
      dark: ./bar-after-dark.avif
      alt: "The same end of the bar, with Declare emergency, Report diversion and Cancel flight on a row of their own under the Records links."
      caption: "Cancel flight joins Declare emergency and Report diversion, and works from check-in until landing."
  - after:
      light: ./dialog-light.avif
      dark: ./dialog-dark.avif
      alt: "The Cancel dialog for AA4908: the flight ends here and the aircraft and the pilot are back at BOS, a required reason, a note of up to 280 characters, and because Operations planned the flight, a choice between Fly it again and Drop it, over Keep flight and Cancel flight."
      caption: "A reason is required and the note is optional. On a flight Operations planned, you choose whether it's flown again or dropped."
  - after:
      light: ./cancelled-light.avif
      dark: ./cancelled-dark.avif
      alt: "AA4920 from Boston to Philadelphia in the flight history, marked Cancelled, under a banner reading Cancelled by the pilot, 01JAN, Change of plans, Crew checked in, and the note Swapped to the evening bank, over a timesheet with no block times."
      caption: "The flight stays in your history with who cancelled it, the reason, how far it had got and the note."
footnote: "The dialog was opened for the shot and closed with Keep flight."
---

Until now a flight you couldn't finish, after a simulator crash or with the wrong plan imported, stayed on as your current flight. Cancelling it ends the flight where it is: the aircraft and you are back at the departure airport, and only you and Operations see why.

Flights left behind now settle themselves too. One checked in but not boarded within 24 hours is cancelled as "Not boarded within 24 hours", and one left between boarding and landing is cancelled as "Left unfinished" about 24 hours after its scheduled on-block. One that landed but never reached the stand is closed 24 hours after anyone last did something on it, with the aircraft and you at the airport it landed at, and with no block time it counts towards no statistics, passport stamp or postcard.
