import { TextInput } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export function ThemeInput({ 
  placeholder,
  value,
  onChangeText,
  error = false,
  success = false,
  className = '',
  ...props 
}: any) {
  const { theme } = useTheme();
  
  const getInputStyle = () => {
    if (error) {
      return theme === 'dark' ? 'border-red-500 bg-gray-800' : 'border-red-500 bg-white';
    }
    if (success) {
      return theme === 'dark' ? 'border-green-500 bg-gray-800' : 'border-green-500 bg-white';
    }
    return theme === 'dark' ? 'border-gray-600 bg-gray-800' : 'border-gray-300 bg-white';
  };
  
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const placeholderColor = theme === 'dark' ? 'placeholder-gray-400' : 'placeholder-gray-500';
  
  return (
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      className={`px-4 py-3 border rounded-lg ${getInputStyle()} ${textColor} ${placeholderColor} ${className}`}
      placeholderTextColor={theme === 'dark' ? '#9CA3AF' : '#6B7280'}
      {...props}
    />
  );
}