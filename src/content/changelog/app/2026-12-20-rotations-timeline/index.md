---
title: "Follow your rotation on a timeline, leg by leg"
date: 2026-12-20T15:00:00Z
version: "2.170.0"
area: "App"
summary: "The Rotations page now leads with the rotation you're flying, each leg a bar on a UTC timeline with the ground time between. A rotation's page shows each leg's actual off-block, on-block and block time against the schedule, how early or late it came on block, and the path it flew."
figures:
  - before:
      light: ./list-before-light.avif
      dark: ./list-before-dark.avif
      alt: "The Rotations page before: under Active, one card for FRA-JFK-FRA 2026-01-03, In progress, reading FRA to JFK to FRA, 2 legs, 1/2 flown and first off-block 03JAN 10:00z."
      caption: "A card with the airports, the number of legs and the first off-block."
    after:
      light: ./list-after-light.avif
      dark: ./list-after-dark.avif
      alt: "The Rotations page now: FRA-JFK-FRA 2026-01-03, In progress, with the Lufthansa fin, 2 legs from 03JAN to 05JAN and an Open LH405 button. A timeline runs from 03JAN to 05JAN: LH404 from FRA to JFK, 8h 39m, a solid bar inside its scheduled outline, 22h 56m on the ground at JFK, and LH405 back to FRA, 8h 15m, dashed, with a line at now, 20:30z. Under it: 1 of 2 legs flown, 8h 39m of 16h 54m block time flown, 39h 50m from the first off-block to the last on-block, estimated, and LH405's scheduled off-block from JFK at 17:40z on 04JAN, in 21h 10m. The footer reads F-PLN ready and Rotation details."
      caption: "Each leg on a UTC timeline, with the block time flown and the next off-block counting down."
  - before:
      light: ./rotation-before-light.avif
      dark: ./rotation-before-dark.avif
      alt: "FRA-JFK-FRA 2026-01-03 before: a header with Lufthansa, the three airports and Legs 2, Block time 16h 50m and Flown 1/2. Below, the legs: LH404 from FRA to JFK, Closed, OUT 10:00z, IN 18:35z, block 8h 35m, a turnaround at JFK of 1385 min, and LH405 from JFK to FRA, Ready, OUT 17:40z, IN 01:55z the next day, block 8h 15m, F-PLN ready. Beside them, a globe with both legs drawn as dashed great circles."
      caption: "Scheduled times only, and every leg drawn as a dashed great circle."
    after:
      light: ./rotation-after-light.avif
      dark: ./rotation-after-dark.avif
      alt: "FRA-JFK-FRA 2026-01-03 now: a header with the Lufthansa fin and Round trip from Frankfurt via New York, then 1 of 2 legs flown, an estimated 16h 54m of block time against 16h 50m scheduled, 39h 50m from the first off-block to the last on-block and 6,683 nm, over the same timeline. Below, the Legs card: LH404 from FRA to JFK on 03JAN, 9 minutes late, off-block 10:05z against 10:00z, on-block 18:44z against 18:35z, block 8h 39m against 8h 35m; on the ground at JFK for an estimated 22h 56m against 23h 05m scheduled; and LH405 from JFK to FRA on 04JAN, F-PLN ready, scheduled off-block 17:40z, on-block 01:55z the next day, block 8h 15m. Beside it, the Route card's globe with LH404's recorded path."
      caption: "Actual times against the schedule, the ground time at JFK, and the path LH404 flew."
---

A rotation used to be a card with its airports and a count of legs, and its page listed only the schedule, so nothing showed how the trip was actually going. Now the whole duty is laid out in time, and the times you've already flown come from your flight history: a leg that came on block late reads late, and the ground time after it shrinks to match. Anything still to come says whether it's an estimate or the schedule, and pointing at a leg on the timeline, in the list or on the globe picks it out in all three.
