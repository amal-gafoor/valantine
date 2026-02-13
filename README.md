# Valentine's Day Website - Setup Guide 💕

## Quick Start (Without Firebase)

The website works immediately with a localStorage fallback! Just open `index.html` in your browser.

1. **Open the website:**
   - Double-click `index.html` OR
   - Right-click → Open with → Your browser

2. **Test it out:**
   - Try hovering over the "No" button (it runs away! 😄)
   - Click "Yes" to go to the celebration page
   - Upload a photo (it saves to your browser's localStorage)

## Setting Up Firebase (For Permanent Cloud Storage)

To save photos permanently to the cloud, follow these steps:

### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add project"
3. Enter a project name (e.g., "valentine-website")
4. Disable Google Analytics (optional)
5. Click "Create project"

### Step 2: Enable Firebase Storage

1. In your Firebase project, click "Storage" in the left sidebar
2. Click "Get started"
3. Keep the default security rules for now
4. Choose a Cloud Storage location (select closest to you)
5. Click "Done"

### Step 3: Get Your Firebase Configuration

1. Click the gear icon ⚙️ next to "Project Overview"
2. Select "Project settings"
3. Scroll down to "Your apps"
4. Click the web icon `</>`
5. Register your app with a nickname (e.g., "valentine-web")
6. Copy the `firebaseConfig` object

### Step 4: Update `firebase-config.js`

Open `firebase-config.js` and replace the placeholder values:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_ACTUAL_API_KEY",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};
```

### Step 5: Test Upload

1. Refresh your website
2. Go to the celebration page
3. Upload a photo
4. Check Firebase Console → Storage to see your uploaded photo!

## File Structure

```
valantine/
├── index.html              # Page 1: Valentine question
├── celebration.html        # Page 2: Photo upload & confetti
├── styles.css             # All styling and animations
├── script.js              # Page 1 interactions
├── celebration.js         # Page 2 confetti & upload
├── firebase-config.js     # Firebase configuration
└── README.md             # This file
```

## Features

### Page 1: "Will You Be My Valentine?"
- 💕 Bouncing heart animation
- ✅ "Yes" button (goes to celebration page)
- 🏃 "No" button that escapes when you hover/touch it
- 😭 Increasingly desperate messages
- 🎨 Pink/red Valentine theme
- ✨ Floating hearts background

### Page 2: Celebration
- 🎉 Confetti animation
- 📸 Photo upload (click or drag & drop)
- ❤️ Heart-shaped photo frame
- ☁️ Cloud storage (Firebase) or localStorage fallback
- 💖 Celebratory styling

## Customization Ideas

- **Change colors:** Edit the gradient values in `styles.css`
- **Add more messages:** Update the `desperateMessages` array in `script.js`
- **Change fonts:** Replace Google Fonts link in HTML files
- **Adjust animations:** Modify keyframes in `styles.css`

## Troubleshooting

**"No" button not moving:**
- Make sure JavaScript is enabled in your browser
- Try a different browser (Chrome, Firefox, Edge)

**Photo upload not working:**
- Check if Firebase is configured correctly
- Look at browser console (F12) for errors
- Photos will save to localStorage if Firebase isn't set up

**Page looks broken:**
- Make sure all files are in the same folder
- Check that `styles.css` is loading (F12 → Network tab)

## Browser Compatibility

Works on:
- ✅ Chrome/Edge (desktop & mobile)
- ✅ Firefox (desktop & mobile)
- ✅ Safari (desktop & mobile)

## Privacy Note

- Photos uploaded to Firebase Storage are publicly accessible via their URLs
- For private storage, you'll need to configure Firebase Authentication and Security Rules
- localStorage photos stay on your device only

---

Made with 💕 for Valentine's Day 2026
