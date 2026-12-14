---
title: "Regenerate the preliminary loadsheet until boarding ends"
date: 2026-12-14T11:03:21Z
version: "2.157.0"
area: "Briefing"
summary: "Operations can now regenerate a flight's preliminary loadsheet until boarding finishes, seating its passengers in the cabin the aircraft has now and offloading any without a seat. If that happens after you check in, your Passengers card and passenger list say a new manifest version is available, until you close it."
figures:
  - before:
      light: ./loadsheet-before-light.avif
      dark: ./loadsheet-before-dark.avif
      alt: "The Operations loadsheet card for AA4908, checked in: 296 passengers, ZFW 208.9 t, payload 40.3 t, cargo 8.5 t and block fuel 12.7 t, its load in five lower deck compartments and six cold chain shipments, with no buttons at the bottom."
      caption: "Once the flight was released, its preliminary loadsheet could no longer change."
    after:
      light: ./loadsheet-after-light.avif
      dark: ./loadsheet-after-dark.avif
      alt: "The same card with Regenerate and Update buttons at the bottom."
      caption: "Regenerate sits beside Update until boarding finishes."
  - after:
      light: ./dialog-after-light.avif
      dark: ./dialog-after-dark.avif
      alt: "Regenerate preliminary loadsheet: revision 1 is issued again as revision 2, passengers are seated in the aa-77w cabin and those without a seat are offloaded, and because the pilot has checked in, their briefing will tell them a new version of the passenger manifest is available. Cancel and Regenerate loadsheet for flight AA4908 below."
      caption: "The dialog names the revision and the cabin, and says whether the pilot will be told."
  - before:
      light: ./passengers-before-light.avif
      dark: ./passengers-before-dark.avif
      alt: "The Passengers card in AA4908's preflight briefing: 296 on the preliminary loadsheet, First 7, Business 50, Premium economy 27 and Economy 212."
      caption: "The card showed the passenger figures alone."
    after:
      light: ./passengers-after-light.avif
      dark: ./passengers-after-dark.avif
      alt: "The same card with a notice above the figures: New manifest version available. Operations issued a new version of the passenger manifest on 01JAN at 12:20z, after check-in. Names, seats and special requests may differ from the ones you were briefed on. A close button sits at its top right, and the footer reads Manifest revision 2."
      caption: "A notice with the time the new version was issued, until you close it, and the revision in the footer."
footnote: "The dialog was opened for the shot and closed without confirming."
---

A flight plan imported for an aircraft without a cabin layout came with nobody seated, and once the flight was released its preliminary loadsheet was locked, so giving the aircraft a layout afterwards changed nothing. Now Operations assign the layout and press Regenerate: the loadsheet goes out again as the next revision, its payload and zero fuel weight lose the mass of any passengers the cabin can't seat, and the passenger and cargo manifests and the NOTOC are drawn again to match. Update stays open until boarding finishes as well.

The Passengers card's footer always shows which revision of the manifest you're looking at: 1 for the first, one more each time it's drawn again. On your side, a new manifest after check-in never arrives unannounced: the notice turns up on an open briefing as soon as Operations issue it, and closing it on the card or in the passenger list closes it in both, until a later version comes.
