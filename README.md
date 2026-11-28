# Buildzle

Buildzle is a hands-on puzzle system built from magnetic cubes. This browser game adapts its square-frame challenges into digital tiles. The pieces are simple. The solution may not be.

## Play

- Fill the entire outer border of the board to form a square, using every tile in one connected structure.
- Every tile must connect orthogonally to at least two neighbors; all turns are right angles.
- Coral tiles form straight sections; teal tiles mark turns and intersections.
- Drag tiles or select a tile and then a cell. Move placed tiles freely or return them to the tray. Selecting a placed tile and then an occupied cell swaps them.
- Keyboard: use the color buttons to select a tile, arrow keys to navigate the grid, Enter or Space to select/place, Delete to return a placed tile, and Escape to clear selection.
- The rules engine accepts any structure that satisfies the rules and edition inventory. Rounds are shuffled and untimed. Choose Next round whenever you like.

## Run locally

Run `python3 -m http.server 8000` from this directory and open `http://localhost:8000/`. No package installation, build step, API key or game server is required. The game uses native browser modules, pointer events and Web Audio. Sound can be turned off.

## Publish

Publish this directory at the root of the `buildzle` GitHub Pages repository, including `.nojekyll`. The official URL is https://buildiful.github.io/buildzle/.

## Tests

Run `node --test tests/game.test.mjs` with Node.js. Tests verify each edition's solvability, alternate orientations, full-perimeter requirements, rule violations and inventory handling. Known valid structures are included as test fixtures, not used by the game runtime.

## Privacy

Gameplay and solution validation run locally. Browser storage retains the current puzzle, shuffled round order and sound setting where available. The updated inventory format starts a new round when upgrading from the initial release, preserving the sound preference. The official site uses Buildiful Analytics v2.1.0 for page visits and selected basic actions, subject to regional policy and privacy signals. See [Privacy](privacy.html) and [Analytics](ANALYTICS.md).

## License

Source code is available under the MIT License. Buildiful® branding and official assets are excluded; see [TRADEMARKS.md](TRADEMARKS.md).
