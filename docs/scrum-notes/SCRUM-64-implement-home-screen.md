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
- Based on further research into UI design, the Home screen typically serves as the place to do the app's primary
function, e.g live-transcription.

- Home screen mockups are very heavily invovled, you cannot rush or quickly mockup a home screen without creating
yourself technical debt. The reason for this is due to the fact that there are many ways to organize a screen, and
many possibilities to add or remove features that can can increase the need to go back and completely revise how
the mockup is created.


## Add Bottom Navigation Bar

- Adding the navigation bar requires a sub-root `_layout.tsx`. The reason being is the fact that 

```zsh
frontend/
└── app/
    ├── _layout.tsx            # inital structure
    ├── index.tsx              # landing
    ├── welcome.tsx            # authentication
    ├── login.tsx              # authentication
    ├── register.tsx           # authentication
    ├── components/
    │   ├── Editor.tsx
    │   └── Navibar.tsx        
    └── screens/               # for main screens
        ├── _layout.tsx        # renders `<Navibar/> component`
        ├── home.tsx           # tab 1, primary function of the app - transcribing
        ├── documents.tsx      # tab 2, view transcriptions
        └── settings.tsx       # tab 3, options
```

### Next Steps

#### Implement basic Home screen
- [x] Get more ideas from low-fidelity wireframes
- [x] Implement bottom horizontal Navigation Bar for mobile
- [x] Add header for Mobile UIs, keep header hidden for web UI
- [x] Implement vertical Navigation Bar for web
- [x] Implement tentative live-transcribe menu on home screen
- [ ] Implement tentative upload-transcribe menu on home screen
- [ ] Install and use Pan.Gesture() so the user can use a swiping gesture
to navigation between these two menus (🚩 Need to decide if swiping should be allowed just between live transcribe and non-live transcribe for home, **or** should swiping be used to navigate between all screens)

----

### Changes to consider in the future

- Replace the current Editor UI component with a Editor component from an UI library (SCRUM-46) to support more tailwind css customization

- Modify horizontal taskbar to be visibility toggle on web (SCRUM-46,SCRUM-Implement-Settings)

- Replace `<touchableopacity>` buttons with `<button>` from @react-native-paper
