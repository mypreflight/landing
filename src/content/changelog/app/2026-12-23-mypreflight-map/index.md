---
title: "Find your way on the ground with MyPreflight Map"
date: 2026-12-23T18:30:00Z
version: "2.179.0"
area: "Maps"
summary: "Airport maps now draw the whole airport: named taxiways, holding positions, aprons, stand lines and lights, with more detail as you zoom in. An airport's page is its map, the stand and runway pickers use it too, and Tracking can draw it under your aircraft."
figures:
  - after:
      light: ./taxiways-after-light.avif
      dark: ./taxiways-after-dark.avif
      alt: "Frankfurt between its runways. Taxiways N, L, M, R and S and their numbered links carry dark plates with yellow letters, N8 has an orange and a blue line, and yellow bars mark each holding position. Aprons, hangars, terminals, control towers and windsocks are drawn around them, and approach lights lead to 25R and 07R. The runways the ATIS uses are tinted green."
      caption: "Frankfurt, with every taxiway named and every holding position marked."
  - before:
      light: ./page-before-light.avif
      dark: ./page-before-dark.avif
      alt: "Boston Logan Intl in the Airports library before: Observation and Forecast on the left, ATIS Information Delta with runways 04R and 09 on the right, all in one long page with no map in view."
      caption: "Reports filled the page, and the map sat below them."
    after:
      light: ./page-after-light.avif
      dark: ./page-after-dark.avif
      alt: "The same page now: Boston's map fills the view, with taxiways, runways and stand B17 marked as the departure stand. A panel over it has the tabs Weather, ATIS, NOTAMs, Runways, Terminals, Stands and Gates, open on Weather with the observation, METAR and forecast."
      caption: "The map fills the page, and everything else is a tab in one panel."
  - before:
      light: ./drawer-before-light.avif
      dark: ./drawer-before-dark.avif
      alt: "The map in Boston's drawer before: runways, terminals and the B17 departure stand inside an indigo outline, with nothing drawn between them."
      caption: "Runways and terminals on an empty field."
    after:
      light: ./drawer-after-light.avif
      dark: ./drawer-after-dark.avif
      alt: "The same map now, larger in its frame, with taxiways, aprons and buildings between the runways and terminals, and the B17 departure stand."
      caption: "The same drawer, with the taxiways in between."
  - before:
      light: ./stand-picker-before-light.avif
      dark: ./stand-picker-before-dark.avif
      alt: "Select parking stand for AA4908 at Boston before: B9 to B17 listed, with B17 selected, beside a map with Terminal B and the stand names around it."
      caption: "Stands were names around a terminal."
    after:
      light: ./stand-picker-after-light.avif
      dark: ./stand-picker-after-dark.avif
      alt: "The same picker now: the map adds each stand's line, the jet bridges, the apron's edge and taxiways A, E, E1, E2 and K outside, with B17 in indigo."
      caption: "Stand lines, jet bridges and the taxiway outside."
  - before:
      light: ./runway-picker-before-light.avif
      dark: ./runway-picker-before-dark.avif
      alt: "Select departure runway for AA4908 at Boston before: the runways listed from 04L to 22R with 14 selected, beside a map with the runways, terminals and 14/32 in orange."
      caption: "The runway picker showed runways and terminals."
    after:
      light: ./runway-picker-after-light.avif
      dark: ./runway-picker-after-dark.avif
      alt: "The same picker now: the map adds taxiways and holding positions, with 14/32 in orange and the oval at the end of runway 14 in indigo."
      caption: "Now you see how to reach the runway you pick."
  - before:
      light: ./tracking-before-light.avif
      dark: ./tracking-before-dark.avif
      alt: "Boston on Tracking before: the airport's outline, runways with ovals and lengths, terminals and the B17 stand, under the route's lines."
      caption: "Tracking drew one airport for everyone."
    after:
      light: ./tracking-after-light.avif
      dark: ./tracking-after-dark.avif
      alt: "Boston on Tracking now with Type set to Professional: taxiways, aprons, buildings, runways and the B17 departure stand under the route and the aircraft."
      caption: "Professional draws the full airport. Basic leaves only its name."
footnote: "The pickers were opened for the shots and closed without setting anything."
---

Until now an airport was runways, terminals and stands with nothing between them, which is no help when you've vacated the runway and don't know where to turn. MyPreflight Map draws the ground as an airport chart does: the way between the runway and your stand, where to hold short, and the ILS course of the runway you're arriving on where the data has it. Far out you see only the runways and the airport's code, and names and paint come in as you get closer. The ground comes from OpenStreetMap, airport by airport. Where we haven't imported it yet, the map has the runways, terminals, stands and gates without the taxiways.

Maps that follow a flight now show an airport's name and nothing more, so the route stays easy to read. To see the airport under your aircraft, open Map options on Tracking and set Type to Professional.
