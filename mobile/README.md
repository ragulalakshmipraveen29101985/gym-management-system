# Gym Management Mobile App

React Native mobile application for gym management.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Android Studio (for Android) or Xcode (for iOS)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

## 📱 Features

### Authentication
- Login with username/password
- Force password change on first login
- JWT token-based authentication
- Secure token storage

### Role-Based Navigation
- **Owner**: Dashboard, Members, Trainers, Reports, Profile
- **Trainer**: Dashboard, My Members, Messages, Profile
- **Customer**: Dashboard, Subscription, Attendance, Messages, Profile

## ⚙️ Configuration

### API Configuration
Edit `src/constants/config.js`:

```javascript
export const API_BASE_URL = 'http://YOUR_IP:8080/api';

// For Android Emulator
export const API_BASE_URL = 'http://10.0.2.2:8080/api';

// For iOS Simulator
export const API_BASE_URL = 'http://localhost:8080/api';

// For Real Device
export const API_BASE_URL = 'http://192.168.1.100:8080/api';
```

### Finding Your IP Address

**Windows:**
```bash
ipconfig
```

**Mac/Linux:**
```bash
ifconfig
```

## 🎨 Customization

### Colors
Edit `src/constants/colors.js` to customize the color scheme.

### Navigation
Edit navigation files in `src/navigation/` to modify navigation structure.

## 📦 Building

### Android APK
```bash
expo build:android
```

### iOS IPA
```bash
expo build:ios
```

## 🐛 Debugging

### Clear Cache
```bash
expo start -c
```

### Reset Metro
```bash
watchman watch-del-all
rm -rf node_modules
npm install
npm start -- --reset-cache
```

## 📱 Testing on Device

1. Install Expo Go app on your device
2. Connect to same WiFi as development machine
3. Scan QR code from terminal

## 🔧 Common Issues

### Metro Bundler Issues
```bash
npm start -- --reset-cache
```

### Module Not Found
```bash
rm -rf node_modules
npm install
```

### Port Already in Use
```bash
npx kill-port 8081
```

## 📚 Project Structure

```
mobile/
├── src/
│   ├── screens/          # Screen components
│   ├── navigation/       # Navigation setup
│   ├── services/         # API services
│   ├── redux/           # State management
│   ├── constants/       # Configuration
│   ├── components/      # Reusable components
│   └── utils/          # Utility functions
├── App.js              # Root component
├── package.json        # Dependencies
└── app.json           # Expo configuration
```

## 🎯 Next Steps

1. Implement remaining screens
2. Add form validations
3. Implement file upload
4. Add push notifications
5. Implement offline support
6. Add unit tests

## 📞 Support

For issues, please check the main README.md in the root directory.
