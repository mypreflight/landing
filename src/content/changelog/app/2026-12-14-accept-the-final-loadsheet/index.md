---
title: "Accept the final loadsheet, or edit it"
date: 2026-12-14T15:40:48Z
version: "2.159.0"
area: "Flight tracking"
summary: "Finish boarding now opens on the loadsheet Operations issued last. Accept it and crosscheck payload, final fuel and the notification to captain with its figures locked, or edit it. The fuel card says who issued the final, and Regenerate redraws only the passenger list."
figures:
  - before:
      light: ./finish-before-light.avif
      dark: ./finish-before-dark.avif
      alt: "Confirm payload for AA4909, step 1 of 3: Matches the preliminary loadsheet. 2 pilots, 0 relief pilots and 3 cabin crew; First 7 of 8 seats, Business 50 of 52, Premium economy 27 of 28 and Economy 212 of 216, 296 passengers of 304 seats; cargo 8.50, payload 40.30 and zero-fuel weight 208.90 tons, all open to change."
      caption: "The form opened filled in from the passenger manifest, and the final was always yours."
    after:
      light: ./finish-after-light.avif
      dark: ./finish-after-dark.avif
      alt: "Final loadsheet: Operations issued this loadsheet as the final one for AA4909. Accept it if it matches what you loaded, or edit it. Passengers 296, crew 2/3, ZFW 208.9 t, payload 40.3 t, cargo 8.5 t and block fuel 12.7 t, revision 1. Cancel, Edit and Accept below."
      caption: "Operations' latest figures first, with Accept and Edit."
  - after:
      light: ./accept-after-light.avif
      dark: ./accept-after-dark.avif
      alt: "Confirm payload, step 1 of 3, after Accept: every figure greyed out and locked, 296 passengers, cargo 8.50, payload 40.30 and zero-fuel weight 208.90 tons, and the crosscheck ticked with an ACCEPTED stamp for 01JAN 12:45Z. Back and Continue below."
      caption: "Accepting still takes payload, final fuel and the notification to captain, each stamped, with the figures locked."
  - before:
      light: ./regenerate-before-light.avif
      dark: ./regenerate-before-dark.avif
      alt: "Regenerate preliminary loadsheet: revision 1 is issued again as revision 2. Passengers are seated in the de-321 cabin, those it has no seats for are offloaded, and their mass comes off the payload and the zero fuel weight."
      caption: "The loadsheet went out again, and passengers without a seat came off with their mass."
    after:
      light: ./regenerate-after-light.avif
      dark: ./regenerate-after-dark.avif
      alt: "Regenerate passenger manifest: the passenger manifest and the seat map are drawn again in the de-321 cabin, from revision 1 of the preliminary loadsheet, which keeps its figures and its revision. The loadsheet plans 296 passengers and the cabin has 220 seats; it keeps all of them and their weights, and the manifest names 220."
      caption: "The manifest and seat map are drawn again, and the loadsheet keeps its figures."
  - after:
      light: ./seats-after-light.avif
      dark: ./seats-after-dark.avif
      alt: "Final loadsheet for AA4909 after the manifest was redrawn in the smaller cabin: passengers 220, ZFW 208.9 t, payload 40.3 t, cargo 8.5 t. The loadsheet plans 296 passengers and the cabin has 220 seats; the final names 220 and keeps the weights as issued."
      caption: "The final names 220 of the 296 planned, and the weights don't move."
footnote: "The dialogs were opened for the shots and closed without confirming. For the last two, the demo aircraft was given a smaller cabin layout."
---

Until now the final loadsheet was always yours, even when Operations had prepared every figure: Finish boarding opened the form filled in from the passenger manifest, and what you confirmed went down under your name. Now you start from Operations' latest loadsheet. Accept it, crosscheck and stamp the same three steps with its figures locked, and it becomes the final one, issued by Operations. Edit it, and the steps open with those figures ready to change, and the final is yours. Airline crews work the same way: load control issues the loadsheet, and the captain checks and signs it, or notes last-minute changes on it.

Regenerate on Operations' side used to issue the loadsheet again and offload any passengers the cabin couldn't seat, taking their mass off the payload and the zero fuel weight. Now it draws only the passenger list and the seat map again, and the loadsheet keeps its figures. Accept a loadsheet with more passengers than seats, and the final names as many as there are seats and keeps the weights as issued.
