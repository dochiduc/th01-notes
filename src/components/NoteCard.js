import { Pressable, Text, StyleSheet } from 'react-native';

export default function NoteCard({ title, content, updatedAt, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <Text style={styles.content} numberOfLines={2}>{content || 'Chưa có nội dung'}</Text>
      <Text style={styles.date}>{new Date(updatedAt).toLocaleDateString('vi-VN')}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 10, padding: 16, borderLeftWidth: 5, borderLeftColor: '#F2B441' },
  pressed: { opacity: 0.6 },
  title: { fontSize: 17, fontWeight: '700', color: '#1B2437' },
  content: { marginTop: 6, fontSize: 15, lineHeight: 21, color: '#4A556B' },
  date: { marginTop: 10, fontSize: 12, color: '#7A849A' },
});
