## **Project Name:** NoteNino

### What is NoteNino

A speech-text transcrption appilication

### Requirements

<ul>
    <li><input type="checkbox"> <a href="https://expo.dev">Expo CLI</a></li>
    <li><input type="checkbox"> <a href="https://supabase.com/docs/guides/local-development/cli/getting-started?queryGroups=platform&platform=macos&queryGroups=access-method&access-method=analytics">Supabase CLI</a></li>
    <li><input type="checkbox"> <a href="https://www.docker.com">Docker</a></li>
    <li><input type="checkbox"> <a href="https://developer.apple.com/xcode/">Xcode</a></li>
    <li><input type="checkbox"> <a href="https://developer.android.com/studio">Android Studio</a></li>
    <li><input type="checkbox"> <a href="https://expo.dev/go">Expo Go</a></li>
</ul>

### Setup

<ol>
<li>set download SDKs from Xcode and Android Studio</li>
<li>download and set up respective emulator/simulator devices</li>
<li>while having the emulator/simulator devices running, run the commands below</li>
</ol>

### Environment Variables
Create a `.env` file in the root. Required keys:
```env
OPENAI_API_KEY=your_api_key_here
SUPABASE_URL=your_url_here
SUPABASE_ANON_KEY=your_key_here
```

### Running the Application
```bash
# install dependencies
yarn install

# make sure the dependencies play well with each other
yarn audit

# generate native (ios/android) code
npx expo prebuild

# start the project
npx expo start -c   # press s for Expo Go
```
