---
title: "Accept or reject a plan with more passengers than seats"
date: 2026-12-14T13:06:37Z
version: "2.158.0"
area: "Dashboard"
summary: "When your SimBrief plan carries more passengers than your aircraft's cabin seats, the import says so before anything is created. Reject it and plan again, or accept it: the passenger list stops at the seats, and payload, zero fuel weight and fuel stay as SimBrief planned them."
figures:
  - before:
      light: ./import-before-light.avif
      dark: ./import-before-dark.avif
      alt: "Import DLH80 from SimBrief: Frankfurt to New York JFK, off-block 09:00z and on-block 17:25z on 05JAN, block 8h 25m, aircraft D-AIMC, an A339. You'll be checked in with the plan's estimated times. Cancel and Import and check in below."
      caption: "The plan went in as it was, and the passengers without a seat came off the payload."
    after:
      light: ./import-after-light.avif
      dark: ./import-after-dark.avif
      alt: "The same dialog with an amber box titled Too many passengers for this aircraft: your flight plan in SimBrief defines 348 passengers, while the real D-AIMC aircraft carries a maximum of 304 passengers. Reject it, edit the flight plan in SimBrief to reduce the number of passengers, and import it here again. Or accept it as it is: the passenger list stops at 304 passengers, while payload, zero fuel weight and fuel stay exactly as planned in SimBrief. Reject plan and Accept and check in below."
      caption: "Both numbers first, then your choice."
  - after:
      light: ./setting-after-light.avif
      dark: ./setting-after-dark.avif
      alt: "The Account setting SimBrief pax validation, switched off: checks that your SimBrief plan carries no more passengers than your aircraft seats. While it's off, you can still accept such a plan: the passenger list stops at the seats, and the weights stay as planned."
      caption: "SimBrief pax validation sits on your account page, below your SimBrief pilot ID. It's off unless you turn it on."
  - after:
      light: ./refused-after-light.avif
      dark: ./refused-after-dark.avif
      alt: "A dialog titled Cannot import this flight, with a red box titled Too many passengers for this aircraft: your flight plan in SimBrief defines 348 passengers, while the real D-AIMC aircraft carries a maximum of 304 passengers. Go to SimBrief, edit the flight plan to reduce the number of passengers, and import it here again. You cannot proceed because you turned on SimBrief pax validation, which links to the setting. Cancel, and Import and check in greyed out."
      caption: "With SimBrief pax validation on, the flight can't be imported, and the dialog links back to the setting."
  - after:
      light: ./operations-after-light.avif
      dark: ./operations-after-dark.avif
      alt: "Operations importing the same plan from Flight plans: the same box titled Too many passengers for this aircraft, with Reject plan and Accept and import below, and no check-in."
      caption: "Operations get the same choice, without a check-in or a setting."
footnote: "D-AIMC's cabin layout and the switch were set against the local API for the shots, and each dialog was closed without importing."
---

SimBrief plans against a generic cabin, so a plan can carry more passengers than the aircraft you fly seats. Since October, the import seated as many as the cabin held and took the rest off the payload and the zero fuel weight, so the loadsheet stopped matching the plan you loaded in the sim, and nothing told you.

Now you choose. Reject the plan, plan it again in SimBrief and import that one, or accept it: the passenger list and the seat map stop at the seats, while payload, zero fuel weight, cargo and fuel stay exactly as SimBrief planned them, so you fly the numbers you planned. If you'd rather never fly such a plan, turn on SimBrief pax validation in your account, and the import refuses it instead of asking.
