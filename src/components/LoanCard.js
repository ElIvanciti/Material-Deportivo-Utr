import { StyleSheet, Text, View } from "react-native";

export default function LoanCard({ loan }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{loan.itemName}</Text>
      <Text style={styles.detail}>Cantidad: {loan.quantity}</Text>
      <Text style={styles.detail}>Cancha: {loan.court}</Text>
      <Text style={styles.status}>{loan.status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
  },
  title: { color: "#17212b", fontSize: 16, fontWeight: "700" },
  detail: { color: "#657381", marginTop: 6 },
  status: { color: "#24734b", fontWeight: "600", marginTop: 10 },
});
