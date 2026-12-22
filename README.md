# Telegram-inspired course project — 20 screens
An educational, distinct React Native interface prototype using a consistent modern iOS-inspired layout. It runs on Android or iOS through Expo. It uses fictional local data only; no Telegram services, actual accounts, SMS, calls or remote message delivery.

## Run on Android
Install Node.js, Android Studio/SDK and Java suitable for the installed Expo SDK. Extract the project, open its root folder (containing package.json) in VS Code, then run in PowerShell:
```powershell
npm.cmd ci
npx.cmd expo run:android --device
```
Enable USB debugging and authorize the computer on the phone. For subsequent JavaScript-only edits when the debug app is already installed:
```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" reverse tcp:8081 tcp:8081
npx.cmd expo start --localhost --clear
```
Open the installed demo app on the device. If port 8081 is already used, stop the previous Metro session first. Keep the project's existing android directory and Gradle/CMake settings if it was already built successfully.

For the final recorded demonstration, stop Metro and build a local release variant:
```powershell
npx.cmd expo run:android --variant release --device
```
This bundles the JavaScript/assets into the APK instead of downloading the development bundle at launch. Android's brief native startup splash can still appear. Local release builds are for testing, not Play Store submission. The release build was not compiled on a physical Android device in the editing environment.

## Simulated login
- Use a fictional phone number, such as +970 591234567 (select Palestine and enter 591234567).
- Fixed verification code: **12345**.
- Login opens Chats immediately. Settings shows the fictional demo profile and the entered number.
- Log Out returns to Welcome. No SMS is sent. Messages, groups, channels and appearance settings are stored locally.
- This edition uses new local storage keys to leave previous prototype data untouched.

## Required 20 screens
| # | Screen | Source file |
|---|---|---|
| 1 | Welcome | auth/WelcomeScreen.js |
| 2 | Phone Number | auth/PhoneNumberScreen.js |
| 3 | Verification Code | auth/VerificationCodeScreen.js |
| 4 | Chat List | chats/ChatListScreen.js |
| 5 | Global Search | chats/GlobalSearchScreen.js |
| 6 | Contacts | contacts/ContactsScreen.js |
| 7 | New Message | chats/NewMessageScreen.js |
| 8 | Private Chat | chats/PrivateChatScreen.js |
| 9 | Contact Profile | contacts/ContactProfileScreen.js |
| 10 | Shared Media | media/SharedMediaScreen.js |
| 11 | Media Viewer | media/MediaViewerScreen.js |
| 12 | Group Chat | groups/GroupChatScreen.js |
| 13 | Group Information | groups/GroupInfoScreen.js |
| 14 | New Group — Select Members | groups/NewGroupSelectMembersScreen.js |
| 15 | New Group — Group Details | groups/NewGroupDetailsScreen.js |
| 16 | Channel Feed | channels/ChannelFeedScreen.js |
| 17 | Channel Information | channels/ChannelInfoScreen.js |
| 18 | New Channel | channels/NewChannelScreen.js |
| 19 | Settings | settings/SettingsScreen.js |
| 20 | Chat Appearance | settings/ChatAppearanceScreen.js |

All files above are in `src/screens`. MainTabs is a navigation container, not an additional screen. Fictional AI-generated portraits, group/channel images and shared-media images are bundled locally. New groups and channels automatically use an illustrative default photo. Colored initials remain only as a fallback for an unknown contact. File and link tabs are sample lists/previews, not separate file browsers. New groups include seed greetings; newly created channels include sample text/image posts and local reactions.

## Code and AI
`src/components/MessageBubble.js` is reused by private/group chats and the appearance preview. It receives a message object and adapts layout, sender, color, text size, image, time and read indicators. `src/context/ChatsContext.js` is the local data source. `src/context/ThemeContext.js` drives the live appearance preview. See [AI development record](docs/ai-demo/Course20.md) and [walkthrough](docs/Walkthrough.md).

## Submission
Upload this source folder including README, assets and docs to GitHub (not node_modules, build output or personal data). Record a narrated walkthrough on your own phone or emulator and upload it to YouTube, optionally Unlisted. Check access to both links before submitting.
