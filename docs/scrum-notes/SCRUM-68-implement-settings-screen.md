# Implement Settings Screen

## 🗓️ [2025-07-17] SCRUM-68

## 🎯 Objectives
Implement a basic settings screen for the appilication

## 🧠 Problem / Context
- The app currently lacks a centralized place for users to modify preferences such as theme, notifications, and transcription behavior.
- Users may expect a settings page to exist and feel disoriented when unable to locate one.

## 🛠️ Actions & Decisions
- Created a new `SettingsScreen` component under `app/screens/`.
- Chose to divide settings into “Basic” and “Advanced” sections for scalability.

## ✅ Learnings & Next Steps
### Learnings
- Separating settings into tabs (basic vs advanced) helps prevent overwhelming the user.


### Next Steps
- [ ] Wire up the toggle components to state management
- [ ] Persist user preferences using async storage or context provider
- [ ] Add user feedback (e.g. toast or banner) for save operations
- [ ] Write unit tests for toggle functionality and state changes
- [ ] Confirm expected behavior on both light and dark themes
- [ ] Submit PR for settings screen implementation
