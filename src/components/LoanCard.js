import { StyleSheet, Text, View } from "react-native";

export default function LoanCard({ loan }) {
  const itemName = loan.item || loan.itemName || "Artículo";
  const quantity = loan.cantidad ?? loan.quantity;
  const activity = loan.canchaOActividad || loan.court || "No especificada";
  const status = loan.estatus || loan.status || "ESTATUS DESCONOCIDO";

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{itemName}</Text>
      <Text style={styles.detail}>Cantidad: {quantity}</Text>
      <Text style={styles.detail}>Cancha o actividad: {activity}</Text>
      {loan.horaSalida ? (
        <Text style={styles.detail}>Hora de salida: {loan.horaSalida}</Text>
      ) : null}
      <Text style={styles.status}>{status}</Text>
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
