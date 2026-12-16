---
title: "Accept a newer SimBrief plan as a new F-PLN revision"
date: 2026-12-15T13:38:51Z
version: "2.161.0"
area: "Briefing"
summary: "Plan your flight again in SimBrief after importing it, and MyPreflight offers the newer plan under the Preflight briefing's title. The dialog lists what it changes, from the estimated times and route to the alternates and the loadsheet, and you accept it or reject it to keep the plan you have."
figures:
  - after:
      light: ./button-light.avif
      dark: ./button-dark.avif
      alt: "The Preflight briefing title for LH83, Frankfurt, off-block 09:00Z, with an orange New F-PLN revision available button beside the title and the off-block time."
      caption: "A newer plan waits under the Preflight briefing's title, for the captain."
  - after:
      light: ./dialog-light.avif
      dark: ./dialog-dark.avif
      alt: "The New F-PLN revision dialog: SimBrief has a newer plan for LH83, release 2, replacing release 1. Estimated times move by 30 minutes: off-block 09:00Z to 09:30Z, takeoff 09:20Z to 09:50Z, landing 17:10Z to 17:40Z and on-block 17:25Z to 17:55Z, and the scheduled times stay as they are. Loadsheet revision 1 to 2: passengers 348 to 330, cargo 8.0 t, payload 35.8 t to 34.0 t, zero fuel weight 204.4 t to 202.6 t, block fuel 51.7 t. The passenger list, the cargo manifest and the NOTOC are drawn again. Not now, Reject and Accept below."
      caption: "Every change, against the plan the flight uses now, before anything is applied."
  - after:
      light: ./operations-light.avif
      dark: ./operations-dark.avif
      alt: "The Operations page for LH83, Frankfurt to New York, boarding in progress, Airbus A330-900 D-AIMK, scheduled departure 09:20Z, source SimBrief. Below it, a New F-PLN revision available notice: SimBrief release 2 was found at 08:12Z and waits for the captain, you can review it on their behalf. A Review button on the right."
      caption: "Operations see the same offer and can decide for the captain."
  - after:
      light: ./fuel-card-light.avif
      dark: ./fuel-card-dark.avif
      alt: "The captain's Fuel card after Operations accepted the plan: block fuel 51.66 t on the preliminary loadsheet, fuel endurance about 8:54 h, planned landing fuel 12.8 t, final reserve 2.9 t with KBOS as alternate, and Plan issued 08:20Z by SimBrief, confirmed with Operations."
      caption: "The loadsheet says who confirmed the plan."
  - after:
      light: ./activity-log-light.avif
      dark: ./activity-log-dark.avif
      alt: "The activity log, newest first: Flight plan revision accepted by Alice Doe of Operations at 08:20Z, Preliminary loadsheet updated and Estimated times updated from SimBrief at 08:20Z, and Flight plan revision issued from SimBrief at 08:12Z, each with SimBrief release 2."
      caption: "The activity log shows when the plan was issued and when it was accepted, with SimBrief and its release on every change."
footnote: "The dialog was opened for the shot and closed. For the last two shots, Operations accepted the demo flight's newer plan."
---

Until now, a flight kept the plan you imported, so a departure time you corrected, a route you changed or the cargo you added in SimBrief afterwards never reached it. While the flight is checked in or boarding, MyPreflight now asks SimBrief for your latest plan every two minutes. It only offers a plan for the same flight: the same departure, destination, aircraft type, registration and airline, leaving within six hours of the scheduled off-block. The flight number and the ATC callsign may change. Anything else is another flight and is never offered, and because SimBrief only answers with your latest plan, planning another flight in the meantime hides this one's until you plan it again.

Accepting applies exactly the plan you reviewed, never a later one. The estimated off-block, takeoff, landing and on-block times move while the schedule stays as it is, so the delay against it still shows. The route, cruise level, fuel plan, OFP, nav log and runway analysis are replaced, and so are the ETOPS plan, the North Atlantic tracks, the NOTAMs, the flight number and the callsign. Weather is watched for the alternates the plan adds and no longer for the ones it drops. Runways change only where SimBrief itself changed them, so a runway you picked in MyPreflight stays, and the crew and the parking stands stay as they are.

When a figure on the loadsheet changes, the plan issues a new loadsheet revision, replacing one Operations wrote too, and the dialog says which. The passenger list is drawn again only when the passengers change, and the cargo manifest and NOTOC only when the load does, which now also holds when Operations write the loadsheet. A plan with more passengers than seats is treated as at import: the passengers stop at the seats, and if you refuse such plans in your settings, Accept is off. Once boarding finishes, MyPreflight stops asking SimBrief, and a plan still waiting can be accepted until off-block, but then it brings only the plan: the loadsheet, the passenger list and the cargo stay as boarded.

Reject a plan and only that release is silenced, so the next one SimBrief releases is offered again, and a newer plan always replaces one still waiting. Operations can accept or reject it on the captain's behalf from the flight page. The activity log shows each plan as Flight plan revision issued, at the time MyPreflight found it, then accepted or rejected, at the time and by whom it was decided. A plan still waiting expires at off-block, or when the flight is cancelled or closed, and flights imported before this release aren't followed.
