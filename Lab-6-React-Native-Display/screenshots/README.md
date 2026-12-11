# Lab 6 — Screenshots to capture (on your phone)

1. On the PC, open a terminal in this folder and run:

   ```bash
   npm install
   npx expo start
   ```

2. Make sure the phone and the PC are on the **same Wi-Fi**.
3. Open **Expo Go** on the phone and scan the QR code in the terminal
   (Android: Expo Go scanner. iOS: the Camera app).
4. If Expo Go complains about an SDK version, update the app from the store.

Then take these screenshots **with the phone** and save them here:

| File to save | What must be visible |
| --- | --- |
| `Lab6-header.png` | top of the screen: circular `profile.png`, name, course — nothing hidden under the notch/status bar |
| `Lab6-scrolled.png` | the body **scrolled down**: long bio, the online image, the hobbies list |
| `Lab6-footer.png` | bottom of the screen with the footer bar visible |

Tips:
- The body scrolls inside `ScrollView`; scroll with a finger before capturing.
- Wait for the online image to load before the scrolled screenshot.
- Do not crop the status bar — the point is to show `SafeAreaView` working.

## Reference (already verified)

`reference-web.jpeg` is a screenshot of this exact `App.js` rendered in a browser
during testing. It is only a reference of how the finished screen looks — the
submission screenshots should be the phone ones above.

