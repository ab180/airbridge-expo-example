# Airbridge Expo v2 MMP plan Example

## Getting Started

### Prerequisites

#### Android

- Install Android Studio
- Install Android SDK and set up environment variables
- Android emulator or physical Android device

#### iOS (macOS only)

- Install Xcode
- iOS simulator or physical iOS device

### How to run
1. Install dependencies
    ```bash
    npm install
    ```
2. Prebuild for native platforms 
    ```bash
    npx expo prebuild --platform android
    npx expo prebuild --platform ios
    ```
    ### <!-- Notice -->
    <details>
    <summary><b>Notice</b></summary>

    #### ⚠️ rootProject.allprojects.repositories Setting Ignored in Expo SDK 49 and Above
    In projects using Expo SDK 49 or later, the setting:
    ```
    rootProject.allprojects {
        repositories {
        ...
        }
    }
    ```
    is no longer properly applied to native submodules.

    #### 📌 Issue
    Even if you add a custom Maven repository in the allprojects.repositories block of android/build.gradle,
    some native modules (e.g., airbridge-expo-sdk, react-native-*) may fail to resolve dependencies, resulting in build errors.

    #### 🔍 Root Cause
    Starting from Expo SDK 49, the underlying Gradle structure changed.
    As a result, allprojects.repositories is no longer respected in submodules’ build.gradle files.
    This means custom Maven repositories must now be added in a different way to take effect.


    Related issues:
    - https://github.com/expo/expo/issues/22984
    - https://github.com/expo/expo/issues/25406

    #### ✅ Solution
    To resolve this issue in Expo, you need to add the following Maven repository:
    "https://sdk-download.airbridge.io/maven"

    You can do this in one of two ways:
    - plugin/for_custom_maven.js is used to add a custom Maven repository URL to build.gradle.
    - Use the expo-build-properties plugin to add it automatically

    </details>
    <br/>

3. Run the application
   
   Run on Android:
    ```bash
    npx expo run:android
    ```
   Run on iOS:
    ```bash
    npx expo run:ios
    ```

## Test guide

### Sending Events
How to send events**
Click `Send Event` button to send event

**Check on Real-time Logs**
<img src="./screenshot/Screenshot_track_event_log.png"  width="1000">

Event information sent from the Airbridge SDK should be seen in the "Airbridge dashboard → `Raw Data` → `App Real-time Log`" tab.

### Deeplink settings
To set up a deep link, refer to the [Deep Link Setup](https://help.airbridge.io/en/developers/expo-sdk#deep-link-setup) link

### Deeplink test
You can test deep links using the following two methods:
1. Click on a custom scheme deep link starting with exabr:// with airbridge_referrer query parameter (e.g., exabr://example?airbridge_referrer=value)
2. Click on the Airbridge tracking link: https://abr.ge/4mw2j8

Confirm that the app launches and displays the deep link information.