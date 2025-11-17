import { View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export function ThemeCard({ children, className = '' }: any) {
  const { theme } = useTheme();
  
  const cardStyle = theme === 'dark' 
    ? 'bg-gray-800 border-gray-700' 
    : 'bg-white border-gray-200';
  
  return (
    <View className={`p-4 rounded-lg border shadow-sm ${cardStyle} ${className}`}>
      {children}
    </View>
  );
}