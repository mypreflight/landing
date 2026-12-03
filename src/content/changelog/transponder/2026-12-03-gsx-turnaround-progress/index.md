---
title: "GSX's boarding and deboarding counts reach your briefing"
date: 2026-12-03T14:00:00Z
version: "1.6.0"
area: "GSX"
summary: "With the GSX integration on, the Transponder now shares boarding and deboarding as GSX runs them: passengers, bags and the ULDs in each hold with its cargo train's trip. MyPreflight shows them in the Preflight and Arrival briefings, with an estimate of when the service will finish."
---

Until now the Transponder told MyPreflight only when GSX started or finished a step, and the counts stayed in the sim. A change of state now goes out straight away and the counts every few seconds, only while the integration is on, and nothing is ever sent to GSX. If MyPreflight can't be reached, the Transponder tries again within half a minute. What the briefing makes of them is in the [web app changelog](/changelog/app/2026-12-03-gsx-turnaround-progress/).
