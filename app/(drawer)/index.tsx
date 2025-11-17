import { View, Text, ScrollView } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

export default function HomeScreen() {
  const { theme } = useTheme();
  
  const backgroundColor = theme === 'dark' ? 'bg-gray-900' : 'bg-white';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const primaryColor = theme === 'dark' ? 'text-blue-400' : 'text-blue-600';

  return (
    <ScrollView className={`flex-1 p-6 ${backgroundColor}`}>
      <Text className={`text-3xl font-bold mb-8 ${primaryColor}`}>
        Mi Biblioteca Personal
      </Text>
      
      {/* Acciones rápidas */}
      <View className={`p-4 rounded-lg border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
        <Text className={`text-xl font-bold mb-4 ${textColor}`}>Acciones Rápidas</Text>
        <Text className={`py-2 ${textColor}`}>Ve a "Mi Biblioteca" para agregar libros</Text>
        <Text className={`py-2 ${textColor}`}>Organiza por géneros en la pestaña correspondiente</Text>
        <Text className={`py-2 ${textColor}`}>Cambia el tema en Configuración</Text>
      </View>
    </ScrollView>
  );
}