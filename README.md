# Maths to PhD

Relearning maths from school level up to PhD level, one lesson a week (~5 hours).

Every lesson has:
- **An interactive widget**: the lesson name, a visual explainer to play with, and lots of practice problems with instant feedback
- **A real-world application**
- **Code**: the same idea in two or more of Python, JavaScript, Rust and C++
- **The original text**: a passage from the person who created the idea

## Plan

| Step | Content | Source | Time |
|---|---|---|---|
| 1. Foundations | Sets, functions, trigonometry, sequences, combinatorics, coordinate geometry, limits, statistics | NCERT Class 11 | ~3-4 months |
| 2. Core tools | Matrices, calculus, differential equations, vectors, 3D geometry, probability | NCERT Class 12 | ~4 months |
| 3. University bridge | Proofs, linear algebra, real analysis, discrete maths, bigger coding projects | University texts | ~1 year |
| 4. PhD track | Abstract algebra, topology, complex analysis, then a specialism | Classic papers | ongoing |

**Languages:** JavaScript for the interactive visuals, Python for experiments and data, Rust and C++ for performance-heavy simulations.

**Original texts:** Euclid's *Elements*, Descartes' *La Géométrie*, Pascal and Fermat's letters, Newton, Leibniz, Euler, Bayes, Cauchy, Dedekind, Gauss, Galois, Riemann, Hilbert.

## Layout

```
step1-foundations/   one folder per lesson: widget, notes, practice, code/
step2-core-tools/
step3-university-bridge/
step4-phd-track/
originals/           reading notes on the original texts
```

## Step 1 lessons (NCERT Class 11)

| # | Lesson | Interactive | Original text |
|---|---|---|---|
| 1 | [Sets](step1-foundations/01-sets) | [open](https://claude.ai/artifact/GkA5Fhe8jDVMLmstuEQPgk) | Cantor, 1895 |
| 2 | [Relations and functions](step1-foundations/02-relations-functions) | [open](https://claude.ai/artifact/TUWSfU5tbjnHZ1skDB1xeZ) | Euler, 1748 |
| 3 | [Trigonometric functions](step1-foundations/03-trigonometric-functions) | [open](https://claude.ai/artifact/9pDyh7UQF4WmMod3cV4sYr) | Āryabhaṭa, 499 |
| 4 | [Complex numbers and quadratic equations](step1-foundations/04-complex-numbers) | [open](https://claude.ai/artifact/JqkhFU5QL35azfPcQQkFLN) | Cardano, 1545 |
| 5 | [Linear inequalities](step1-foundations/05-linear-inequalities) | [open](https://claude.ai/artifact/2NF4sGVZfBSuvhLQTTBqBX) | Harriot, 1631 |
| 6 | [Permutations and combinations](step1-foundations/06-permutations-combinations) | [open](https://claude.ai/artifact/YAiyyjDhEy9Gj5U19rMd9u) | Suśruta, Piṅgala, Bhāskara II |
| 7 | [Binomial theorem](step1-foundations/07-binomial-theorem) | [open](https://claude.ai/artifact/K6o5WVQcE95kE74FdY6R7R) | Piṅgala to Pascal, Newton 1676 |
| 8 | [Sequences and series](step1-foundations/08-sequences-series) | [open](https://claude.ai/artifact/K71CqDBNg76UXrE7fjbFfg) | Archimedes, c. 250 BCE |
| 9 | [Straight lines](step1-foundations/09-straight-lines) | [open](https://claude.ai/artifact/U1i3jyaDurAWTSWKxEX4Dg) | Fermat, 1636 |
| 10 | [Conic sections](step1-foundations/10-conic-sections) | [open](https://claude.ai/artifact/F35bJw3rfXv27BFGC2ACW5) | Apollonius; Kepler 1609 |
| 11 | [Introduction to 3D geometry](step1-foundations/11-three-dimensional-geometry) | [open](https://claude.ai/artifact/7t1NeeGarxeZhSgirVjENS) | Bernoulli, Parent, Euler |
| 12 | [Limits and derivatives](step1-foundations/12-limits-derivatives) | [open](https://claude.ai/artifact/JPetpSzcJ62BXReG7ZhySJ) | Leibniz, 1684 |
| 13 | [Statistics](step1-foundations/13-statistics) | [open](https://claude.ai/artifact/1qGYznMcVvEJpPrpsV9vth) | Pearson, 1894 |
| 14 | [Probability](step1-foundations/14-probability) | [open](https://claude.ai/artifact/EnrzZqQewNmwxsWQkGSaDM) | Pascal and Fermat, 1654; Kolmogorov 1933 |

## Building a lesson

Lessons 2 to 14 share one engine in `engine/` (styles, practice generator, graphs, code tabs). Edit a lesson's `lesson.html` and `lesson.js`, then run `python3 engine/build.py <lesson folder>` to rebuild its `index.html`.
