# Firebase Setup Guide for LegacyLoop

## Step 1: Get Your Firebase Credentials

You need to get your **API Key** and **App ID** from Firebase Console. Follow these steps:

### 1. Go to Firebase Console
Open: https://console.firebase.google.com/

### 2. Select Your Project
- Click on **legacy-loop-c74f0** (or project-444977284608)

### 3. Get Web App Credentials
- Click the **gear icon** (⚙️) in the left sidebar
- Select **Project Settings**
- Scroll down to **Your apps** section
- If you don't see a web app:
  - Click **Add app** button
  - Select **Web** (the `</>` icon)
  - Give it a name like "LegacyLoop Web"
  - Click **Register app**

### 4. Copy Your Config
You'll see a config object that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",  // ← Copy this
  authDomain: "legacy-loop-c74f0.firebaseapp.com",
  projectId: "legacy-loop-c74f0",
  storageBucket: "legacy-loop-c74f0.appspot.com",
  messagingSenderId: "444977284608",
  appId: "1:444977284608:web:XXXXXXXXXXXXX"  // ← Copy this
};
```

**Copy the `apiKey` and `appId` values!**

---

## Step 2: Enable Authentication

### 1. In Firebase Console, click **Authentication** in the left sidebar
### 2. Click **Get started** (if first time)
### 3. Click the **Sign-in method** tab
### 4. Click **Email/Password**
### 5. Toggle **Enable** to ON
### 6. Click **Save**

---

## Step 3: Create Firestore Database

### 1. Click **Firestore Database** in the left sidebar
### 2. Click **Create database**
### 3. Select **Start in test mode** (for development)
### 4. Choose your location (closest to you)
### 5. Click **Enable**

---

## Step 4: Enable Storage

### 1. Click **Storage** in the left sidebar
### 2. Click **Get started**
### 3. Click **Next** (use default rules for now)
### 4. Choose your location
### 5. Click **Done**

---

## Step 5: Update Your Code

Once you have your **apiKey** and **appId**, tell me and I'll update the config file for you!

Or you can manually edit: `src/firebase/config.js`

Replace:
- `YOUR_API_KEY_HERE` with your actual API key
- `YOUR_APP_ID_HERE` with your actual App ID

---

## Need Help?

If you're having trouble finding these values, you can:
1. Share a screenshot of your Firebase Console
2. Or just copy-paste the entire firebaseConfig object from Firebase Console

**Note**: `project-444977284608` is your project number (messagingSenderId), which is already in the config. You still need the API key and App ID.
