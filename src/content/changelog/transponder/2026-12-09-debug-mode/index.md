---
title: "Press d to record a debug log for your bug report"
date: 2026-12-09T15:47:08Z
version: "1.9.0"
area: "App"
summary: "Press d on the Transponder's console and everything it logs, down to the finest detail, goes into a text file beside it, named after the day and your flight. Send it with a bug report. The Transponder also keeps asking a GSX that's still loading for its feed, rather than giving up until a restart."
figures:
  - before:
      light: ./before.avif
      alt: "Transponder 1.8.0 at Boston, gate B30, with AAL4908 checked in and GSX boarding called: the log pane shows eight INFO lines, and the key row ends in [d] hide debug."
      caption: "d only opened the log pane, and only what the everyday log kept."
    after:
      light: ./after.avif
      alt: "The same moment in 1.9.0 with debug mode on: a notice says every log line goes to C:\\MyPreflight\\log-09-12-2026-AAL4908.txt, the log pane mixes DEBUG lines from the flight and GSX with the INFO ones, and the key row ends in [d] stop debug."
      caption: "Debug mode names the file it writes to, and the log shows the detail as it happens."
---

Until now, when GSX didn't start boarding or the Transponder lost track of something, the everyday log rarely said why. The debug file does: what GSX offered when the Transponder found it, everything GSX sent, the GSX switches it read from MyPreflight, and why it did or didn't start boarding or deboarding. It starts with what the Transponder logged earlier in the same run, so a problem from before you pressed d is in it too, and a new flight or midnight starts a new file. Sign-in secrets never go into it. A GSX that answers before its ground service feed is ready is now asked again every 20 seconds, so the turnaround appears once GSX has finished loading.
