import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: '#3b82f6',
        },
        headerTintColor: '#fff',
        drawerActiveTintColor: '#3b82f6',
        drawerLabelStyle: {
          marginLeft: -16,
        },
      }}>
      <Drawer.Screen
        name="index"
        options={{
          title: 'Inicio',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
          headerTitle: 'Mi Biblioteca',
        }}
      />
      <Drawer.Screen
        name="library"
        options={{
          title: 'Mi Biblioteca',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          ),
          headerTitle: 'Mi Biblioteca',
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: 'Configuración',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
          headerTitle: 'Configuración',
        }}
      />
    </Drawer>
  );
}