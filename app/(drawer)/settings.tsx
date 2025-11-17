import { Text } from 'react-native';
import { View, Switch } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

export default function SettingsScreen() {
  const { theme, toggleTheme } = useTheme();
  
  const backgroundColor = theme === 'dark' ? 'bg-gray-900' : 'bg-white';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';
  
  return (
    <View className={`flex-1 p-6 ${backgroundColor}`}>
      <Text className={`text-2xl font-bold mb-6 ${textColor}`}>
        Configuración
      </Text>
      
      <View className="flex-row justify-between items-center">
        <Text className={`text-lg ${textColor}`}>Modo Oscuro</Text>
        <Switch
          value={theme === 'dark'}
          onValueChange={toggleTheme}
          trackColor={{ false: '#767577', true: '#3b82f6' }}
        />
      </View>
    </View>
  );
}