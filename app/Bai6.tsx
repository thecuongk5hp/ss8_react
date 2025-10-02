import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect } from "react";
import { StyleSheet, Switch, Text, TextInput, View } from "react-native";

export default function Bai6() {
  const [settings, setSettings] = React.useState({
    username: "Cuong",
    email: "",
    notificationsEnabled: true,
  });
  const saveSettings = async (newSettings: any) => {
    try {
      await AsyncStorage.setItem("@user_settings", JSON.stringify(newSettings));
    } catch (error) {
      console.log("Lỗi khi lưu:", error);
    }
  };
  const loadSettings = async () => {
    try {
      const settingsString = await AsyncStorage.getItem("@user_settings");
      if (settingsString !== null) {
        setSettings(JSON.parse(settingsString));
      }
    } catch (error) {
      console.log("Lỗi khi đọc:", error);
    }
  };
  const updateUsername = (username: any) => {
    const newSettings = { ...settings, username };
    setSettings(newSettings);
    saveSettings(newSettings);
  };
  const updateEmail = (email: any) => {
    const newSettings = { ...settings, email };
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  const updateNotifications = (notificationsEnabled: any) => {
    const newSettings = { ...settings, notificationsEnabled };
    setSettings(newSettings);
    saveSettings(newSettings);
  };
  useEffect(() => {
    loadSettings();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Cài Đặt</Text>

        <View style={styles.settingItem}>
          <Text style={styles.label}>Tên hiển thị:</Text>
          <TextInput
            value={settings.username}
            onChangeText={updateUsername}
            style={styles.input}
            placeholder="Nhập tên hiển thị..."
            placeholderTextColor="#95a5a6"
          />
        </View>

        <View style={styles.settingItem}>
          <Text style={styles.label}>Email:</Text>
          <TextInput
            value={settings.email}
            onChangeText={updateEmail}
            style={styles.input}
            placeholder="Nhập email..."
            placeholderTextColor="#95a5a6"
            keyboardType="email-address"
          />
        </View>

        <View style={styles.settingItem}>
          <Text style={styles.label}>Nhận thông báo:</Text>
          <Switch
            value={settings.notificationsEnabled}
            onValueChange={updateNotifications}
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={settings.notificationsEnabled ? "#f5dd4b" : "#f4f3f4"}
          />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Thông tin hiện tại:</Text>
          <Text style={styles.infoText}>Tên: {settings.username}</Text>
          <Text style={styles.infoText}>
            Email: {settings.email || "Chưa cập nhật"}
          </Text>
          <Text style={styles.infoText}>
            Thông báo: {settings.notificationsEnabled ? "Bật" : "Tắt"}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
    textAlign: "center",
    marginBottom: 30,
  },
  settingItem: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderColor: "#e1e8ed",
    borderWidth: 2,
    paddingHorizontal: 15,
    borderRadius: 12,
    fontSize: 16,
    backgroundColor: "#f8f9fa",
    color: "#2c3e50",
  },
  infoContainer: {
    backgroundColor: "#e8f5e8",
    padding: 15,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#27ae60",
    marginTop: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#27ae60",
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: "#2c3e50",
    marginBottom: 5,
  },
});
