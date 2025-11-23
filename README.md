# Property Inventory Management System
## Colegio de Montalban

A modern, web-based property inventory management system built with React, Firebase, and TailwindCSS. Features real-time asset tracking, QR code scanning, audit capabilities, and comprehensive reporting.

## 🚀 Features

- ✅ **Real-Time Asset Tracking**: Firestore real-time listeners for instant updates
- ✅ **QR Code Scanning**: Browser-based QR scanner for mobile devices
- ✅ **Role-Based Access Control**: Admin, Staff, and Super Admin roles
- ✅ **Asset Management**: Complete CRUD operations with photo uploads
- ✅ **Inventory Audit**: Room-based asset auditing with missing/wrong location detection
- ✅ **Reports & Analytics**: Real-time reports with PDF export
- ✅ **System Logs**: Comprehensive activity logging
- ✅ **User Management**: Admin panel for user creation and role management
- ✅ **Mobile-First Design**: Fully responsive, works on all devices

## 🛠️ Technology Stack

- **React 19** with Vite
- **TailwindCSS** for styling
- **Firebase**:
  - Authentication (Email/Password)
  - Firestore (Real-time database)
  - Storage (Image uploads)
- **React Router** for navigation
- **html5-qrcode** for QR scanning
- **jsPDF** for report generation

## 📋 Prerequisites

- Node.js 18+ and npm
- Firebase account and project
- Modern web browser with camera access (for QR scanning)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Firebase

1. Create a `.env` file in the `frontend/` directory:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

2. Get your Firebase config from [Firebase Console](https://console.firebase.google.com) → Project Settings → Your apps

### 3. Enable Firebase Services

In Firebase Console:
- **Authentication**: Enable Email/Password provider
- **Firestore**: Create database (start in production mode)
- **Storage**: Enable Firebase Storage

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

### 6. Deploy to Firebase Hosting

```bash
firebase deploy --only hosting
```

## 👥 User Roles

- **Super Admin (IT)**: Full access including user management
- **Admin (Registrar/Custodian)**: Can create assets, view logs, manage inventory
- **Staff (Department Head)**: Can view assets, scan QR codes, run audits

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/      # Reusable React components
│   ├── pages/          # Page components
│   ├── layouts/        # Layout components
│   ├── hooks/          # Custom React hooks
│   ├── context/        # React context providers
│   ├── firebase/       # Firebase configuration and services
│   ├── utils/          # Utility functions
│   └── styles/         # Global styles
├── public/             # Static assets
└── dist/               # Production build output
```

## 🔐 Security Rules

Configure Firestore and Storage security rules in Firebase Console:

**Firestore Rules** (example):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /assets/{assetId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'superAdmin'];
    }
  }
}
```

## 📱 Mobile Support

The app is fully responsive and works on mobile browsers. QR scanning uses the device camera directly through the browser.

## 🐛 Troubleshooting

### Firebase Connection Issues
- Verify `.env` file exists and has correct values
- Restart dev server after changing `.env`
- Check Firebase Console for service enablement

### QR Scanner Not Working
- Ensure camera permissions are granted
- Use HTTPS in production (required for camera access)
- Test on mobile device or Chrome with camera access

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version` (should be 18+)

## 📄 License

This project is created for Colegio de Montalban.

## 📞 Support

For issues or questions, please contact the system administrator.

---

**Built with ❤️ for Colegio de Montalban**

