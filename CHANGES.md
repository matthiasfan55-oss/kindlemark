# Changes made straight on the built game

`game.js` here is the bundle, so these edits were made in it, not in `kindlemark-site-full/src`.
Each source file starts with a `// ../kindlemark-site-full/src/...` line in the bundle.
**Copy these into the source before the next build, or that build will undo them.**

## 1. iPad, PC and phone pass, and Townsfolk

New files (copy whole):
- `src/ext/folk.js`, `src/ext/folk.view.js`: the Townsfolk expansion
- `src/touch.js`: rewritten

Edited:
- `src/ext/index.js`, `src/ext/index.view.js`: register `folk`; expansions can add foods with `content.foods`
- `src/ext/trials.js`: `folk` added to `OTHERS`, so trials stay base game only
- `src/data.js`: Ilse and Hob also like the new workplaces
- `src/ui.js`: phone layout, dock, folding panels, bulk buttons, touch wording, `first()` hook for expansions
- `src/view.js`: `px()`, `settle()`, `held`
- `src/main.js`: `offer()`, `clear()`, quiet catch-up after short breaks, the replaced city is kept, share a save, update notice
- `style.css`, `index.html`, `offline.js`

## 2. Plans, goods pages, decorations

New files: `src/ext/street.js`, `src/ext/street.view.js` (Street life: twelve decorations, own build tab).

Edited:
- `src/sim.js`: `plans` (`plan`, `planAt`, `planCost`, `unplan`, `tickPlans`), `hist`; both are saved
- `src/ui.js`: `m_plans`, `m_good`, Goods tabs (`work`, `hist`), `later()` buttons
- `src/view.js`: planned buildings are drawn as blue outlines
- `src/main.js`: placing without the materials makes a plan
- `src/audio.js`: sound comes back after iPadOS pauses it
- `src/data.js`: `decor` build category

## 3. Skies

New files: `src/ext/skies.js`, `src/ext/skies.view.js` (weather with forecasts, fires, falling stars, four buildings).

Edited: `src/view.js` `weather()` follows the real weather; `src/ui.js` dial badge (`badge`, `seasonTip` hooks); `src/audio.js` thunder.

## 4. Finding your way

- `src/main.js`: `aim()` (press a goal and it shows you where to start), picture mode, save a picture
- `src/ui.js`: `mini()` small map, `point()`/`pulsing()`, "Head for the next age" and "Clear queue" in Research, ‹ › to step through buildings of a kind

## 5. Old Ground

New files: `src/ext/digs.js`, `src/ext/digs.view.js` (mounds to dig out square by square, 24 finds in six sets, digging camp, museum).

## 6. Deeper study, deeds, hearth colours

New file: `src/deeds.js`. Edited: `src/data.js` (`deep_*` techs with `again`), `src/sim.js` (`techCost()`, `deep`), `src/view.js` (hearth picture uses the chosen colour).

## 7. Lands, callers, small life

New files: `src/critters.js` (cats, butterflies, birds), `src/events.js` (twelve events). Edited: `src/data.js` and `src/world.js` (Dune sea, Scattered isles, The old caldera; the four old lands make exactly the same maps as before), `src/ui.js` (Menu button in the top bar).

## 8. Area tool

`src/sim.js` `moveGroup()`; `src/main.js` `boxed()`, `areaDrag()`, `areaDo()`; `src/touch.js` the card for it (also used with a mouse); `src/view.js` draws the box.

## 9. Speed, guide, what is new

- `src/sim.js`: `seek()` and `stock()` skip empty stores first (same results, less work); catching up after a long absence takes well under half the time
- `src/ui.js`: `m_news` (once, for cities that were here before) and `m_guide`

## 10. The Big Pot

New files: `src/ext/cook.js`, `src/ext/cook.view.js` (cookhouse, twenty recipes to find, meals for the whole town).

## 11. Sound, earlier saves, broken positions

- `src/audio.js`: `ambience()` (rain, wind, fire, birds, crickets) with its own volume
- `src/main.js`: `keepOld()`, `olds()`: three earlier copies of each slot
- `src/sim.js`: nothing can be placed without a position; saves the old version wrote that way are repaired on load. In the old version, tapping "Place here" before dragging saved the hearth with no position.

## 12. The first hour

- `src/main.js` `offer()`: the hearth is offered on open ground with water, trees and soil close by, and the camera goes there. Later buildings are offered near the hearth while it is on screen
- `src/sim.js`, `src/ui.js`: one expansion goal at a time in the first age, and Wild, Works and Trials stay out of the side menu until the second
- Notices about a building can be tapped to go to it

## 13. Blueprints

`src/main.js` `prints()`, `savePrint()`, `fits()`, `stamp()`; `src/ui.js` `m_prints()`; `src/view.js` draws the ghost block. Saved with the Area tool, kept in `localStorage` under `km-prints`.

## 14. Districts

New files: `src/ext/quarters.js`, `src/ext/quarters.view.js` (workplaces of a kind that stand together get a name, a bonus and a charter). Also a Districts map view in `src/main.js` `setView()` and `src/ui.js` `m_views()`.

## 15. Comfort, and what a building does

- `src/ui.js` `about()`: what a building does, what it uses and makes, its workers and its cost. Shown while placing it and when a standing one is selected
- `src/main.js`: Text size and Save battery in the menu
- `src/touch.js`: press and hold a building to move it, two-finger tap takes back a path, double tap open ground to zoom in

## 16. The Watch: soldiers, walls, factions

New files: `src/ext/watch.js`, `src/ext/watch.view.js`. Seven factions with strongholds on the map (three of people, plus goblins, wolfkin, lizardfolk and trolls), raids, marches, gifts, terms, allied soldiers, honours. New building tab "Defence" in `src/data.js` `BCATS`. `src/sim.js` `stepCost()` knows about walls (`wtFoe`), and buildings save `wh` (wall damage). Raids start only after a muster yard is built, and never while away.

This was made without seeing the war and species work on the PC. Compare the two before merging them.

## 17. Jobs and people

`src/ui.js` `jobsNow()`, `jobsSlate()`, `m_jobs()`: people against jobs, always in the left panel. Opens a page with every trade, how many work there, and its priority.

## 18. Version 4.0: everything joined

Sections 1 to 17 are now in the source on the PC, together with the Realm (world map, armies, sieges, species, crowns), Old Magic, Small Gods, Delvers and the Tavern.
`game.js` here is built from that source. If you edit it here again, describe the change below, as before, so it can be brought back.

- A city has either the Watch or the Realm, never both (`src/ext/war.js`). Cities with `wt_` buildings keep the Watch; others get the Realm, set to Quiet.
- Fixed from the bundle: the O key for map views, naming a blueprint, City Idle import with an expansion off.
- Storm and snow particles are fewer again, on purpose. No purple anywhere, on purpose.
