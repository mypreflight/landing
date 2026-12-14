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
      alt: "The same dialog with a notice headed 348 passengers, 304 seats: this plan carries more passengers than D-AIMC seats. Accept it, and the passenger list stops at 304 while payload, zero fuel weight and fuel stay as SimBrief planned them. Or reject it, and plan it again in SimBrief with no more than 304 passengers. Reject plan and Accept and check in below."
      caption: "Both numbers first, then your choice."
  - after:
      light: ./setting-after-light.avif
      dark: ./setting-after-dark.avif
      alt: "The Account setting Refuse plans with more passengers than seats, switched off: SimBrief plans against a generic cabin, so a plan can carry more passengers than your aircraft seats. When one does, the import asks whether to take it anyway: the passenger list stops at the seats, and the weights stay as planned."
      caption: "A switch on your account page, below your SimBrief pilot ID. It's off unless you turn it on."
  - after:
      light: ./refused-after-light.avif
      dark: ./refused-after-dark.avif
      alt: "The import dialog with the setting on: 348 passengers, 304 seats. This plan carries more passengers than D-AIMC seats, and your settings refuse such plans. Plan it again in SimBrief with no more than 304 passengers, then import it. A link reads Change this in your account, and Accept and check in is greyed out beside Cancel."
      caption: "With the switch on, the plan is refused, with a link back to the setting."
  - after:
      light: ./operations-after-light.avif
      dark: ./operations-after-dark.avif
      alt: "Operations importing the same plan from Flight plans: the same notice, 348 passengers, 304 seats, with Reject plan and Accept and import below, and no check-in."
      caption: "Operations get the same choice, without a check-in or a setting."
footnote: "D-AIMC's cabin layout and the switch were set against the local API for the shots, and each dialog was closed without importing."
---

SimBrief plans against a generic cabin, so a plan can carry more passengers than the aircraft you fly seats. Since October, the import seated as many as the cabin held and took the rest off the payload and the zero fuel weight, so the loadsheet stopped matching the plan you loaded in the sim, and nothing told you.

Now you choose. Reject the plan, plan it again in SimBrief and import that one, or accept it: the passenger list and the seat map stop at the seats, while payload, zero fuel weight, cargo and fuel stay exactly as SimBrief planned them, so you fly the numbers you planned. If you'd rather never fly such a plan, turn on Refuse plans with more passengers than seats in your account, and the import refuses it instead of asking.
