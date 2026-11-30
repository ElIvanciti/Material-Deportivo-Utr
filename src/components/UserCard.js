import { StyleSheet, Text, View } from "react-native";

export default function UserCard({ user }) {
  const name = user.nombre || user.name || "Usuario";
  const role = user.rol || user.role || "ROL DESCONOCIDO";
  const status =
    typeof user.activo === "boolean"
      ? user.activo
        ? "Activo"
        : "Inactivo"
      : "Estatus desconocido";

  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>Matrícula: {user.matricula || "No disponible"}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <Text style={styles.email}>Estatus: {status}</Text>
      </View>
      <Text style={styles.role}>{role}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    padding: 16,
  },
  name: { color: "#17212b", fontWeight: "700" },
  email: { color: "#657381", marginTop: 5 },
  role: { color: "#2457a7", fontWeight: "700" },
});
