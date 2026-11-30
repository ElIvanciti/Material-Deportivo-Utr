import { StyleSheet, Text, View } from "react-native";

export default function UserCard({ user }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>
      <Text style={styles.role}>{user.role}</Text>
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
