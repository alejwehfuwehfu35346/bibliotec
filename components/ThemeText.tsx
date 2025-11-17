import { Text } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export function ThemeText({ children, className = '', ...props }: any) {
  const { theme } = useTheme();
  
  const themeClasses = theme === 'dark' 
    ? 'text-white' 
    : 'text-gray-900';
  
  return (
    <Text 
      className={`${themeClasses} ${className}`}
      {...props}
    >
      {children}
    </Text>
  );
}