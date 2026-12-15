---
title: "Edit the loadsheet when it has more passengers than seats"
date: 2026-12-15T10:56:07Z
version: "2.160.0"
area: "Flight tracking"
summary: "A loadsheet that plans more passengers than the cabin has seats, in all or in one cabin class, can no longer be accepted as the final one. Accept is off, the dialog names the passengers and the seats, and you edit it to finish boarding."
figures:
  - before:
      light: ./capped-before-light.avif
      dark: ./capped-before-dark.avif
      alt: "Final loadsheet for AA4909 after the manifest was redrawn in the smaller cabin: passengers 220, ZFW 208.9 t, payload 40.3 t, cargo 8.5 t. The loadsheet plans 296 passengers and the cabin has 220 seats; the final names 220 and keeps the weights as issued. Cancel, Edit and Accept below."
      caption: "Accept capped the final at the seats and kept the weights as issued."
    after:
      light: ./blocked-after-light.avif
      dark: ./blocked-after-dark.avif
      alt: "Final loadsheet: Operations issued this loadsheet as the final one for AA4909. Passengers 296, crew 2/3, ZFW 208.9 t, payload 40.3 t, cargo 8.5 t and block fuel 12.7 t, revision 1. The loadsheet plans 296 passengers and the cabin has 220 seats. Edit it to finish boarding. Cancel and Edit below, Accept greyed out."
      caption: "Accept is off, and the dialog names the passengers and the seats."
footnote: "The dialogs were opened for the shots and closed without confirming. The demo aircraft was given a smaller cabin layout."
---

Since 2.159.0, Finish boarding opens on the loadsheet Operations issued last, and accepting a loadsheet with more passengers than seats gave a final that named as many as there were seats and kept the weights as issued. Now Accept keeps Operations' loadsheet as the final exactly as they issued it, so one that doesn't fit the cabin can't be accepted. Accept is off, the dialog names the passengers and the seats, and Edit opens the three steps for you to set the passengers you boarded. The same holds when the cabin has room overall but one cabin class has more passengers than seats.
