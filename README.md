# CGPAFinderApp 🎓

A modern, aesthetic, and fully offline React Native application to calculate GPA and CGPA. Support both Auto Mode (PDF Data Extraction) and Manual Entry.

## ✨ Features

- **Modern UI/UX**: Premium design with glassmorphism touches and smooth transitions.
- **Auto Extraction**: Upload your result PDF and enter your Roll Number to automatically fetch all semesters and grades.
- **Manual Mode**: Full control to add, edit, and delete semesters and subjects.
- **Live Calculation**: GPA and CGPA are recalculated instantly as you add or edit data.
- **Dark Mode Support**: Seamlessly switches between light and dark themes.
- **Fully Offline**: No backend, no cloud, no data privacy concerns.

## 🛠 Tech Stack

- **React Native CLI**: For full control over native modules.
- **React Navigation**: Professional stack navigation flow.
- **Document Picker**: Access local PDF files.
- **PDF-to-Text**: Native extraction of text from documents.
- **Context API**: Global state management for theming.

## 📁 Project Structure

```text
/CGPAFinderApp
├── App.js                 # App root & Theme Provider
├── src/
│   ├── components/        # Reusable UI components
│   ├── screens/           # Main screen components
│   ├── utils/             # Calculation & Parsing logic
│   ├── navigation/        # App routing configuration
│   └── assets/            # Static images & icons
└── package.json           # Dependencies & Scripts
```

## 🚀 Installation & Setup

Since this is a React Native CLI project, you need to have the development environment set up for Android/iOS.

### 1. Prerequisites

- Node.js >= 18
- React Native Environment (JDK, Android SDK, CocoaPods for iOS)

### 2. Clone and Install

```bash
# Navigate to the project directory
cd CGPAFinderApp

# Install dependencies
npm install
```

### 3. Native Setup

#### Android (Icon Support)

Add the following to `android/app/build.gradle`:

```gradle
apply from: "../../node_modules/react-native-vector-icons/fonts.gradle"
```

#### Document Picker (Android)

Ensure your `AndroidManifest.xml` has permission to read storage (usually handled by the library).

### 4. Run the App

```bash
# Start Metro Bundler
npx react-native start

# Run on Android
npx react-native run-android

# Run on iOS
npx react-native run-ios
```

## 🧠 Logic Details

- **Text Extraction**: Uses a heuristic regex parser to identify Semester blocks and Subject-Mark-Credit patterns.
- **GPA Formula**: `GPA = Σ(Grade Points × Credit Hours) / Total Credit Hours`
- **CGPA Formula**: `CGPA = Σ(Semester GPA × Semester Credits) / Total Credits`
- **Grade Points**:
  - 85+ : 4.0
  - 80+ : 3.7
  - 75+ : 3.3
  - 70+ : 3.0
  - (Scales down accordingly)

## ⚠️ Notes

- Scanned PDF (images) are not supported for Auto Mode.
- Ensure the PDF contains selectable text for extraction.
"# CGPA" 
