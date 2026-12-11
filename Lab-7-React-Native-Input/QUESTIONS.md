# Laboratory 7 — React Native Input and Interaction Components: Answers

## Q1. What is the difference between `Button` and `Pressable`? When would you choose `Pressable`?

`Button` is a thin wrapper around each platform's native button. It takes only
`title`, `onPress`, `color` and `disabled`, and its look is fixed by the platform,
so it cannot be made to match a design.

`Pressable` is a lower-level touch wrapper: it renders whatever children you give
it, its `style` may be a function that receives `{ pressed }`, and it also exposes
hover and focus states. That means you can change the background, scale, opacity
or shadow while the finger is down.

Choose `Pressable` whenever the button must follow a custom design, needs a
pressed-state animation or colour change, or must contain an icon and text
together — which is exactly the case in this lab, where the background changes
while held and a tap resets the counter.

## Q2. When would you use `FlatList` instead of `ScrollView`?

`ScrollView` renders **all** of its children at once, even the ones off screen, so
its cost grows with the amount of content. It is appropriate for a short, static
page — a form, a profile screen, a few paragraphs.

`FlatList` **virtualises**: it only keeps a small window of rows mounted, recycles
them as you scroll, and re-renders rows efficiently thanks to `keyExtractor`. It is
the right choice for long or dynamic data — chat messages, feeds, a product list,
anything fetched from an API — because memory use stays roughly constant no matter
how many items there are. As the lab hint notes, a `FlatList` is already
scrollable, so nesting one inside a `ScrollView` should be avoided; extra content
belongs in `ListHeaderComponent` instead.

## Q3. Why does `TextInput` use `onChangeText` instead of `onChange` with `event.target.value`?

`event.target.value` is a DOM concept: it assumes a browser element that holds a
`value` property and a synthetic event object that points at it. React Native has
no DOM, so there is no `target` to read from.

The native text field already hands the current string to the JavaScript side, so
`TextInput` exposes `onChangeText(text)` and passes the string directly. This is
simpler and avoids rebuilding an event abstraction that does not exist on the
native side. The value is then kept in state with `useState`, and the component is
controlled by passing that state back as `value`.
