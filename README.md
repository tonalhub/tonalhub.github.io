# TonalHub

*Music, Language, Human*

The front page of [tonalhub.github.io](https://tonalhub.github.io): open tools and documents from
[TonalScript](https://tonalscript.com), the text language for music.

## TonalScript

- [TonalScript editor](https://app.tonalscript.com/) — type music as text and see it as a score; play and export it. Free.
- [TonalPad](https://github.com/tonalhub/tonal-pad) — your computer keyboard as a MIDI instrument
  ([open it](https://tonalhub.github.io/tonal-pad/)). MIT.
- [AI prompt](https://github.com/tonalhub/tonalscript/blob/main/ai/AI_PROMPT.md) — teaches AI assistants to write
  TonalScript. MIT.
- [Grammar](https://github.com/tonalhub/tonalscript/blob/main/grammar/GRAMMAR.md) — the complete language. CC BY 4.0.

## TonalAcademy

- [TonalAcademy](https://academy.tonalscript.com/) — lessons, chord reading and score puzzles, free.
- [TonalLibrary](https://tonalhub.github.io/library/) — TonalScript files for harmony, accompaniment, drums and songs:
  copy a script, open it in the editor, practise it in TonalCrystal or save it to My Atlas.
  The files are in [tonalscript/library](https://github.com/tonalhub/tonalscript/tree/main/library). CC BY 4.0.

## TonalLab

- [TonalAtlas](https://lab.tonalscript.com/tonal-atlas) — the score library as a map of keys; try My Atlas, which keeps
  the songs you learn in TonalAcademy on this device.
- [Spatial Score](https://lab.tonalscript.com/spatial-score) — a piece as motion in tonal space
  (also in a [crystal theme](https://lab.tonalscript.com/spatial-score?theme=crystal)).
- [TonalCrystal](https://lab.tonalscript.com/tonal-crystal) — sail the Tonnetz in three dimensions with TonalPad.

TonalAcademy, TonalAtlas, TonalLab and the TonalScript editor are not open-licensed.

`library/index.json` is built from the open library with `node library/build.mjs <tonalscript checkout>`.
