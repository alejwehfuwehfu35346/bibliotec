import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';

export default function LibraryLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#3b82f6',
        headerStyle: {
          backgroundColor: '#3b82f6',
        },
        headerTintColor: '#fff',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Todos los Libros',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="book" size={size} color={color} />
          ),
          headerTitle: 'Todos los Libros',
        }}
      />
      <Tabs.Screen
        name="genres"
        options={{
          title: 'Por Géneros',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="tags" size={size} color={color} />
          ),
          headerTitle: 'Libros por Géneros',
        }}
      />
    </Tabs>
  );
}