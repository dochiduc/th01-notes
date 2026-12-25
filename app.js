import { useState } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

const Stack = createNativeStackNavigator();
const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: '#EEF2F6', card: '#EEF2F6', primary: '#2F4B8F', text: '#1B2437' },
};
const SAMPLE = [
  { id: '1', title: 'Ôn tập React Native', content: 'Xem lại component, props, state và FlatList.', updatedAt: Date.now() },
  { id: '2', title: 'Việc cần mua', content: 'Sữa, trứng, cà phê.', updatedAt: Date.now() },
];

export default function App() {
  const [notes, setNotes] = useState(SAMPLE);

  // Có id thì cập nhật, không có id thì thêm mới
  const saveNote = ({ id, title, content }) => {
    const note = { id: id ?? String(Date.now()), title, content, updatedAt: Date.now() };
    setNotes((list) => (id ? list.map((n) => (n.id === id ? note : n)) : [note, ...list]));
  };
  const deleteNote = (id) => setNotes((list) => list.filter((n) => n.id !== id));

  return (
    <NavigationContainer theme={theme}>
      <StatusBar style="dark" />
      <Stack.Navigator screenOptions={{ headerShadowVisible: false }}>
        <Stack.Screen name="NotesList" options={{ title: 'Ghi chú' }}>
          {(props) => <NotesListScreen {...props} notes={notes} />}
        </Stack.Screen>
        <Stack.Screen name="NoteDetail" options={{ title: 'Chi tiết' }}>
          {(props) => <NoteDetailScreen {...props} notes={notes} onDelete={deleteNote} />}
        </Stack.Screen>
        <Stack.Screen name="NoteForm">
          {(props) => <NoteFormScreen {...props} notes={notes} onSave={saveNote} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
