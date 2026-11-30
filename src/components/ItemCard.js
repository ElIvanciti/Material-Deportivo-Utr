import { Pressable, StyleSheet, Text, View } from "react-native";

export default function ItemCard({ item, onRequest }) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.title}>{item.nombre}</Text>
        <Text style={styles.meta}>Código: {item.codigo}</Text>
        <Text style={styles.meta}>Deporte: {item.deporte}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.status}>{item.estadoFisico}</Text>
        <Text style={styles.meta}>Disponibles: {item.disponibles}</Text>
        <Pressable
          accessibilityRole="button"
          disabled={item.disponibles < 1}
          onPress={onRequest}
          style={[
            styles.requestButton,
            item.disponibles < 1 && styles.disabledButton,
          ]}
        >
          <Text style={styles.requestButtonText}>
            {item.disponibles < 1 ? "Agotado" : "Solicitar"}
          </Text>
        </Pressable>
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
  info: { flex: 1, paddingRight: 12 },
  title: { color: "#17212b", fontSize: 16, fontWeight: "700" },
  meta: { color: "#657381", marginTop: 6 },
  details: { alignItems: "flex-end", justifyContent: "space-between" },
  status: { color: "#24734b", fontWeight: "600" },
  requestButton: {
    backgroundColor: "#2457a7",
    borderRadius: 8,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  disabledButton: { backgroundColor: "#929da8" },
  requestButtonText: { color: "#fff", fontWeight: "700" },
});
