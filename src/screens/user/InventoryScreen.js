import { useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import ItemCard from "../../components/ItemCard";
import LoanRequestModal from "../../components/LoanRequestModal";
import { useAuth } from "../../context/AuthContext";

export default function InventoryScreen() {
  const { logout } = useAuth();
  const [requestVisible, setRequestVisible] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Inventario deportivo</Text>
        <Button onPress={logout} title="Salir" />
      </View>
      <FlatList
        contentContainerStyle={styles.list}
        data={[]}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={
          <Text style={styles.empty}>
            El inventario aparecerá aquí cuando se conecte la API.
          </Text>
        }
        renderItem={({ item }) => <ItemCard item={item} />}
      />
      <Button
        onPress={() => setRequestVisible(true)}
        title="Solicitar préstamo"
      />
      <LoanRequestModal
        onClose={() => setRequestVisible(false)}
        visible={requestVisible}
      >
        <Text style={styles.empty}>
          Selecciona material, cantidad y cancha para enviar tu solicitud.
        </Text>
      </LoanRequestModal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#f3f6f8", flex: 1, padding: 16 },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: { color: "#17212b", fontSize: 20, fontWeight: "700" },
  list: { flexGrow: 1 },
  empty: { color: "#657381", lineHeight: 22, paddingVertical: 20 },
});
