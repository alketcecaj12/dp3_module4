# Danskly · Danskuddannelse 3, Modul 4

Danish exam practice with English explanations. The 90 activities are original exercises based on course topics. They are unofficial practice material.

## Start studying

Extract the ZIP and open **index.html** in a browser. This single file includes the app, illustrations and fonts. It works offline without installing anything.

- Start a 10-question mixed session or select a topic.
- Use **Mistakes** to revisit incorrect answers. Correct retries remove them from the list.
- Open **Timed writing** for Opgave 1 or 2. Choose a time limit before typing. The default 10 and 25 minutes are adjustable practice targets.
- Use **Review writing** to check your answer against the prompts, the rubric and a sample response. You assess meaning and tone yourself.
- Open **Progress** for your accuracy and completed writing. The initials in the header open study settings.

Your browser stores drafts and progress locally when storage is available. The offline copy and the hosted site keep separate records. Use the same browser and file location to return to your work. Clearing browser data can remove saved results. The downloadable copy has no login, so keep it private if you want to limit access.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Ready-to-open offline edition |
| `dist/index.html` | Entry point for web hosting |
| `dist/course.js` | Vocabulary, sentence and reading items, writing prompts and model answers |
| `dist/logic.js` | Grading, mixed sessions, word counting and review history |
| `dist/app.js` | Interface, timers and browser storage |
| `dist/main.css` | Responsive layout and styles |
| `dist/art/` and `dist/fonts/` | Local illustrations, typefaces and font licences |
| `harbour.mjs` | Rebuilds the Copenhagen illustration |
| `study.test.mjs` | Tests for study logic and content |
| `build-offline.mjs` | Bundles the static app into the root HTML file |

## Development

Edit the files in `dist/`. Use Node.js 22.12 or newer to test and regenerate the offline edition. No npm dependencies are required. Run these commands from the project directory.

```sh
node --test study.test.mjs
node build-offline.mjs
```

For a local web preview, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` and open [localhost](http://127.0.0.1:8000). The offline edition can be opened directly.

The vocabulary and reading item arrays list the correct answer first. The app shuffles the options for display. In sentence items, a vertical bar separates the fixed first part from the movable chunks. Keep existing item IDs stable to preserve the meaning of saved progress.
