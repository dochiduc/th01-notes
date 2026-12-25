import { useState } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function NoteDetailScreen({ route, navigation, notes, onDelete }) {
  const insets = useSafeAreaInsets();
  const [confirming, setConfirming] = useState(false);
  const note = notes.find((n) => n.id === route.params.id);
  if (!note) return null; // vừa bị xóa

  const handleDelete = () => {
    navigation.goBack();
    onDelete(note.id);
  };

  return (
    <ScrollView contentContainerStyle={[styles.screen, { paddingBottom: insets.bottom + 20 }]}>
      <Text style={styles.title}>{note.title}</Text>
      <Text style={styles.date}>Cập nhật: {new Date(note.updatedAt).toLocaleString('vi-VN')}</Text>
      <Text style={styles.content}>{note.content || 'Chưa có nội dung'}</Text>
      <View style={styles.actions}>
        <Pressable style={[styles.button, styles.edit]}
          onPress={() => navigation.navigate('NoteForm', { id: note.id })}>
          <Text style={styles.editText}>Sửa ghi chú</Text>
        </Pressable>
        {confirming ? (
          <>
            <Text style={styles.question}>Xóa ghi chú này? Không thể hoàn tác.</Text>
            <Pressable style={[styles.button, styles.danger]} onPress={handleDelete}>
              <Text style={styles.editText}>Xác nhận xóa</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={() => setConfirming(false)}>
              <Text style={styles.cancelText}>Giữ lại</Text>
            </Pressable>
          </>
        ) : (
          <Pressable style={styles.button} onPress={() => setConfirming(true)}>
            <Text style={styles.deleteText}>Xóa ghi chú</Text>
          </Pressable>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 20, width: '100%', maxWidth: 700, alignSelf: 'center' },
  title: { fontSize: 26, fontWeight: '800', color: '#1B2437' },
  date: { marginTop: 6, color: '#7A849A' },
  content: { marginTop: 20, fontSize: 17, lineHeight: 26, color: '#1B2437' },
  actions: { marginTop: 32, gap: 8 },
  button: { padding: 14, borderRadius: 10, alignItems: 'center' },
  edit: { backgroundColor: '#2F4B8F' },
  editText: { color: '#FFFFFF', fontWeight: '700' },
  danger: { backgroundColor: '#B3261E' },
  question: { textAlign: 'center', marginTop: 8, color: '#1B2437' },
  cancelText: { color: '#1B2437', fontWeight: '600' },
  deleteText: { color: '#B3261E', fontWeight: '700' },
});
