# Twin Lanterns — test log

- Logic test (Node, DOM stub): title boot, then for each of the six scenes —
  7 differences registered, wrong click penalised (−5s, mistake counted),
  hint consumed, all seven guesses found on alternating twins, remaining
  counter reaches 0 and the scene ends in win/campaign. 25/25 checks pass.
- Browser render test: served `game/` over local HTTP and rendered the four
  staged states (`?shot=cover|market|shrine|win`) in a real browser at
  1280×720; screenshots in `screenshots/` are those renders (98–122 KB
  JPEGs), no page errors. Cover and market/shrine shots show both twins,
  gold-starred found markers, unfound differences, the remaining counter,
  timer, score and combo; the win shot shows the completion card.
- Hand-in: `MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and
  `screenshots/` and writes `out/dossier.json` (626 KB) with no refusal.
- Offline check: the game loads only `src/main.js`, `src/scenes.js`,
  `src/art.js` and `src/audio.js` from its own folder; all art is procedural
  canvas and all sound is generated WebAudio, so there are no network
  requests and no asset files.
