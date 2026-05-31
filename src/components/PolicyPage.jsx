import styles from './PolicyPage.module.css'

export default function PrivacyPolicy() {
  return (
    <div className={`bento-card ${styles.contentCard} text-dark`}>
      <h1>Privacy Policy — Muzik Player</h1>
      <p className={`muted-dark ${styles.meta}`}>
        <strong>Effective Date:</strong> June 1, 2026<br />
        <strong>Last Updated:</strong> June 1, 2026<br />
        <strong>Developer:</strong> Raj Srivastava (@rajsriv)
      </p>

      <h2>Overview</h2>
      <p>Muzik Player is a local music player application for Android. This Privacy Policy explains what data the app accesses, what it does with that data, and what it does not do. We believe privacy should be the default — not a setting you have to hunt for.</p>
      <p>The short version: <strong>Muzik Player does not collect, store, transmit, or share any personal data.</strong> Everything stays on your device.</p>

      <h2>1. What Data the App Accesses</h2>
      <p>Muzik Player requests the following permissions on your device solely to provide its core functionality:</p>
      
      <h3>1.1 Storage / Media Access</h3>
      <ul>
        <li><strong>What we access:</strong> Audio files via Android's granular media permissions (<code>READ_MEDIA_AUDIO</code> on Android 13 / API 33 and above, or device storage access on earlier versions). This covers music, podcasts, or other audio in your device storage or SD card.</li>
        <li><strong>Why:</strong> To read, index, and play your local music library. Without this, the app cannot function.</li>
        <li><strong>What we do NOT do:</strong> We do not copy, upload, transmit, or back up your audio files or file names to any server.</li>
      </ul>

      <h3>1.2 Media Metadata</h3>
      <ul>
        <li><strong>What we access:</strong> Track title, artist name, album name, album artwork, duration, and codec information embedded in your audio files — read via Android's MediaStore API.</li>
        <li><strong>Why:</strong> To display track information, album art, and to populate your library view and cassette track view.</li>
        <li><strong>What we do NOT do:</strong> This metadata never leaves your device.</li>
      </ul>

      <h3>1.3 Device Sensors (Shake to Shuffle)</h3>
      <ul>
        <li><strong>What we access:</strong> The device accelerometer, if you enable the "Shake to Shuffle" feature in Settings.</li>
        <li><strong>Why:</strong> To detect a shake gesture and skip to a random track.</li>
        <li><strong>What we do NOT do:</strong> Sensor data is processed entirely on-device in real time and is never stored or transmitted.</li>
      </ul>

      <h2>2. What Data the App Does NOT Access</h2>
      <p>To be completely explicit, Muzik Player does <strong>not</strong> access:</p>
      <ul>
        <li>Your contacts, call logs, or messages</li>
        <li>Your camera or microphone</li>
        <li>Your location (GPS or network-based)</li>
        <li>Your calendar or reminders</li>
        <li>Your photos or images beyond album art embedded in audio files</li>
        <li>Any account credentials or identifiers</li>
        <li>Your network traffic or browsing history</li>
        <li>Any other app's data</li>
      </ul>

      <h2>3. Data Storage</h2>
      <p>Muzik Player stores the following data <strong>locally on your device only:</strong></p>
      <ul>
        <li><strong>Favorites list</strong> — tracks you have marked as favorites, saved to local app storage.</li>
        <li><strong>Playlists</strong> — playlist names and track references you create within the app, saved to local app storage.</li>
        <li><strong>Settings preferences</strong> — your chosen theme palette, lyrics style, player card style, and toggle states (HiFi Audio Engine, Shake to Shuffle, etc.), saved to local SharedPreferences.</li>
      </ul>
      <p>None of this data is synced to a cloud service, shared with third parties, or accessible to the developer.</p>

      <h2>4. Internet Access</h2>
      <p>Muzik Player does <strong>not</strong> require an internet connection to function and does <strong>not</strong> make any network requests. There are no:</p>
      <ul>
        <li>Analytics SDKs (no Firebase Analytics, no Mixpanel, no similar tools)</li>
        <li>Advertising SDKs or ad networks</li>
        <li>Crash reporting services that transmit data externally</li>
        <li>Remote configuration or feature flag services</li>
        <li>Streaming services or content delivery networks</li>
      </ul>
      <p>While Muzik Player includes the standard Android <code>INTERNET</code> permission as a technical requirement for certain build dependencies, the app never utilizes this permission to transmit data, make external network requests, or connect to remote servers.</p>

      <h2>5. Third-Party Services</h2>
      <p>Muzik Player does not integrate any third-party services, SDKs, or libraries that collect user data. The app is built entirely with:</p>
      <ul>
        <li><strong>Kotlin</strong> and the <strong>Jetpack Compose</strong> UI toolkit (Google / Android Open Source Project)</li>
        <li><strong>Android MediaStore API</strong> (part of the Android operating system)</li>
      </ul>
      <p>These are core platform components governed by Google's standard Android developer terms, not third-party data services.</p>

      <h2>6. Children's Privacy</h2>
      <p>Muzik Player does not knowingly collect any data from anyone, including children under the age of 13 (or the applicable age in your jurisdiction). Since no data is collected at all, the app is safe for use by all ages. If you are a parent or guardian with concerns, please contact us at the address below.</p>

      <h2>7. Data Security</h2>
      <p>Since Muzik Player does not transmit any data, there is no data in transit to secure. All app data (favorites, playlists, settings) is stored in your device's private app storage, which is sandboxed by Android's security model and inaccessible to other apps without root access.</p>

      <h2>8. Your Rights</h2>
      <p>Because Muzik Player does not collect or store any personal data on external servers, there is no personal data held by the developer to access, export, correct, or delete. All data you create within the app (playlists, favorites, settings) is fully under your control and can be removed at any time by uninstalling the app or clearing the app's data from Android Settings → Apps → Muzik Player → Clear Data.</p>

      <h2>9. Changes to This Policy</h2>
      <p>If we introduce any features in future versions that change how data is handled — for example, cloud sync, streaming, or account features — this Privacy Policy will be updated before those features are released, and the new effective date will be reflected at the top of this document. We encourage you to check back if you update the app.</p>

      <h2>10. Contact</h2>
      <p>If you have any questions about this Privacy Policy or how the app handles data, please reach out:</p>
      <p>
        <strong>Developer:</strong> Raj Srivastava<br />
        <strong>Email:</strong> <a href="mailto:raj2005pc@gmail.com">raj2005pc@gmail.com</a><br />
        <strong>GitHub:</strong> <a href="https://github.com/rajsriv" target="_blank" rel="noopener noreferrer">github.com/rajsriv</a><br />
        <strong>Repository:</strong> <a href="https://github.com/rajsriv/muzik-Player" target="_blank" rel="noopener noreferrer">github.com/rajsriv/muzik-Player</a>
      </p>
      
      <p className="muted-dark" style={{ marginTop: 48, fontSize: '0.85rem' }}>
        <em>This Privacy Policy applies solely to the Muzik Player Android application developed by @rajsriv. It does not apply to any third-party websites or services linked from this document.</em>
      </p>
    </div>
  )
}
