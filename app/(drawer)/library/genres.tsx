import { View, Text, FlatList } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';

const genres = [
  { id: '1', name: 'Ficción', count: 0 },
  { id: '2', name: 'No Ficción', count: 0 },
  { id: '3', name: 'Ciencia Ficción', count: 0 },
  { id: '4', name: 'Fantasía', count: 0 },
  { id: '5', name: 'Misterio', count: 0 },
  { id: '6', name: 'Romance', count: 0 },
  { id: '7', name: 'Biografía', count: 0 },
  { id: '8', name: 'Historia', count: 0 },
];

export default function GenresScreen() {
  const { theme } = useTheme();
  
  const backgroundColor = theme === 'dark' ? 'bg-gray-900' : 'bg-white';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const cardColor = theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100';
  const borderColor = theme === 'dark' ? 'border-gray-700' : 'border-gray-300';

  return (
    <View className={`flex-1 p-4 ${backgroundColor}`}>
      <Text className={`text-2xl font-bold mb-4 ${textColor}`}>
        Libros por Géneros
      </Text>
      
      <FlatList
        data={genres}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className={`p-4 border rounded-lg mb-2 ${cardColor} ${borderColor}`}>
            <Text className={`text-lg font-bold ${textColor}`}>{item.name}</Text>
            <Text className={textColor}>{item.count} libros</Text>
          </View>
        )}
      />
    </View>
  );
}