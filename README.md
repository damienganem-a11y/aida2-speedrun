# 🤿 AIDA2 Speedrun

**Freediver theory, minus the 139 pages.**

A fun, mobile-friendly trainer for the AIDA2 Freediver theory exam: short lessons, quick quizzes, a mock exam and a numbers blitz.

👉 **Play:** https://damienganem-a11y.github.io/aida2-speedrun/

## What's inside

- **11 lessons**: each chapter as a 2-minute read with a TL;DR, the numbers to know, the must-know points and the classic exam traps
- **193 multiple-choice questions** with an explanation after every answer
- **Mock exam**: 30 questions across all chapters, 25 minutes, pass at 75% (like the real AIDA2 theory exam)
- **Numbers blitz**: 60 seconds of depths, pressures, times and ratios
- **Fix mistakes**: replays only what you got wrong
- **Cheat sheet**: every key number and acronym on one page
- **Depth gauge**: every mastered question takes you deeper, 20 m = everything mastered
- **Buddy mode**: several players per device, plus challenge links that give your friend the exact same exam

Progress is stored in your browser (localStorage). Nothing is sent anywhere.

## Run it locally

It's two static files. Open `index.html` in a browser, or:

```bash
python3 -m http.server
```

## Edit the questions

Everything lives in `data.js`. In each question, `a[0]` is the correct answer (options are shuffled at runtime). Add `n: true` to include a question in the Numbers blitz.

## Disclaimer

Unofficial study companion, written from the AIDA2 Freediver Manual v2.0 (2025). Not affiliated with or endorsed by AIDA International. The official manual and your AIDA instructor are the reference. Never hold your breath in water without a qualified buddy.
