import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../context/AuthContext";
import ItemManagementSection from "../../components/admin/ItemManagementSection";
import LoanReturnSection from "../../components/admin/LoanReturnSection";
import UserManagementSection from "../../components/admin/UserManagementSection";

const sections = [
  { id: "items", label: "Material" },
  { id: "returns", label: "Recepción" },
  { id: "users", label: "Usuarios" },
];

export default function AdminPanelScreen() {
  const { logout, role, token } = useAuth();
  const [section, setSection] = useState("items");

  if (role !== "ADMIN") {
    return (
      <View style={styles.restricted}>
        <Text style={styles.title}>Acceso restringido</Text>
        <Text style={styles.message}>
          Esta sección solo está disponible para cuentas con rol ADMIN.
        </Text>
        <Button onPress={logout} title="Cerrar sesión" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Panel de administración</Text>
        <Button onPress={logout} title="Salir" />
      </View>
      <View style={styles.tabs}>
        {sections.map((entry) => (
          <Button
            key={entry.id}
            onPress={() => setSection(entry.id)}
            title={entry.label}
          />
        ))}
      </View>
      {section === "items" ? <ItemManagementSection token={token} /> : null}
      {section === "returns" ? <LoanReturnSection token={token} /> : null}
      {section === "users" ? <UserManagementSection token={token} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#f3f6f8", flex: 1, padding: 16 },
  restricted: {
    alignItems: "center",
    backgroundColor: "#f3f6f8",
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  title: { color: "#17212b", fontSize: 19, fontWeight: "700" },
  tabs: {
    backgroundColor: "#fff",
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
    paddingVertical: 6,
  },
  message: { color: "#657381", lineHeight: 22, marginBottom: 18, marginTop: 10 },
});
