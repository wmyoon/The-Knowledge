# Clinical trials quiz

Five random questions on how medicines are tested, drawn from a bank of ten, in all 24 official EU languages, with a 3D scene that reacts to every answer. It installs on an iPhone Home Screen and works offline.

**Play it:** https://wmyoon.github.io/clinical-trials-quiz/

To install on an iPhone, open the link in Safari, tap Share, then "Add to Home Screen".

The questions are based on [Explaining Clinical Trials](https://www.youtube.com/watch?v=QQNoyQqt3tc), a video by the European Medicines Agency. This quiz is unofficial and has no connection with the Agency.

The translations are machine-written and have not been checked by native speakers.

## Files

- `index.html`: the whole app, including the questions in every language (`WORDS`), the 3D scene and three.js
- `sw.js`: keeps an offline copy. Change the version in `NAME` whenever another file changes, so that phones pick up the update
- `manifest.webmanifest`, `icons/`: the app's name and icons
- `libre-franklin-*.woff2`: the font (Greek text uses the device's own font)
- `LICENCES.txt`: licences for three.js and Libre Franklin
