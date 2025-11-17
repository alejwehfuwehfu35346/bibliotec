import { Pressable, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export function ThemeButton({ 
  title, 
  onPress, 
  variant = 'primary',
  disabled = false 
}: { 
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}) {
  const { theme } = useTheme();
  
  const getButtonStyle = () => {
    if (disabled) {
      return theme === 'dark' ? styles.buttonDisabledDark : styles.buttonDisabledLight;
    }
    
    if (variant === 'primary') {
      return theme === 'dark' ? styles.buttonPrimaryDark : styles.buttonPrimaryLight;
    } else {
      return theme === 'dark' ? styles.buttonSecondaryDark : styles.buttonSecondaryLight;
    }
  };
  
  const getTextStyle = () => {
    if (disabled) {
      return theme === 'dark' ? styles.textDisabledDark : styles.textDisabledLight;
    }
    
    if (variant === 'primary') {
      return styles.textPrimary;
    } else {
      return theme === 'dark' ? styles.textSecondaryDark : styles.textSecondaryLight;
    }
  };
  
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.button, getButtonStyle(), disabled && styles.opacity]}
    >
      <Text style={[styles.text, getTextStyle()]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonPrimaryLight: {
    backgroundColor: '#3b82f6',
  },
  buttonPrimaryDark: {
    backgroundColor: '#1e40af',
  },
  buttonSecondaryLight: {
    backgroundColor: '#e5e7eb',
  },
  buttonSecondaryDark: {
    backgroundColor: '#374151',
  },
  buttonDisabledLight: {
    backgroundColor: '#d1d5db',
  },
  buttonDisabledDark: {
    backgroundColor: '#4b5563',
  },
  text: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
  textPrimary: {
    color: 'white',
  },
  textSecondaryLight: {
    color: '#1f2937',
  },
  textSecondaryDark: {
    color: 'white',
  },
  textDisabledLight: {
    color: '#6b7280',
  },
  textDisabledDark: {
    color: '#9ca3af',
  },
  opacity: {
    opacity: 0.5,
  },
});