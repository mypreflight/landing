---
title: "See the largest wingspan each stand takes"
date: 2026-12-10T12:10:00Z
version: "2.154.0"
area: "Airport data"
summary: "Each stand can now record the largest wingspan it takes, in whole metres, shown in the airports library, on the briefing's stand tile and in the stand picker. What GSX says about the stand you're parked at reaches Operations' review queue, marked as coming from GSX."
figures:
  - before:
      light: ./stand-before-light.avif
      dark: ./stand-before-dark.avif
      alt: "Remote stand 445 at Frankfurt in the airports library: Boarding, no air bridge and stairs with bus; Handling, angled, passenger and marshaller; Services, GPU standalone, no PCA, fuel truck and no de-icing."
      caption: "A stand listed its boarding, handling and services, but not its size."
    after:
      light: ./stand-after-light.avif
      dark: ./stand-after-dark.avif
      alt: "The same card with a Wingspan row between Handling and Services, reading Up to 36 m."
      caption: "The wingspan limit has a row of its own, and shows on the briefing's stand tile and in the stand picker too."
  - after:
      light: ./review-light.avif
      dark: ./review-dark.avif
      alt: "Data change reviews filtered to stands, with Stand 445 at FRA, Max wingspan, from GSX, open beside its detail: Reported by GSX through a pilot's Transponder on 15SEP 08:00Z, a max wingspan of 36 m where there was none, and Reject or Accept and apply."
      caption: "Operations review GSX's proposal like a crew member's, with GSX named as the one who reported it."
footnote: "Stand 445's 36 m was set for the first shot by accepting the proposal in the second."
---

Picking a stand used to mean guessing whether your aircraft would fit: a stand knew its jetway and services, but not how big a wing it takes. Operations can now enter the limit in the stand editor, and GSX helps fill the gaps. While you're parked, the [Transponder](/changelog/transponder/2026-12-10-gsx-parked-stand/) passes on GSX's wingspan limit, whether the stand has a jetway or hydrant fuel, and where the aircraft stands when the stand has no position or one more than 100 m away. Each goes to Operations as a proposal rather than straight onto the stand, because GSX takes its limit from your scenery's parking spot, not from the real stand. GSX proposes each value on a stand only once, so one Operations reject doesn't come back, and a proposal never counts for or against the pilot who flew there.
