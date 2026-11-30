import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../context/AuthContext";

const sections = ["Material", "Recepción", "Usuarios"];

export default function AdminPanelScreen() {
  const { logout } = useAuth();
  const [section, setSection] = useState(sections[0]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Panel de administración</Text>
        <Button onPress={logout} title="Salir" />
      </View>
      <View style={styles.tabs}>
        {sections.map((name) => (
          <Button
            key={name}
            onPress={() => setSection(name)}
            title={name}
          />
        ))}
      </View>
      <Text style={styles.message}>
        Sección «{section}»: conecta esta vista con los servicios de
        administración.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#f3f6f8", flex: 1, padding: 16 },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  title: { color: "#17212b", fontSize: 19, fontWeight: "700" },
  tabs: { flexDirection: "row", justifyContent: "space-between" },
  message: { color: "#657381", lineHeight: 22, marginTop: 24 },
});
