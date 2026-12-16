---
changelog: app
version: "2.161.0"
---

**Planned again in SimBrief? Your flight can follow!**

While your flight is checked in or boarding, MyPreflight checks SimBrief every two minutes. A newer plan shows as **New F-PLN revision available** under the Preflight briefing's title, and the dialog lists every change before you accept or reject it. Nothing changes until you do.

- **Replaced when you accept**: estimated off-block, takeoff, landing and on-block times, route, cruise level, fuel plan, OFP, nav log, runway analysis, alternates (weather follows the ones added and removed), ETOPS plan, NAT tracks, NOTAMs, flight number and callsign, and runways where SimBrief changed them.
- **Loadsheet**: a new revision only when a figure changes. The passenger list is redrawn only when passengers change, the cargo manifest and NOTOC only when the load does.
- **Kept**: scheduled times, crew, parking stands, and runways SimBrief left alone.
- **After boarding finishes**: a plan still waiting can be accepted until off-block, but only the plan applies. The load stays as boarded.
- **Never offered**: a plan with another departure, destination, aircraft type, registration or airline, or more than 6 hours from the scheduled off-block. That's another flight.
- **Reject** silences only that release, and the next one is offered again. **Operations** can accept or reject it for the captain. The activity log shows when each plan was issued, and who decided on it and when.
