import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Bai2() {
  const [theme, setTheme] = useState(false);

  const handleClick = async () => {
    try {
      await AsyncStorage.setItem("theme", JSON.stringify(theme));
    } catch (error) {
      Alert.alert("Cảnh báo", "Lưu thất bại");
    }
  };

  const readData = async () => {
    try {
      const data = await AsyncStorage.getItem("theme");
      if (data !== null) {
        setTheme(JSON.parse(data));
      }
    } catch (error) {
      Alert.alert("Cảnh báo", "Lưu thất bại");
    }
  };

  useEffect(() => {
    readData();
  }, []);

  return (
    <View
      style={[styles.container, { backgroundColor: theme ? "#000" : "#fff" }]}
    >
      <View>
        <Text style={{ color: theme ? "#fff" : "#000", fontSize: 16 }}>
          Chế độ ban đêm
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setTheme(!theme);
            handleClick();
          }}
        >
          <Text style={[styles.buttonText, { color: theme ? "#fff" : "#000" }]}>
            {theme ? "Bật" : "Tắt"}
          </Text>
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

  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
