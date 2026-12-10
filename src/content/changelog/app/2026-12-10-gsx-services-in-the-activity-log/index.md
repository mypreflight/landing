---
title: "See each GSX ground service in the activity log"
date: 2026-12-10T12:00:00Z
version: "2.153.0"
area: "Flight tracking"
summary: "With the GSX integration on, your flight's activity log shows refuelling, catering, the jetway, ground power and GSX's other services as GSX requests, starts, finishes or skips them, with the company GSX named. A stand GSX filled in for you reads Taken from GSX."
figures:
  - before:
      light: ./before-light.avif
      dark: ./before-dark.avif
      alt: "AA4909's activity log during boarding, newest first: Live position received at 12:55Z, Boarding started at 12:40Z, Crew checked in at 12:00Z, then Flight released, Preliminary loadsheet updated and Flight plan registered by Alice Doe."
      caption: "The log showed boarding and your own steps, and nothing of the rest of the turnaround."
    after:
      light: ./after-light.avif
      dark: ./after-dark.avif
      alt: "The same log with the services in between: Refuelling finished at 12:36Z and Catering finished at 12:34Z, Catering started, Refuelling started, Catering requested and Refuelling requested, each noted World Fuel Services or Gate Gourmet, reported by GSX, then Jetway finished and Jetway requested, reported by GSX."
      caption: "Each service gets its own line under your name, with the company GSX named and a note that GSX reported it."
---

Until now the activity log knew boarding and deboarding, but not the rest of what GSX runs around the aircraft. With the [Transponder](/changelog/transponder/2026-12-10-gsx-services/) passing each change along, the log shows when the fuel truck was called and when it left, how long catering took and whether pushback was skipped, in the order it happened. Whatever a service is doing when the Transponder first finds GSX isn't logged, so one finished on the previous flight doesn't turn up again. When GSX has you parked at a stand and your flight's stand is still empty, MyPreflight fills it in from GSX, but never replaces a stand you or Operations entered.
