---
title: "Each flight is released to the captain who flies it"
date: 2026-12-21T10:30:00Z
version: "2.175.0"
area: "Flight tracking"
summary: "Operations now release each flight to its captain, found by license ID or by the email the pilot signs in with, and can give it to another pilot until check-in. Only that captain can check in. Your next scheduled flight is the earliest one released to you, and another pilot's flight says whose it is."
figures:
  - before:
      light: ./release-before-light.avif
      dark: ./release-before-dark.avif
      alt: "The Release flight dialog for AA4907 from Boston (BOS) to Philadelphia (PHL), departing at 01-01-2026 13:15. It says the pilot will be able to start the flight plan after release, over Cancel and Release flight AA4907."
      caption: "Releasing only confirmed the flight, and any pilot could check in to it."
    after:
      light: ./release-after-light.avif
      dark: ./release-after-dark.avif
      alt: "The same dialog now, with a Captain's license ID or email field holding alan.doe@example.com and the pilot it found below it: Alan Doe, license UK-34560, alan.doe@example.com. It says only the captain will be able to start the flight plan."
      caption: "Type the pilot's license ID or email, and the pilot it finds is the captain."
  - before:
      light: ./header-before-light.avif
      dark: ./header-before-dark.avif
      alt: "The Operations page of AA4906, Ready, from Boston to Philadelphia: aircraft Boeing 777-300ER, registration N78881, scheduled departure 01JAN 13:15z, passenger service, public tracking, from SimBrief."
      caption: "Nothing on a ready flight's page said who would fly it."
    after:
      light: ./header-after-light.avif
      dark: ./header-after-dark.avif
      alt: "The same page now, with Captain Rick Doe UK-31270 first among the figures and a Change captain button beside the tracking buttons."
      caption: "The captain beside the aircraft, and Change captain until check-in."
  - before:
      light: ./pilot-before-light.avif
      dark: ./pilot-before-dark.avif
      alt: "LH81 from Frankfurt to New York, ready for check-in, 01:29:51 to off-block at 09:00z, as Rick Doe sees it: the next step reads Ready to check in? with a Check in for flight button."
      caption: "Any pilot who opened a ready flight could check in to it."
    after:
      light: ./pilot-after-light.avif
      dark: ./pilot-after-dark.avif
      alt: "The same flight now, released to Michael Doe: the next step reads Released to Michael Doe, only the captain Operations released this flight to can check in, and there is no button."
      caption: "Another pilot's flight says whose it is, and offers no Check in."
footnote: "The email in the release dialog was typed in for the demo, and the dialog was cancelled."
---

Until now a released flight belonged to whoever checked in first, even a leg Operations had planned for another pilot's rotation. A flight now has one captain from the moment it's released, the way an airline's crew roster names who flies each sector, so a planned rotation keeps its legs and the flight your dashboard shows as next is the one waiting for you. When a pilot can't fly it, Operations give the flight to someone else until check-in. A flight released before this change has no captain yet, and nobody can check in to it until Operations assign one.
