---
title: "Your loadsheet leads with weight and flags cargo at risk"
date: 2026-12-23T17:00:00Z
version: "2.178.0"
area: "Briefing"
summary: "The Loadsheet card leads with zero fuel weight, then payload and cargo, and draws how the load is spread across the compartments. Its cold chain counts every shipment but lists only those at elevated or high risk, each with the reason. The rest open with one click."
figures:
  - before:
      light: ./low-before-light.avif
      dark: ./low-before-dark.avif
      alt: "The Loadsheet card for AA4908 from Boston to Philadelphia: passengers 296, crew 2/4, ZFW 208.9 t, payload 40.3 t and cargo 8.5 t in one row, with block fuel 12.7 t alone under it, then five compartments adding up to a deadload of 16,338 kg, and six cold chain shipments, all marked Low."
      caption: "Six figures that didn't fit one row, and a list of shipments that were all fine."
    after:
      light: ./low-after-light.avif
      dark: ./low-after-dark.avif
      alt: "The same card leading with 208.90 t of zero fuel weight beside two containers on their dollies, then payload 40.30 t and cargo 8.50 t, a bar for each of the five compartments above the deadload of 16,338 kg, and Cold chain: 6 shipments, all low risk, with Show all 6 shipments."
      caption: "Zero fuel weight first, a bar for each compartment, and one line when nothing is at risk."
  - before:
      light: ./risk-before-light.avif
      dark: ./risk-before-dark.avif
      alt: "The Loadsheet card for AA4909: eight cold chain shipments, seven marked Low, with diagnostic reagent kits marked High in third place."
      caption: "The one shipment at high risk sat third in a list of eight."
    after:
      light: ./risk-after-light.avif
      dark: ./risk-after-dark.avif
      alt: "The same flight: Cold chain, 8 shipments, 1 at high risk, then only the diagnostic reagent kits with a 36.9 h margin, marked High, because an 8.5 h connection leaves the shipment on a passive shipper longer than it should be, and Show all 8 shipments."
      caption: "Now it's the only one listed, with the reason under it."
  - after:
      light: ./risk-all-after-light.avif
      dark: ./risk-all-after-dark.avif
      alt: "The same card with every shipment open: the diagnostic reagent kits first, then the low-risk ones by margin from 39.5 h to 79.3 h, with one assay reagents line marked x2 and Show only shipments at risk at the foot."
      caption: "Show all adds the low-risk shipments, the tightest margin first."
  - before:
      light: ./ops-before-light.avif
      dark: ./ops-before-dark.avif
      alt: "Operations' loadsheet for LH405 from New York JFK to Frankfurt: six figures in a row, four compartments, five cold chain shipments and the Regenerate manifest and Update buttons."
      caption: "Operations read the same flat card."
    after:
      light: ./ops-after-light.avif
      dark: ./ops-after-dark.avif
      alt: "The same loadsheet leading with 164.72 t of zero fuel weight, with a bar for each compartment, the one shipment at high risk and the two at elevated risk with their reasons, and Rev 1 beside the two buttons."
      caption: "Operations get the new card too, with the revision beside its buttons."
---

The Loadsheet card repeated the passengers, the crew and the block fuel that the cards around it already show, while the weight you check first sat third in the row. It now keeps to what only the loadsheet can tell you: how heavy the aircraft is before fuel, how much of that is cargo, and where it sits in the holds. The cold chain used to give every shipment the same space, so one that might not stay cold was easy to miss among those that would.
