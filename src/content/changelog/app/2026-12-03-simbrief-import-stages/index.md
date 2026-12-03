---
title: "See the stages your SimBrief import works through"
date: 2026-12-03T09:15:35Z
version: "2.142.0"
area: "Dashboard"
summary: "While Import and check in runs, the SimBrief import window lists the stages of the import in the order they run, from retrieving the OFP to checking you in, with your callsign, registration and route beside the stages that use them. If the import is refused, the stage it stopped at is marked."
figures:
  - before:
      light: ./before-light.avif
      dark: ./before-dark.avif
      alt: "The SimBrief import window for DLH80 while it imports: FRA Frankfurt to JFK New York, scheduled off-block 09:00Z and on-block 17:25Z on 05JAN, block 8h 25m, D-AIMC, an A339, the line You'll be checked in with the plan's estimated times, and a greyed-out Importing... button."
      caption: "While the import ran, the window showed a spinner on Importing... and nothing else."
    after:
      light: ./after-light.avif
      dark: ./after-dark.avif
      alt: "The same window with a list under the plan. Retrieving the OFP from SimBrief (DLH80), Verifying the operator and aircraft (D-AIMC), Importing the airports and alternates (FRA to JFK), Issuing the preliminary loadsheet and Loading the route, runways and NOTAMs are ticked; Generating the passenger manifest is in progress; Building the cargo manifest and Checking you in are still to come."
      caption: "Each stage ticks off in the order the import runs it, and Checking you in waits until you are."
footnote: "The import shown was stopped before it reached the server."
---

Until now the window showed a spinner on Importing... for the several seconds an import takes, with nothing to say what it was doing. In that time it reads your OFP, checks the airline and the aircraft, adds the airports and alternates, issues the preliminary loadsheet, loads the route, runways and NOTAMs, and builds the passenger and cargo manifests. Your plan also starts loading as soon as your pointer reaches Import from SimBrief, so it's on screen sooner, and its outline holds its place until it arrives.
