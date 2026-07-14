// @react-native-firebase auto-initialises from android/app/google-services.json.
// No initializeApp() call needed — just re-export the modules for convenience.
export { default as firebaseAuth } from '@react-native-firebase/auth';
export { default as firebaseFirestore } from '@react-native-firebase/firestore';

import appCheck from '@react-native-firebase/app-check';

// Initialize Firebase App Check.
// On Android, Play Integrity is used for release builds.
// Debug provider is used for development (sideloaded APKs).
// USER ACTION REQUIRED for debug builds:
//   1. Run the APK and check logcat for "AppCheck debug token" line
//   2. Go to Firebase Console > App Check > Apps > HelpBridge Android > Manage debug tokens
//   3. Add that token — phone auth will work immediately
export async function initAppCheck(): Promise<void> {
  try {
    const rnfbProvider = appCheck().newReactNativeFirebaseAppCheckProvider();
    await rnfbProvider.configure({
      android: {
        provider: __DEV__ ? 'debug' : 'playIntegrity',
      },
    });
    await appCheck().initializeAppCheck({
      provider: rnfbProvider,
      isTokenAutoRefreshEnabled: true,
    });
  } catch {
    // Non-fatal: phone auth may still work via Play Integrity without App Check
  }
}
