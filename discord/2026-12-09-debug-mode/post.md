---
changelog: transponder
version: "1.9.0"
---

**The Transponder can now write down everything it does, for your bug reports!**

Press d on the Transponder's console and everything it logs, down to the finest detail, goes into a text file beside it, named after the day and your flight. Press d again to stop.

- **The whole run**: the file starts with what the Transponder logged before you pressed d, so a problem from startup is in it too.
- **GSX, step by step**: what GSX offered, everything it sent, and why boarding or deboarding did or didn't start.
- **A GSX still loading is picked up**: the Transponder asks GSX for its feed again every 20 seconds instead of giving up until a restart.
