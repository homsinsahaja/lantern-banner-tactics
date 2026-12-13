# Lantern Banner — Bellwatch Tactics

![make.fun bounty](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)
![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/homsinsahaja/lantern-banner-tactics/rank.svg)
![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/homsinsahaja/lantern-banner-tactics/reward.svg)

An original turn-based tactics game built for the
[make.fun "best turn-based tactics game" bounty](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600).

Ash sprites are snuffing the hill lanterns one by one. Lead five Bellwatch
wardens — Bram the Bell Warden, Sella the Longbow, Odric the Ember Mage,
Maelis the Dawn Mender and Perrin the Mist Scout — across three night maps
(Ember Ford, the Sunken Orchard, Bellhill at Dusk) and relight every road
before dawn.

## How it plays

- **Grid & terrain:** a 12×9 board where forest and hills blunt blows and
  spoil aim, rivers and walls block movement, and lantern shrines heal
  wardens who start their phase on them. Flanking a foe from opposite sides
  raises hit chance.
- **Units:** five warden classes with distinct move, range and skills —
  a tank who shrugs off damage, an archer striking from 2–3 tiles, a mage
  whose cinder bursts splash to adjacent sprites, a healer who kindles
  allies back into the fight, and a fast scout with critical strikes.
- **Turn order:** your phase, then the ash sprite phase, with a live turn
  order bar, phase banners, and a battle log. Blue tiles show movement
  reach, red tiles attack reach; hovering a foe shows the exact damage,
  hit-chance and counterattack preview before you commit.
- **Enemy AI:** each sprite weighs every reachable tile against every
  warden it could hit — expected damage, kill and finishing bonuses,
  counterattack risk, cover and exposure — while ranged sprites keep
  their distance and the rest advance on the nearest lantern.
- **Progression:** three chapters of rising difficulty, wardens who rest
  (+10 HP) between chapters, score for routs, heals, speed and survivors,
  and a star-rated dawn (or a guttering defeat) at the end.

Keyboard and mouse: click to select / move / attack, arrows + Enter,
Tab for the next ready warden, E to end turn, W wait, U undo move,
Esc cancel, M sound. All art is drawn on canvas and all sound is
synthesized with WebAudio — no assets, no network requests.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser.

## Handing in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes
`/output/dossier.json` with the vendored make.fun library, verifying the
written bytes by read-back before it reports success:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots in `screenshots/` are real headless-Chromium renders of the
game's own code (`?shot=cover|title|enemy|win`, see `shots.json`).

## License

MIT — see [LICENSE](LICENSE).
