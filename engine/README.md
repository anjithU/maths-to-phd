# Lesson engine

- `shell.html`: page template with `{{placeholders}}`
- `lesson.css`: shared styles
- `engine.js`: helpers (`graph`, `sliders`, `kv`, `mcq`, number parsing) and `boot()`, which renders key ideas, the practice generator with mastery tracking, world cards and code tabs
- `build.py`: `python3 engine/build.py <lesson dir>` combines the above with the lesson's `lesson.html`, `lesson.js` and `code/*` into `index.html`
- `test.js`: smoke test in jsdom (`npm i jsdom` first); answers 80 generated questions and reports failures
