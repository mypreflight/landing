---
changelog: app
version: "2.157.0"
---

**Operations can regenerate the preliminary loadsheet until boarding finishes!**

Give an aircraft its cabin layout after the flight plan was imported, then issue the loadsheet again with the passengers seated in it.

- **Regenerate**: sits beside Update on the loadsheet card, and both stay open until boarding finishes. Passengers without a seat are offloaded, and their mass comes off the payload and the ZFW.
- **One dialog says what changes**: it names the revision and the cabin, says the manifests and the NOTOC are drawn again, and whether the pilot has already checked in.
- **A new manifest, flagged in your briefing**: if it happens after you check in, the Passengers card and the passenger list say a new version is available, and when, until you close it. The card's footer always shows the manifest's revision.
