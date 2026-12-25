import { View, Text, TextInput, FlatList, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import NoteCard from '../components/NoteCard';

export default function NotesListScreen({ navigation, notes }) {
  const [query, setQuery] = useState('');
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const columns = width >= 700 ? 2 : 1; // màn hình rộng: 2 cột

  const q = query.trim().toLowerCase();
  const data = notes.filter((n) => `${n.title} ${n.content}`.toLowerCase().includes(q));

  return (
    <View style={styles.screen}>
      <TextInput style={styles.search} placeholder="Tìm ghi chú" placeholderTextColor="#7A849A"
        value={query} onChangeText={setQuery} />
      <FlatList
        key={columns}
        numColumns={columns}
        columnWrapperStyle={columns > 1 ? styles.row : undefined}
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 96 }]}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {q ? 'Không tìm thấy ghi chú phù hợp.' : 'Chưa có ghi chú. Bấm “Thêm ghi chú” để bắt đầu.'}
          </Text>
        }
        renderItem={({ item }) => (
          <NoteCard {...item} onPress={() => navigation.navigate('NoteDetail', { id: item.id })} />
        )}
      />
      <Pressable style={[styles.add, { bottom: insets.bottom + 20 }]}
        onPress={() => navigation.navigate('NoteForm')}>
        <Text style={styles.addText}>Thêm ghi chú</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 900, alignSelf: 'center' },
  search: { marginHorizontal: 16, marginBottom: 12, padding: 12, borderRadius: 10, backgroundColor: '#FFFFFF', fontSize: 16 },
  list: { paddingHorizontal: 16, gap: 12 },
  row: { gap: 12 },
  empty: { textAlign: 'center', marginTop: 48, color: '#4A556B', fontSize: 15 },
  add: { position: 'absolute', right: 20, backgroundColor: '#2F4B8F', paddingVertical: 14, paddingHorizontal: 22, borderRadius: 28 },
  addText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
});
