# Privacy Policy — Muzik Player

**Effective Date:** June 1, 2026 **Last Updated:** June 1, 2026 **Developer:** Raj Srivastava (@rajsriv)


## Overview

Muzik Player is a local music player application for Android. This Privacy Policy explains what data the app accesses, what it does with that data, and what it does not do. We believe privacy should be the default — not a setting you have to hunt for.

The short version: **Muzik Player does not collect, store, transmit, or share any personal data.** Everything stays on your device.


## 1. What Data the App Accesses

Muzik Player requests the following permissions on your device solely to provide its core functionality:

### 1.1 Storage / Media Access

- **What we access:** Audio files via Android's granular media permissions (`READ\_MEDIA\_AUDIO` on Android 13 / API 33 and above, or device storage access on earlier versions). This covers music, podcasts, or other audio in your device storage or SD card.

- **Why:** To read, index, and play your local music library. Without this, the app cannot function.

- **What we do NOT do:** We do not copy, upload, transmit, or back up your audio files or file names to any server.

### 1.2 Media Metadata

- **What we access:** Track title, artist name, album name, album artwork, duration, and codec information embedded in your audio files — read via Android's MediaStore API.

- **Why:** To display track information, album art, and to populate your library view and cassette track view.

- **What we do NOT do:** This metadata never leaves your device.

### 1.3 Device Sensors (Shake to Shuffle)

- **What we access:** The device accelerometer, if you enable the "Shake to Shuffle" feature in Settings.

- **Why:** To detect a shake gesture and skip to a random track.

- **What we do NOT do:** Sensor data is processed entirely on-device in real time and is never stored or transmitted.


## 2. What Data the App Does NOT Access

To be completely explicit, Muzik Player does **not** access:

- Your contacts, call logs, or messages

- Your camera or microphone

- Your location (GPS or network-based)

- Your calendar or reminders

- Your photos or images beyond album art embedded in audio files

- Any account credentials or identifiers

- Your network traffic or browsing history

- Any other app's data


## 3. Data Storage

Muzik Player stores the following data **locally on your device only:**

- **Favorites list** — tracks you have marked as favorites, saved to local app storage.

- **Playlists** — playlist names and track references you create within the app, saved to local app storage.

- **Settings preferences** — your chosen theme palette, lyrics style, player card style, and toggle states (HiFi Audio Engine, Shake to Shuffle, etc.), saved to local SharedPreferences.

None of this data is synced to a cloud service, shared with third parties, or accessible to the developer.


## 4. Internet Access

Muzik Player does **not** require an internet connection to function and does **not** make any network requests. There are no:

- Analytics SDKs (no Firebase Analytics, no Mixpanel, no similar tools)

- Advertising SDKs or ad networks

- Crash reporting services that transmit data externally

- Remote configuration or feature flag services

- Streaming services or content delivery networks

While Muzik Player includes the standard Android `INTERNET` permission as a technical requirement for certain build dependencies, the app never utilizes this permission to transmit data, make external network requests, or connect to remote servers.


## 5. Third-Party Services

Muzik Player does not integrate any third-party services, SDKs, or libraries that collect user data. The app is built entirely with:

- **Kotlin** and the **Jetpack Compose** UI toolkit (Google / Android Open Source Project)

- **Android MediaStore API** (part of the Android operating system)

These are core platform components governed by Google's standard Android developer terms, not third-party data services.


## 6. Children's Privacy

Muzik Player does not knowingly collect any data from anyone, including children under the age of 13 (or the applicable age in your jurisdiction). Since no data is collected at all, the app is safe for use by all ages. If you are a parent or guardian with concerns, please contact us at the address below.


## 7. Data Security

Since Muzik Player does not transmit any data, there is no data in transit to secure. All app data (favorites, playlists, settings) is stored in your device's private app storage, which is sandboxed by Android's security model and inaccessible to other apps without root access.


## 8. Your Rights

Because Muzik Player does not collect or store any personal data on external servers, there is no personal data held by the developer to access, export, correct, or delete. All data you create within the app (playlists, favorites, settings) is fully under your control and can be removed at any time by uninstalling the app or clearing the app's data from Android Settings → Apps → Muzik Player → Clear Data.


## 9. Changes to This Policy

If we introduce any features in future versions that change how data is handled — for example, cloud sync, streaming, or account features — this Privacy Policy will be updated before those features are released, and the new effective date will be reflected at the top of this document. We encourage you to check back if you update the app.



## 10. Contact

If you have any questions about this Privacy Policy or how the app handles data, please reach out:

**Developer:** Raj Srivastava   
**Email:** raj2005pc@gmail.com   
**GitHub:** [github.com/rajsriv](https://github.com/rajsriv)   
**Repository:** [github.com/rajsriv/muzik-Player](https://github.com/rajsriv/muzik-Player)


*This Privacy Policy applies solely to the Muzik Player Android application developed by @rajsriv. It does not apply to any third-party websites or services linked from this document.*

