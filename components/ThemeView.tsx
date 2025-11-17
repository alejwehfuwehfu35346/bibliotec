import { View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export function ThemeView({ children, className = '', ...props }: any) {
  const { theme } = useTheme();
  
  const themeClasses = theme === 'dark' 
    ? 'bg-gray-900' 
    : 'bg-white';
  
  return (
    <View 
      className={`${themeClasses} ${className}`}
      {...props}
    >
      {children}
    </View>
  );
}