---
title: "GSX's ground services reach your activity log"
date: 2026-12-10T12:30:00Z
version: "1.11.0"
area: "GSX"
summary: "With the GSX integration on, the Transponder tells MyPreflight each time GSX requests, starts, finishes or skips refuelling, catering, the jetway, stairs, ground power, de-icing, water, toilet service, cleaning or pushback, and each change shows in your flight's activity log."
---

Until now the Transponder followed only boarding and deboarding. Whatever a service is doing when the Transponder first finds GSX isn't sent, so one finished on the previous flight isn't logged again. Changes go out one at a time, in the order GSX made them, and if MyPreflight can't be reached the Transponder tries again after 30 seconds. How they read in the log is in the [web app changelog](/changelog/app/2026-12-10-gsx-services-in-the-activity-log/).
