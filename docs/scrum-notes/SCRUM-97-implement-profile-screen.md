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

### Next Steps

- [ ] <span style="color: #2563eb; font-weight: bold">Hook up profile screen to user context or Supabase session data (@EathenW)</span>
- [ ] Add edit capability and form validation for user info
- [ ] Support profile picture upload using Expo ImagePicker
