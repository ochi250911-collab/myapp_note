import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

export default function AddScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleSave = async () => {
    if (!title) return Alert.alert("กรุณาใส่หัวข้อ");
    
    const newNote = { id: Date.now().toString(), title, content, imageUrl };
    const saved = await AsyncStorage.getItem('@notes');
    const notes = saved ? JSON.parse(saved) : [];
    
    notes.push(newNote);
    await AsyncStorage.setItem('@notes', JSON.stringify(notes));
    
    setTitle(''); setContent(''); setImageUrl('');
    router.push('/'); // เพิ่มเสร็จแล้วกลับไปหน้าแรก
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="ชื่อโน้ต..." value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="เนื้อหา..." multiline value={content} onChangeText={setContent} />
      <TextInput style={styles.input} placeholder="ลิงก์รูปภาพ (URL)..." value={imageUrl} onChangeText={setImageUrl} />
      <TouchableOpacity style={styles.btn} onPress={handleSave}>
        <Text style={styles.btnText}>บันทึกโน้ต</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  input: { borderBottomWidth: 1, borderColor: '#DDD', marginBottom: 20, fontSize: 18, padding: 8 },
  btn: { backgroundColor: '#6200ee', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 }
});