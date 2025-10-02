import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Bai1() {
  const [name, setName] = useState("");
  const [isSave, setIsSave] = useState(false);

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem("userName", name);
      setIsSave(true);
    } catch (error) {
      Alert.alert("Cảnh báo", "Lưu thất bại");
    }
  };

  const readData = async () => {
    try {
      const data = (await AsyncStorage.getItem("userName")) || "";
      setIsSave(!!data);
      setName(data);
    } catch (error) {
      Alert.alert("Cảnh báo", "Lưu thất bại");
    }
  };

  useEffect(() => {
    readData();
  }, []);

  return (
    <View style={styles.container}>
      {!isSave ? (
        <View style={{ width: "100%" }}>
          <Text style={styles.label}>Nhập tên của bạn:</Text>
          <TextInput
            value={name}
            placeholder="Ví dụ: The Cuong
            onChangeText={setName}
            style={styles.input}
          />
          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Lưu</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={{ width: "100%" }}>
          <Text style={{ fontWeight: "bold" }}>Chào mừng trở lại, {name}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fafafa",
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#3b82f6",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
