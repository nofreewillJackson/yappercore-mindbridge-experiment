# Implement-Profile-Screen

## 🗓️ [2025-07-17] SCRUM-97

## 🎯 Objectives

- Implement a user profile screen that displays the current user's information
- Add the ability to edit name, email, and optionally upload a profile picture
- Route access from the bottom navigation bar

## 🧠 Problem / Context

- The app currently lacks a screen for users to view or manage their profile information
- Users expect to see and update their account details in a centralized location
- Navigation bar had a placeholder for profile tab that was unused

## 🛠️ Actions & Decisions

<!-- Created a `ProfileScreen.tsx` component under `app/screens`-->
<!-- Designed UI layout using `react-native-paper` components for uniform styling-->
<!-- Added placeholder values for profile information; actual user data hookup deferred to future task
<!-- Connected "Profile" tab to the new screen via `BottomNavigation`-->

## ✅ Learnings & Next Steps

### Learnings

- Theming with `react-native-paper` simplifies style consistency across screens
- Navigation between settings and profile tabs helped clarify shared UI components
- `react-native-paper-dropdown` uses non-standard props and styling that don't align well with native `react-native-paper` components; it wraps `TextInput` but passes styling through `inputProps`, which can introduce technical debt and inconsistent theming if not carefully managed

### Next Steps (pre PR)
- [x] Show the user's name on the profile screen
- [x] Display the user's email address
- [x] Add a placeholder profile picture/avatar
- [x] Create a "Profile Information" section with label formatting for user details
- [x] Add a "Preferences" section including language selection
- [x] Implement a dropdown button that displays and allows selection of the transcription language
- [x] Add a "Support" section with a placeholder for feedback option
- [x] Add a red log out button for user sign out
- [x] Connect the Profile screen to the bottom navigation bar for easy access
- [x] Dialogue box for feedback & corrosponding stub function

### Next Steps (post PR)

- [ ] <span style="color: #2563eb; font-weight: bold">Hook up profile screen to user context or Supabase session data (@EathenW)</span>
- [ ] Support profile picture upload using Expo ImagePicker, React-Native-Paper, or supabase
