# Taylee — Laboratory 5, 6 and 7

Laboratory activities for **MongoDB** and **React Native (Expo)**.

| Lab | Topic | Folder |
| --- | --- | --- |
| 5 | MongoDB — database, CRUD, queries, aggregation, index | [`Lab-5-MongoDB`](./Lab-5-MongoDB) |
| 6 | React Native (Expo) — Layout and Display Components | [`Lab-6-React-Native-Display`](./Lab-6-React-Native-Display) |
| 7 | React Native (Expo) — Input and Interaction Components | [`Lab-7-React-Native-Input`](./Lab-7-React-Native-Input) |

## Repository structure

```
Taylee_Lab-5-6-7/
├── Lab-5-MongoDB/
│   ├── lab5_commands.js        # every command, in order, with comments
│   ├── QUESTIONS.md            # answers to Q1–Q3
│   └── screenshots/            # Step 2–8 output + final check
├── Lab-6-React-Native-Display/
│   ├── App.js
│   ├── app.json
│   ├── package.json
│   ├── assets/profile.png
│   ├── QUESTIONS.md
│   └── screenshots/
├── Lab-7-React-Native-Input/
│   ├── App.js
│   ├── app.json
│   ├── package.json
│   ├── QUESTIONS.md
│   └── screenshots/
└── README.md
```

## Lab 5 — MongoDB

Requires a local MongoDB server and the MongoDB Shell.

```bash
# start the shell
mongosh

# or run the whole lab file at once
mongosh --file Lab-5-MongoDB/lab5_commands.js
```

The script switches to the `school` database, creates the `students` collection,
inserts 10 documents, then performs the queries, updates, deletes, aggregation,
index creation and `explain()` comparison for Steps 1–8.

## Lab 6 — React Native Display Components

```bash
cd Lab-6-React-Native-Display
npm install
npx expo start
```

Scan the QR code with **Expo Go** (the phone and computer must be on the same
Wi-Fi network). The screen is a profile card: a header with a circular local
image, the name and the course; a scrollable body with a long bio, an online
image and a hobbies list; and a fixed footer. Layout uses Flexbox and all styling
is in `StyleSheet.create()`. The screen is wrapped in `SafeAreaView` from
`react-native-safe-area-context` with `StatusBar` from `react-native`.

## Lab 7 — React Native Input Components

```bash
cd Lab-7-React-Native-Input
npm install
npx expo start
```

Scan the QR code with **Expo Go**. Features:

- `TextInput` for the name, with state, live greeting and `keyboardType`
- age field with `placeholder` and numeric keyboard
- counter driven by `Button`
- custom `Pressable` that changes colour while pressed and resets the counter
- `Switch` that toggles dark mode
- `Alert.alert()` dialog with title, message and OK button
- `FlatList` of five favourite foods using `renderItem` and `keyExtractor`

All components live inside the `FlatList`'s `ListHeaderComponent` so the whole
screen scrolls as one list, as suggested in the lab hint.
