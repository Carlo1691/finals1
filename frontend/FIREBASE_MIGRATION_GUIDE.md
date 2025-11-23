# How to Change Firebase Database to a New Project

## Step 1: Get Your New Firebase Project Credentials

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing project
3. Click on the **⚙️ Settings (gear icon)** → **Project settings**
4. Scroll down to **Your apps** section
5. If you don't have a web app yet, click **Add app** → Select **Web (</>)** icon
6. Register your app (give it a nickname)
7. Copy the Firebase configuration values:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `messagingSenderId`
   - `appId`

## Step 2: Update Environment Variables

1. Navigate to the `frontend/` folder
2. Create or update the `.env` file (or `.env.local` file)
3. Replace the old values with your new Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your-new-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-new-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-new-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-new-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-new-sender-id
VITE_FIREBASE_APP_ID=your-new-app-id
```

**Important:** 
- Do NOT add quotes around the values
- Make sure there are no spaces before or after the `=` sign
- The `.env` file should be in the `frontend/` directory

## Step 3: Update Firebase Project Configuration (Optional)

If you want to deploy to the new Firebase project:

1. Update `.firebaserc` file in `frontend/` folder:
```json
{
  "projects": {
    "default": "your-new-project-id"
  }
}
```

2. Update `firebase.json` if needed (usually no changes needed)

## Step 4: Set Up Firebase Services

### Enable Authentication:
1. Go to Firebase Console → **Authentication**
2. Click **Get started**
3. Enable **Email/Password** provider
4. (Optional) Add other sign-in methods if needed

### Enable Firestore Database:
1. Go to Firebase Console → **Firestore Database**
2. Click **Create database**
3. Choose **Start in production mode** or **Start in test mode**
4. Select a location for your database
5. Click **Enable**

### Enable Storage:
1. Go to Firebase Console → **Storage**
2. Click **Get started**
3. Accept the default security rules (or customize)
4. Select a location
5. Click **Done**

## Step 5: Set Up Firestore Security Rules

Go to **Firestore Database** → **Rules** tab and add:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Assets collection
    match /assets/{assetId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // Account requests
    match /accountRequests/{requestId} {
      allow read: if request.auth != null;
      allow create: if request.auth == null || request.auth != null;
      allow update, delete: if request.auth != null;
    }
    
    // Logs collection
    match /logs/{logId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // Audits collection
    match /audits/{auditId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

## Step 6: Set Up Storage Security Rules

Go to **Storage** → **Rules** tab and add:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /assets/{assetId}/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

## Step 7: Restart Your Development Server

1. Stop your current `npm run dev` server (Ctrl+C)
2. Start it again:
```bash
cd frontend
npm run dev
```

## Step 8: Create Initial Admin User (If Needed)

If you're starting fresh, you'll need to create an admin user:

1. Go to **Authentication** → **Users** tab
2. Click **Add user**
3. Enter email and password
4. After creating, go to **Firestore Database**
5. Create a document in `users` collection with:
   - Document ID: the user's UID (from Authentication)
   - Fields:
     - `email`: user's email
     - `displayName`: user's name
     - `role`: "superAdmin" (or "admin")
     - `department`: your department
     - `customClaims`: { role: "superAdmin" }

## Step 9: Migrate Data (If Needed)

If you want to migrate data from your old Firebase project:

1. Export data from old project (Firestore → Data → Export)
2. Import to new project (Firestore → Data → Import)
3. Or manually copy important documents

## Troubleshooting

### Error: "Firebase: Error (auth/invalid-api-key)"
- Check that your `.env` file is in the `frontend/` directory
- Verify all environment variables are correct
- Restart the dev server after changing `.env`

### Error: "Permission denied"
- Check Firestore Security Rules
- Check Storage Security Rules
- Verify user authentication is working

### Data not showing
- Check that Firestore is enabled
- Verify security rules allow read access
- Check browser console for errors

## Notes

- The `.env` file is gitignored, so your credentials won't be committed
- Always restart the dev server after changing environment variables
- Test authentication, Firestore, and Storage after switching projects

