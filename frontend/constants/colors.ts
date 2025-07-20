// app/theme/colors.ts
export const light = {
  primary: 'rgb(24, 24, 27)', // Darkest for high contrast elements
  secondary: 'rgb(63, 63, 70)', // Used for subtitles or mid-emphasis text
  tertiary: 'rgb(63, 63, 70)', // Same as secondary — e.g. card labels
  accent: 'rgb(82, 82, 91)', // Mid-dark neutral for accent touches
  text: 'rgb(55, 55, 55)', // Main text color (slightly softer than primary)
  icon: 'rgb(113, 113, 122)', // Softer than text — used for icons
  background: 'rgb(161, 161, 170)', // Light neutral background
  error: 'rgb(127, 29, 29)', // Error color (soft red)
  //! THIS PALLETTE WILL CHANGE AS THE UI BECOMES MORE MATURE
  // Figma-Inspired Vibrant Palette
  vibrantAccent: 'rgb(237, 252, 48)', // #EDFC30 — highlight, call-to-action
  midnightText: 'rgb(38, 32, 116)', // #262074 — strong titles or brand color
  electricBlue: 'rgb(4, 0, 225)', // #0400E1 — deep blue for CTA
  skyBlue: 'rgb(55, 181, 242)', // #37B5F2 — button or interactive element
  lightSurface: 'rgb(200, 232, 231)', // #C8E8E7 — use for cards or surfaces
};

export const dark = {
  // Neutral/Dark Theme Base
  primary: 'rgb(161, 161, 170)',
  secondary: 'rgb(113, 113, 122)',
  tertiary: 'rgb(55, 55, 55)',
  accent: 'rgb(82, 82, 91)',
  text: 'rgb(63, 63, 70)',
  icon: 'rgb(63, 63, 70)',
  background: 'rgb(24, 24, 27)',
  error: 'rgb(127, 29, 29)', // Error color (soft red)
  //! THIS PALLETTE WILL CHANGE AS THE UI BECOMES MORE MATURE
  // Figma-Inspired Vibrant Palette
  vibrantAccent: 'rgb(237, 252, 48)', // #EDFC30 — High-contrast highlight
  midnightText: 'rgb(38, 32, 116)', // #262074 — Deep blue/purple for dramatic headers
  electricBlue: 'rgb(4, 0, 225)', // #0400E1 — Strong call-to-action blue
  skyBlue: 'rgb(55, 181, 242)', // #37B5F2 — Soft modern blue, ideal for buttons
  lightSurface: 'rgb(200, 232, 231)', // #C8E8E7 — Calm background or light theme surface
};

export const colors = { light, dark }; //? include for single entry point

// Default export to satisfy Expo Router's routing rules
export default function ColorsModule() {
  return null;
}
