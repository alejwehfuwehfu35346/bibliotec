import { useState } from 'react';
import { View, Text, TextInput, Pressable, FlatList } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';

type Book = {
  id: string;
  title: string;
  author: string;
  read: boolean;
};

export default function AllBooksScreen() {
  const { theme } = useTheme();
  const [books, setBooks] = useState<Book[]>([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  const addBook = () => {
    if (title.trim() && author.trim()) {
      const newBook: Book = {
        id: Date.now().toString(),
        title: title.trim(),
        author: author.trim(),
        read: false,
      };
      setBooks([...books, newBook]);
      setTitle('');
      setAuthor('');
    }
  };

  const toggleRead = (id: string) => {
    setBooks(books.map(book => 
      book.id === id ? { ...book, read: !book.read } : book
    ));
  };

  const backgroundColor = theme === 'dark' ? 'bg-gray-900' : 'bg-white';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const borderColor = theme === 'dark' ? 'border-gray-700' : 'border-gray-300';

  return (
    <View className={`flex-1 p-4 ${backgroundColor}`}>
      <Text className={`text-2xl font-bold mb-4 ${textColor}`}>
        Mi Biblioteca
      </Text>

      {/* Formulario para agregar libros */}
      <View className={`p-4 border rounded-lg mb-4 ${borderColor}`}>
        <Text className={`text-lg font-bold mb-2 ${textColor}`}>Agregar Libro</Text>
        <TextInput
          placeholder="Título del libro"
          value={title}
          onChangeText={setTitle}
          className={`p-2 border rounded mb-2 ${borderColor} ${textColor}`}
          placeholderTextColor={theme === 'dark' ? '#9CA3AF' : '#6B7280'}
        />
        <TextInput
          placeholder="Autor"
          value={author}
          onChangeText={setAuthor}
          className={`p-2 border rounded mb-2 ${borderColor} ${textColor}`}
          placeholderTextColor={theme === 'dark' ? '#9CA3AF' : '#6B7280'}
        />
        <Pressable
          onPress={addBook}
          className="bg-blue-500 p-3 rounded"
        >
          <Text className="text-white text-center font-bold">Agregar Libro</Text>
        </Pressable>
      </View>

      {/* Lista de libros */}
      <Text className={`text-lg font-bold mb-2 ${textColor}`}>
        Libros ({books.length})
      </Text>
      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className={`p-3 border rounded-lg mb-2 ${borderColor}`}>
            <Text className={`font-bold ${textColor}`}>{item.title}</Text>
            <Text className={textColor}>por {item.author}</Text>
            <Pressable
              onPress={() => toggleRead(item.id)}
              className={`mt-2 p-2 rounded ${item.read ? 'bg-green-500' : 'bg-gray-300'}`}
            >
              <Text className="text-center text-white">
                {item.read ? '✅ Leído' : '📖 Por leer'}
              </Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}