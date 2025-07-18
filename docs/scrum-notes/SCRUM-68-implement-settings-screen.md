# Implement Settings Screen

## 🗓️ [2025-07-17] SCRUM-68

## 🎯 Objectives
Implement a basic settings screen for the appilication

## 🧠 Problem / Context
- The app currently lacks a centralized place for users to modify preferences such as theme, notifications, and transcription behavior.
- Users may expect a settings page to exist and feel disoriented when unable to locate one.
<!--INSERT IMAGE FOR INITAL WIREFRAME OF SETTINGS.TSX (MOBILE)-->
<!--inital Wireframe for settings on mobile-->
<!--INSERT IMAGE FOR INITAL WIREFRAME OF SETTINGS.TSX (WEB)-->
<!--inital Wireframe for settings on web-->

## 🛠️ Actions & Decisions
- Created a new `SettingsScreen` component under `app/screens/`.
- Chose to divide settings into “Basic” and “Advanced” sections for scalability.

<!--INSERT IMAGE IF FINAL WIREFRAME OF SETTINGS.TSX (MOBILE)-->
<!--Final Wireframe for settings on mobile-->
<!--INSERT IMAGE IF FINAL WIREFRAME OF SETTINGS.TSX (WEB)-->
<!--Final Wireframe for settings on web-->

- <span style="color: #37B5F2; font-weight: bold">Discuss with @nofreewillJackson, @YahfoufiJosef, and @A-J21 what kind of options should be provided to the user</span>
- <span style="color: #37B5F2; font-weight: bold">Talk with @EathenW and @JoshuaEgwa to see if there are any intersection with this any database code tasks</span>

## ✅ Learnings & Next Steps
### Learnings
- Separating settings into tabs (basic vs advanced) helps prevent overwhelming the user.


### Next Steps
- [ ] <span style="color: #f97316; font-weight: bold">Make detailed wireframe for settings on mobile</span>
- [ ] <span style="color: #f97316; font-weight: bold">Make detailed wireframe for settings on web</span>
- [ ] Wire up the toggle components to state management
- [ ] Persist user preferences using async storage or context provider
- [ ] Add user feedback (e.g. toast or banner) for save operations
- [ ] Write unit tests for toggle functionality and state changes
- [ ] Confirm expected behavior on both light and dark themes
- [ ] Submit PR for settings screen implementation
