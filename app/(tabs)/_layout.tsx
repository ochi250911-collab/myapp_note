import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#6200ee' }}>
      <Tabs.Screen name="index" options={{ title: 'หน้าแรก', tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} /> }} />
      <Tabs.Screen name="add" options={{ title: 'เพิ่ม', tabBarIcon: ({ color }) => <Ionicons name="add-circle" size={24} color={color} /> }} />
      <Tabs.Screen name="delete" options={{ title: 'จัดการ', tabBarIcon: ({ color }) => <Ionicons name="list" size={24} color={color} /> }} />
    </Tabs>
  );
}