---
title: "The Transponder tells MyPreflight where GSX parked you"
date: 2026-12-10T12:40:00Z
version: "1.12.0"
area: "GSX"
summary: "Once GSX has you parked, the Transponder tells MyPreflight which stand it is, what GSX's notes say about it and where the aircraft stands. An empty stand on your flight fills itself in, and what GSX says about the stand goes to Operations to review."
---

MyPreflight fills the departure stand only until boarding starts and the arrival stand only once you're on blocks, never replaces a stand you or Operations entered, and takes GSX's name only when exactly one stand at the airport answers to it. The Transponder waits a moment after the stand changes before it reports, so the new stand never goes out with the last one's notes, and it takes the position only from the aircraft standing still on the ground. What Operations see of it is in the [web app changelog](/changelog/app/2026-12-10-stand-wingspan/).
