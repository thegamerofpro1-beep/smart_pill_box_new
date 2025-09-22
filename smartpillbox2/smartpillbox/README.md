# Smart Pill Box – Mobile App (v3)

This bundle merges all features from your previous apps:
- Onboarding (Patient/Caregiver)
- Dashboard: 4 compartment counts, temperature, humidity, snapshot image, online indicator
- Schedules: **one schedule per compartment** (1–4), editable med names + 24h time; pushes to the Type‑C ESP (`/api/set_schedule`) and registers **local notifications**
- Settings: show/reset role
- No fragile native deps.

## 0) Configure device IPs
Edit `src/api.ts`:
```ts
export const TYPEC_IP = '192.168.0.123'; // your Type‑C ESP IP
export const CAM_IP   = '192.168.0.35';  // your ESP32‑CAM IP
```

## 1) Install & run (dev)
```powershell
cd pillbox-mobile-full-v3
npm.cmd install
npx.cmd expo start
```
Scan the QR with Expo Go (or run `npm run android` if you have Android Studio).

## 2) Build a **release APK** (no Metro needed on phone)
```powershell
npm.cmd run prebuild-android

cd android
# Make sure JDK 17 is active
$env:JAVA_HOME="C:\Program Files\Eclipse Adoptium\jdk-17.0.11"
$env:Path="$env:JAVA_HOME\bin;$env:Path"
.\gradlew.bat clean assembleRelease --no-daemon

# Install to device
$env:Path="$env:LOCALAPPDATA\Android\Sdk\platform-tools;$env:Path"
adb install -r .\app\build\outputs\apk\release\app-release.apk
```

## 3) Replit
- Yes, you can **edit** this app on Replit. Upload the folder or connect a GitHub repo.
- Replit will run the dev server via `.replit` → `npm install && npm start`.
- You **cannot** build a native APK on Replit. For APK, build locally (Android Studio/Gradle) or use **EAS Build** (Expo cloud).

## Required endpoints on your Type‑C ESP
- `GET /api/status` → `{ ok:true, temperature, humidity }`
- `GET /api/counts` → `{ c1,c2,c3,c4 }`
- `GET /api/schedules` → `{ schedules: [{id,name,hour,minute}, ...] }` (optional)
- `GET /api/set_schedule?id=1&name=Med&hour=8&minute=0` → saves schedule

ESP32‑CAM must serve `GET /cam-lo.jpg`.

## Notes
- If you previously installed an older app with the same package name, uninstall it first:
  `adb uninstall com.smartpillbox.app`
