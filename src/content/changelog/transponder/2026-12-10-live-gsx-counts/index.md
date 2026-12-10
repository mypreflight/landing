---
title: "Your browser reads GSX's counts from the Transponder"
date: 2026-12-10T12:50:00Z
version: "1.13.0"
area: "GSX"
summary: "The Transponder now hands GSX's live boarding and deboarding counts to MyPreflight in a browser on the same computer. It listens on 127.0.0.1 only, on port 47744, and answers only the MyPreflight web app, so Windows Firewall doesn't ask about it."
---

To switch it off, put `LOCAL_FEED_ENABLED=false` in the `.env` beside the Transponder, or use `LOCAL_FEED_PORT` to move it to another port. If the port is taken, the Transponder warns once and tries again every 30 seconds. What the briefing makes of it is in the [web app changelog](/changelog/app/2026-12-10-live-gsx-counts/).
