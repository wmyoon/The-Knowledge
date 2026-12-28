# The Knowledge

A 3D quiz on EU medicines, with a scene that reacts to every answer. Seven topics, five questions a round, in all 24 official EU languages. It installs on an iPhone Home Screen and works offline.

**Play it:** https://wmyoon.github.io/clinical-trials-quiz/

To install on an iPhone, open the link in Safari, tap Share, then "Add to Home Screen".

## Topics and sources

- Clinical trials: five questions drawn at random from ten on [Explaining Clinical Trials](https://www.youtube.com/watch?v=QQNoyQqt3tc), a video by the European Medicines Agency
- Access to medicines, Medicines for children, Competitiveness and innovation, Rare diseases, Antimicrobial resistance, and What applies when: five questions each on the European Commission's factsheets about the [2026 EU pharmaceutical legislation](https://health.ec.europa.eu/medicinal-products/new-eu-pharmaceutical-legislation-2026_en)

The app is unofficial and has no connection with the Commission or the Agency. The translations are machine-written and have not been checked by native speakers.

## Files

- `index.html`: the whole app, including the questions in every language (`WORDS`), the topics (`TOPICS`), the 3D scene and three.js
- `sw.js`: keeps an offline copy. Change the version in `NAME` whenever another file changes, so that phones pick up the update
- `manifest.webmanifest`, `icons/`: the app's name and icons
- `libre-franklin-*.woff2`: the font (Greek text uses the device's own font)
- `LICENCES.txt`: licences for three.js and Libre Franklin
