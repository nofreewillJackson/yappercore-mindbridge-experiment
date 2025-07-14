# Implement Home Screen

## 🗓️ [2025-07-11] SCRUM-64

## 🎯 Objectives

Implement a basic verison of the home screen

## 🧠 Problem / Context

Implement a basic and tentative verison of the home screen based of a low fidelity wireframe so the people working on the backend can start implementing features

## 🛠️ Actions & Decisions
- Had a creative block on how to design a low-fidelity wireframe of the home screen, asked @A-J21, @JoshuaEgwa, and @EathenW to create more mockups so I can gleam more ideas

## ✅ Learnings & Next Steps

### Learnings
- Based on further research into UI design, the Home screen typically serves as
the place to do the app's primary function, e.g live-transcription.

- Designing home screen mockups is a complex process that shouldn’t be rushed.
Quickly assembling a mockup can lead to technical debt, as the home screen
often supports multiple layout strategies and potential features. These
variables can result in significant rework if not thoughtfully considered from
the beginning.

## Add Navigation Bar

- Adding the navigation bar requires a sub-root `_layout.tsx`. The reason being is the fact that 

```zsh
frontend/
└── app/
    ├── _layout.tsx            # inital structure
    ├── index.tsx              # landing
    ├── welcome.tsx            # authentication
    ├── login.tsx              # authentication
    ├── register.tsx           # authentication
    ├── notfound.tsx           # error 404 screen
    ├── components/
    │   ├── Editor.tsx
    │   └── Navibar.tsx        
    └── screens/               # for main screens
        ├── _layout.tsx        # renders `<Navibar/> component`
        ├── home.tsx           # tab 1, primary function of the app - transcribing
        ├── documents.tsx      # tab 2, view transcriptions
        └── settings.tsx       # tab 3, options
```

```zsh
# Navibar.tsx
Navibar
├── if (Platform.OS !== 'web') → Mobile Layout
│   └── <Tabs>
│       ├── Tabs.Screen name="home"         # Transcribe 
│       ├── Tabs.Screen name="documents"    # Transcripts (Documents)
│       └── Tabs.Screen name="settings"     # Settings
└── else → Web Layout
    └── <View flexDirection="row">
        ├── Sidebar (Vertical Navigation)
        │   ├── App Title: "NoteNino"
        │   ├── Link href="/screens/home"        # Transcribe 
        │   ├── Link href="/screens/documents"   # Transcripts (Documents)
        │   ├── Link href="/screens/settings"    # Settings
        │   └── Link href="../login"             # Log out
        └── Main Content Area
            └── <Tabs screenOptions tabBarStyle=hidden>
                ├── Tabs.Screen name="home"
                ├── Tabs.Screen name="documents"
                └── Tabs.Screen name="settings"
```

## Adding another state to the Home Screen

```zsh
home.tsx
├── TranscribeAudio                             # placeholder live transcription function
├── UploadAudio                                 # placeholder upload audio function
├── DefaultScreenView                           # default state, live transcription
├── UploadScreenView                            # rendering for upload-audio state
└── HomeScreen (default export)
    ├── useState (editorContent, screenState)   
    └── Conditional Render                      # conditional depending on current state of screen
        ├── DefaultScreenView                   # live-transcription
        └── UploadScreenView                    # upload audio feature parity with yapper-gorns
```
### Next Steps

#### Implement basic Home screen
- [x] Get more ideas from low-fidelity wireframes
- [x] Implement bottom horizontal Navigation Bar for mobile
- [x] Add header for Mobile UIs, keep header hidden for web UI
- [x] Implement vertical Navigation Bar for web
- [x] Implement tentative live-transcribe menu on home screen
- [x] Implement tentative upload-transcribe menu on home screen

#### Further on each state of the home screen in another task
- make a task for working on the live-transcription (default) state
- make a task for working on the upload audio for feature parity on the 'upload' state of the home screen

### Changes to consider in the future

- Replace the current Editor UI component with a Editor component from an UI library (SCRUM-46) to support more tailwind css customization

- Modify horizontal taskbar to be visibility toggle on web (SCRUM-46,SCRUM-Implement-Settings)

- Replace `<touchableopacity>` buttons with `<button>` from @react-native-paper

- **Favorites** tab on the navigation bar to quickly access starred or important transcription documents.

- **Profile** tab to manage user account settings, session, or logout actions.

