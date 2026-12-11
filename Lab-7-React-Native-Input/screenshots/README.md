# Lab 7 — Screenshots to capture (on your phone)

1. On the PC, open a terminal in this folder and run:

   ```bash
   npm install
   npx expo start
   ```

2. Phone and PC on the **same Wi-Fi**, then scan the QR code with **Expo Go**.
3. Update Expo Go from the store if it reports an SDK version mismatch.

Then take these screenshots **with the phone** and save them here:

| File to save | What must be visible |
| --- | --- |
| `Lab7-default.png` | a typed name (e.g. `Henry`), the greeting **"Hello, Henry!"**, the age field, and the counter at a non-zero value such as **3** |
| `Lab7-pressed.png` | the Pressable while being held — background changed and text showing "Let go to reset…" |
| `Lab7-darkmode.png` | the Switch turned on, dark background/text, foods list still readable |
| `Lab7-alert.png` | the native dialog open, showing title **Laboratory 7**, the message, and the **OK** button |

Tips:
- Start the counter at 3 with the `+` button so the screenshot matches the sample.
- For `Lab7-pressed.png` hold the red button with one finger and capture with the
  other hand, or use the phone's screen-record and take a frame.
- Scroll to show the five foods in at least one screenshot (dark mode is a good one).

## Reference (already verified)

`reference-web-light.jpeg` and `reference-web-dark.jpeg` show this exact `App.js`
rendered during testing. Note: `Alert.alert()` only displays on a real device —
the browser preview cannot show native dialogs, which is why `Lab7-alert.png`
must be taken on the phone.

