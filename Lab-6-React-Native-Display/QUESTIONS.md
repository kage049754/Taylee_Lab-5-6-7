# Laboratory 6 — React Native Layout and Display Components: Answers

## Q1. Why does React Native use `View` and `Text` instead of `div` and `p`?

React Native does not run in a browser and has no DOM. `div` and `p` are HTML tags
that a browser engine parses and paints. React Native instead renders to **native
platform widgets**: on Android a `View` becomes a `ViewGroup`, on iOS a `UIView`,
and `Text` becomes a native `TextView`/`UILabel`. There is no HTML parser and no
CSS engine in between.

So `View` and `Text` are abstractions that map onto the host platform's own views,
which is what makes a React Native screen look and feel native and why the same
code runs on Android and iOS. Text must be inside `Text` because only that
component knows how to measure and draw text using the platform's text engine.

## Q2. Why do we use `StyleSheet.create()` instead of plain JavaScript objects?

- **Validation and immutability.** `StyleSheet.create()` checks the style
  properties at creation time and returns an opaque, immutable reference rather
  than a plain object, so a style cannot be accidentally mutated.
- **Created once, not every render.** Inline objects are a new object on every
  render; style sheets are registered once and reused, which avoids needless work
  in the render and diffing cycle.
- **Smaller bridge traffic.** Styles are passed to the native side as registered
  IDs rather than serialised objects on each render.
- **Consistency.** All styles live in one place, keys are camelCase, and editors
  can autocomplete valid properties.

## Q3. What is the default `flexDirection` in React Native, and how is it different from the web?

The default is **`column`** — children stack from top to bottom. On the web the
default is **`row`** — block-level elements stack top to bottom in normal flow,
but a flex container lays out items left to right.

React Native chose column as the default because phone screens are tall and
narrow, so vertical stacking is the common case. The consequence is that a
developer coming from CSS has to set `flexDirection: "row"` explicitly to get a
side-by-side layout, and `flex: 1` is used to make a child fill the remaining
space along the main axis.
