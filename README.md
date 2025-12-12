# Student App

A professional demo React Native app for School Management System built with Expo. Features a modern UI with dashboard, profile, grades, and attendance tracking.

## Features

- **Dashboard**: Interactive overview with stats cards, GPA visualization, and student info
- **Profile**: Organized personal and academic information display
- **Grades**: Subject-wise grade listing with visual indicators
- **Attendance**: Summary and detailed attendance records
- **Bottom Navigation**: Seamless tab-based navigation
- **Responsive Design**: Optimized for mobile devices

## Technologies Used

- **React Native**: Cross-platform mobile development
- **Expo**: Framework for building and deploying React Native apps
- **React Navigation**: Navigation library for tab and stack navigation
- **React Native Chart Kit**: Data visualization for grades
- **Expo Vector Icons**: Icon library for UI elements

## Prerequisites

Before running this app, ensure you have the following installed:

- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Expo CLI** (optional, can use npx)
- **Expo Go App** on your physical device (iOS/Android) or a simulator

## Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/your-username/student-app.git
   cd student-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```
   Or if using yarn:
   ```bash
   yarn install
   ```

## Running the App

1. **Start the Expo development server**:

   ```bash
   npx expo start
   ```

2. **Run on your device**:

   - **Physical Device**: Open the Expo Go app on your iOS/Android device and scan the QR code displayed in the terminal.
   - **Simulator**: Press `i` for iOS simulator or `a` for Android emulator (requires Xcode/Android Studio).
   - **Web**: Press `w` to run in browser (limited functionality).

3. **Alternative commands**:
   - `npm run ios` - Run on iOS simulator
   - `npm run android` - Run on Android emulator
   - `npm run web` - Run in web browser

## Project Structure

```
student-app/
├── App.tsx                 # Main app component with navigation
├── screens/                # Screen components
│   ├── HomeScreen.tsx      # Dashboard screen
│   ├── ProfileScreen.tsx   # Student profile
│   ├── GradesScreen.tsx    # Grades listing
│   └── AttendanceScreen.tsx # Attendance tracking
├── assets/                 # Static assets
├── app.json                # Expo configuration
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

## Troubleshooting

- **Metro bundler issues**: Clear cache with `npx expo start --clear`
- **Network issues**: Ensure your device and computer are on the same Wi-Fi network
- **Expo Go version**: Update to the latest version for best compatibility
- **Dependencies**: If you encounter module errors, try `npm install` again

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ using React Native and Expo
