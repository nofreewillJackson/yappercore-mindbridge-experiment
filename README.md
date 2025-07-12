# NoteNino

## What is NoteNino

NoteNino is a cross-platform speech-to-text application that allows users to record, transcribe, and sync their conversations or meetings in real time across devices.

## Requirement

- [Expo CLI](https://expo.dev)
- [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started?queryGroups=platform&platform=macos&queryGroups=access-method&access-method=analytics)
- [Docker](https://www.docker.com)
- [Xcode](https://developer.apple.com/xcode/)
- [Android Studio](https://developer.android.com/studio)
- [Expo Go](https://expo.dev/go)
- [Yarn 1.22.22](https://yarnpkg.com)

## Setup

1. Download SDKs from Xcode and Android Studio
2. Download and set up respective emulator/simulator devices
3. While having the emulator/simulator devices running, run the commands below

## Environment Variables

Create a `.env` file in the root. Required keys:

```env
OPENAI_API_KEY=your_api_key_here

# OBTAIN THESE FROM https://supabase.com
SUPABASE_URL=your_url_here
SUPABASE_ANON_KEY=your_key_here
```

## Running the Application

```bash
# install dependencies
yarn install
yarn audit

cd frontend
# generate native (ios/android) code
npx expo prebuild

# start development server with cache cleared
npx expo start -c  # then press 's' to open in Expo Go
```


