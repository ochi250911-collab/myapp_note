import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { Note } from '../../constants/types';

export default function HomeScreen() {
  const [notes, setNotes] = useState<Note[]>([]);

  // โหลดข้อมูลใหม่ทุกครั้งที่กลับมาหน้านี้
  useFocusEffect(
    useCallback(() => {
      const loadNotes = async () => {
        const data = await AsyncStorage.getItem('@notes');
        if (data) setNotes(JSON.parse(data));
      };
      loadNotes();
    }, [])
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {item.imageUrl ? <Image source={{ uri: item.imageUrl }} style={styles.img} resizeMode="cover" /> : null}
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.content}>{item.content}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fdfbff' },
  card: { backgroundColor: '#fff', borderRadius: 12, marginBottom: 15, elevation: 4, overflow: 'hidden' },
  img: { width: '100%', height: 200, backgroundColor: '#eeeeee', },
  title: { fontSize: 20, fontWeight: 'bold', padding: 10, color: '#4A148C' },
  content: { fontSize: 16, paddingHorizontal: 10, paddingBottom: 15, color: '#666' }
});