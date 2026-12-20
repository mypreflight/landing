---
title: "A side menu of places, with your flight's documents in it"
date: 2026-12-20T21:30:00Z
version: "2.174.0"
area: "App"
summary: "On a tablet or computer, the side menu is now a rail of places with a narrow panel listing what's in the one you're in. Your flight's panel holds Briefing, Tracking and every document, and the bar under the view holds your pinned airports, the flight's own first, beside Declare emergency and Report diversion."
figures:
  - before:
      light: ./flight-before-light.avif
      dark: ./flight-before-dark.avif
      alt: "AA4912 from Boston to Philadelphia in cruise on the Tracking view before. The sidebar holds the clock, Home, a Current flight card with N724AN and the airports BOS, PHL and JFK as destination alternate, then Postcards, Airports library, Aircraft history, Statistics and Flight history, AOC and ADS-B, and the version with What's new. The top bar ends in the Briefing and Tracking switch, and the bar under the map holds Crew, Passengers, Cargo, Fuel, Timesheet, Activity log and Delay report, with Declare emergency and Report diversion at the right."
      caption: "The flight's airports in the sidebar, its documents in a strip under the map."
    after:
      light: ./flight-after-light.avif
      dark: ./flight-after-dark.avif
      alt: "The same flight now. A narrow rail holds Home, AA4912, Airports, Logbook and Postcards, with the time in UTC at its foot. Beside it, AA4912's panel lists Briefing and Tracking, then Plan (OFP, Nav log, Runway analysis, NOTOC), On board (Crew, Passengers, Cargo, Fuel) and Records (Timesheet, Activity log, Delay report), with AOC and ADS-B at its foot. Under the map, four airport cards: BOS, KBOS, DEP, Boston Logan Intl; PHL, KPHL, ARR, Philadelphia Intl; JFK, KJFK, ALTN, New York JFK; and FRA, EDDF, Frankfurt Rhein/Main, with Declare emergency over Report diversion at the right."
      caption: "Every document in the flight's panel, and your pinned airports under the map, the flight's own first."
  - before:
      light: ./operations-before-light.avif
      dark: ./operations-before-dark.avif
      alt: "The Operators page for Operations before. Under the clock, the sidebar lists Planning (Flight plans), Management (Current flights, Delay reviews, Data changes with 12 waiting, Flight history), Area (Airports, Operators) and Resources (Cabin layouts, Cargo holds, Postcards)."
      caption: "Every page at once, under four headings."
    after:
      light: ./operations-after-light.avif
      dark: ./operations-after-dark.avif
      alt: "The same page now. The rail holds Flights, Reviews with 12 waiting, Census and Catalogue, and Census's panel lists Airports and Operators."
      caption: "Four places, and the panel lists only what's in Census."
  - before:
      light: ./account-before-light.avif
      dark: ./account-before-dark.avif
      alt: "The account menu before: Vera Doe and vera.doe@example.com, Settings, Discord community, a Light, Dark and Auto switch, and Sign out."
      caption: "The version sat at the foot of the sidebar."
    after:
      light: ./account-after-light.avif
      dark: ./account-after-dark.avif
      alt: "The account menu now: the initials VD beside Vera Doe and vera.doe@example.com, Settings, Discord community, a Theme heading over the Light, Dark and Auto switch, What's new with version 2.174.0, and Sign out in red."
      caption: "What's new with the version you're on, and Sign out in red."
  - before:
      light: ./phone-before-light.avif
      dark: ./phone-before-dark.avif
      alt: "The Profile page on a phone before: Vera Doe, Cabin crew, then Settings (Account), Collection (Postcards, 1 new), Library (Airports library, Aircraft history) and History (Statistics, Flight history, Travel log, Rotations), over the tab bar with Next flight raised."
      caption: "Groups of their own: Collection, Library and History."
    after:
      light: ./phone-after-light.avif
      dark: ./phone-after-dark.avif
      alt: "The Profile page now, on a pale indigo wash: Settings (Account), Airports (Airports library), Logbook (Flight history, Rotations, Aircraft history, Travel log, Statistics) and Postcards (Album, 1 new), over the tab bar, with Profile on a pale pill."
      caption: "The same places as the side menu, on a pale indigo wash."
---

The sidebar used to list every page at once, the flight's documents sat in a strip of buttons under the view, and the flight's airports showed in both. Now each place is named once on the rail, and only the one you're in opens its pages, so the menu stays narrow and the map gets the room. When a flight becomes your current one, its departure, destination and alternates are pinned for you, and one you unpin stays unpinned.

Operations find their pages under Flights, Reviews, Census and Catalogue, with a count only where work is waiting. On a phone the tabs stay as they were, and the Profile page groups its pages under the same names.
