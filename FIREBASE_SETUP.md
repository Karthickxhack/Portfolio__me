# Firebase Setup (Contact Messages + Chat Logs)

The contact form and chatbot are already wired to Firebase in `script.js`, but the
current Firestore security rules block writes with:

```
FirebaseError: Missing or insufficient permissions.
```

Fix it once in the Firebase Console:

## 1. Open Firestore

1. Go to <https://console.firebase.google.com/>.
2. Select the **portfolio-ca217** project.
3. Open **Build → Firestore Database**.
4. If the database does not exist yet, click **Create database** and start in
   **Production mode** (or Test mode, then replace the rules in step 2).

## 2. Publish the rules

1. Open the **Rules** tab.
2. Replace the contents with the rules in [`firestore.rules`](./firestore.rules).
3. Click **Publish**.

The rules allow:

- **`messages`**: anonymous visitors can *create* a contact message with strict field allowlisting (`name`, `email`, `subject`, `message`, `timestamp`, `createdAt`, `read == false`, `source == 'portfolio-contact'`, `page`, `userAgent`) and server timestamp verification. Reading, updating, and deleting are disabled for clients.
- **`chats`**: anonymous visitors can *create* chatbot log entries with strict field allowlisting (`text` 1–2000 chars, `sender` in `['user', 'bot']`, `timestamp`, `createdAt`, `sessionId`, `pageUrl`). Reading, updating, and deleting are disabled for clients.

You can still read everything in the Firebase Console because the console
bypasses security rules.

## 3. Where messages appear

- Contact form → Firestore collection **`messages`**
  - `name`, `email`, `subject`, `message`, `timestamp`, `createdAt`,
    `read`, `source`, `page`, `userAgent`
- Chatbot transcripts → Firestore collection **`chats`**
  - `text`, `sender`, `timestamp`, `createdAt`, `sessionId`, `pageUrl`

## 4. Test it

1. Open `index.html`.
2. Fill in the **Send a Message** form and submit.
3. You should see: *“Message sent successfully.”*
4. Open **Firestore Database → messages** in the console and check the new
   document.

If the write still fails, confirm that:

- The Firestore database is created in the same project as the config in
  `script.js` (`projectId: "portfolio-ca217"`).
- You published the rules (not just saved a draft).
- The API key in `script.js` belongs to the same project.

## 5. Email fallback

If Firestore is unavailable or the rules reject the write, the form shows a
**“Send this message by email instead”** link that opens the visitor’s mail app
with the message pre-filled. This keeps the contact form usable while the
Firebase rules are being configured.

## 7. Production Domain & Abuse Protection (Firebase Console)

1. After deploying the site to your HTTPS domain, open **Firebase Console → Project Settings** (or **Authentication → Settings → Authorized domains** if Authentication is enabled) and add your production domain.
2. Under **Build → App Check**, register the web app with **reCAPTCHA v3** (or Enterprise) and enforce App Check on **Cloud Firestore** for stronger server-side bot/spam protection beyond the client-side honeypot and cooldown.
3. In **Google Cloud Console → APIs & Services → Credentials**, restrict the Web API key by **HTTP referrers** to your production domain(s) and allow only the Firebase/Firestore APIs this app uses.
4. Open `index.html` from your deployed URL, submit a test message via **Send a Message**, and verify the new document under **Firestore Database → messages** in the Firebase Console.

> Live Firestore writes require [`firestore.rules`](./firestore.rules) to be published in the Firebase Console for project `portfolio-ca217`.
