# Brain Training Arcade

Needs Node.js 20 or newer.

    npm install
    npm run dev      # play locally
    npm test         # check question generators
    npm run build    # production files in dist/

## Structure
- src/core: random numbers, saved progress
- src/games: one file per question generator, plus the registry
- src/ui: home screen and round screen
- src/styles, tests

## Adding a game
Write a generator `(level) => Q(question, answer, hint, why)` and register it in src/games/index.js with its time limits.
