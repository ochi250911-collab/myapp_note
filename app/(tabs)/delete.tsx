import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function DeleteScreen() {
  const [notes, setNotes] = useState([]);

  const load = async () => {
    const data = await AsyncStorage.getItem('@notes');
    if (data) setNotes(JSON.parse(data));
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  const remove = async (id: string) => {
    const filtered = notes.filter((n: any) => n.id !== id);
    await AsyncStorage.setItem('@notes', JSON.stringify(filtered));
    setNotes(filtered);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={notes}
        renderItem={({ item }: any) => (
          <View style={styles.item}>
            <Text style={{ fontSize: 18 }}>{item.title}</Text>
            <TouchableOpacity onPress={() => remove(item.id)}>
              <Ionicons name="trash-outline" size={28} color="#FF5252" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  item: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, backgroundColor: '#fff', marginBottom: 10, borderRadius: 10 }
});