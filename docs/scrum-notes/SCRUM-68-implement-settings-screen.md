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

- <span style="color: #37B5F2; font-weight: bold">Discuss with @nofreewillJackson, @YahfoufiJosef, and @A-J21 what kind of options should be provided to the user</span>
- <span style="color: #37B5F2; font-weight: bold">Talk with @EathenW and @JoshuaEgwa to see if there are any intersection with this any database code tasks</span>

## ✅ Learnings & Next Steps

### Learnings

- Separating settings into tabs (basic vs advanced) helps prevent overwhelming the user.

### Next Steps

- [x] implement a section for regular settings
- [x] theme toggle
- [x] toggle for loading the app on live-transcription screen
- [x] toggle for syncing documents automatically
- [x] slider for confidence score highlight threshold
- [x] implement a dropdown menu for selecting default primary transcription langauge
- [x] implement a dropdown menu for selecting default secondary transcription langauge
- [x] implement a section for advanced settings
- [x] implement toggle for pause auto-pause during transcribing
- [x] implement a dialog/modal for confirm account deletion
