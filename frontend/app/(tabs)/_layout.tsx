/**
 * Summary — Declares bottom-tab navigation for in-app (authenticated) screens.
 *
 * Layer: app
 * Responsibilities:
 * - Define tab structure and labels/icons.
 * - Host screens under the (tabs)/ directory.
 *
 * Inputs:
 * - Child route files: (tabs)/*.
 * Outputs:
 * - A navigator that expo-router can mount inside the app shell.
 * Throws:
 * - None.
 * Notes:
 * - Do not fetch data or read auth here; navigation only.
 */


import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Transcribe',
          // You can add an icon here later
        }}
      />
      {/* You can add more tab screens here, like "Documents" or "Settings" */}
    </Tabs>
  );
}
