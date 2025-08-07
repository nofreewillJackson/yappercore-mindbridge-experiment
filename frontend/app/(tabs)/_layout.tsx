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
