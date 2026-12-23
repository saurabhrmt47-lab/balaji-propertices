# Firebase Setup Guide — Shree Balaji Properties

The website is built with React, TypeScript, Tailwind CSS, and Firebase (Authentication, Cloud Firestore, and Storage). Until Firebase credentials are added to `.env`, the website honestly displays empty states for property listings (zero fabricated inventory) and routes validated enquiries directly to WhatsApp/phone so no lead is lost.

## 1. Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Create a **Cloud Firestore** database (Production mode recommended).
4. Enable **Firebase Storage** for uploading property and blog images.
5. Add a **Web App** in Project Settings and copy its configuration keys.

## 2. Configure Environment Variables
1. Copy `.env.example` to `.env`:
   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   VITE_SITE_URL=https://shreebalajiproperties.in
   ```
2. Restart `npm run dev` or rebuild with `npm run build`.

## 3. Deploy Security Rules
Deploy the included rules files to protect private enquiries and admin writes:
- `firestore.rules`
- `storage.rules`

Or paste their contents directly into the **Rules** tabs in Firebase Console.

## 4. Create the First Admin User
1. In **Authentication → Users**, add the admin email and strong password.
2. Copy the generated **User UID**.
3. In **Cloud Firestore**, create collection `adminUsers` and add a document with:
   - Document ID: `<User UID>`
   - Fields:
     - `email`: string (admin email)
     - `active`: boolean (`true`)
     - `role`: string (`"admin"`)
4. Visit `/admin` and sign in.

## 5. Firestore Collections Used
- `properties` — published listings (public read when `published == true`, admin write)
- `enquiries` — customer lead submissions (public create with validation, admin read/update)
- `blogPosts` — buyer guides and local updates (public read when `published == true`, admin write)
- `locations` — service location toggles and metadata (public read, admin write)
- `propertyCategories` — category toggles and metadata (public read, admin write)
- `adminUsers` — authorized administrator profiles

## 6. Recommended Firestore Composite Index
When querying `properties` with `published == true` ordered by `createdAt desc`, Firestore will log a one-click index creation link the first time you run the query (or create it in **Firestore → Indexes**: Collection `properties`, `published` ASC, `createdAt` DESC). Do the same for `blogPosts` (`published` ASC, `publishedAt` DESC).
