import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Bai3() {
  const [count, setCount] = useState(0);

  const handleIncrease = async () => {
    try {
      const newCount = count + 1;
      setCount(newCount);
      await AsyncStorage.setItem("count", JSON.stringify(newCount));
    } catch (error) {
      Alert.alert("Cảnh báo", "Lưu thất bại");
    }
  };

  const handleDecrease = async () => {
    try {
      const newCount = count - 1;
      setCount(newCount);
      await AsyncStorage.setItem("count", JSON.stringify(newCount));
    } catch (error) {
      Alert.alert("Cảnh báo", "Lưu thất bại");
    }
  };

  const readData = async () => {
    try {
      const data = await AsyncStorage.getItem("count");
      if (data !== null) {
        setCount(JSON.parse(data));
      }
    } catch (error) {
      Alert.alert("Cảnh báo", "Lưu thất bại");
    }
  };

  useEffect(() => {
    readData();
  }, []);
  return (
    <View style={styles.container}>
      <Text style={styles.count}>{count}</Text>
      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.button} onPress={handleDecrease}>
          <Text>Giảm</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleIncrease}>
          <Text>Tăng</Text>
        </TouchableOpacity>
      </View>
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
  count: {
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 24,
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 12,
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
  },
});
