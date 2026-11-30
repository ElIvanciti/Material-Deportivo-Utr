import { StyleSheet, Text, View } from "react-native";

export default function ItemCard({ item }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.meta}>Código: {item.code}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.status}>{item.condition}</Text>
        <Text style={styles.meta}>Disponibles: {item.available}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    padding: 16,
  },
  title: { color: "#17212b", fontSize: 16, fontWeight: "700" },
  meta: { color: "#657381", marginTop: 6 },
  details: { alignItems: "flex-end" },
  status: { color: "#24734b", fontWeight: "600" },
});
