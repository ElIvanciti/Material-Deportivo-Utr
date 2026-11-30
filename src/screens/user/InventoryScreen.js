import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import ItemCard from "../../components/ItemCard";
import LoanRequestModal from "../../components/LoanRequestModal";
import { useAuth } from "../../context/AuthContext";
import { createLoan, getItems } from "../../services/sportsService";

export default function InventoryScreen() {
  const { logout, token } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [requestVisible, setRequestVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const response = await getItems({ token });
      if (!Array.isArray(response)) {
        throw new Error("La API devolvió un inventario con formato inválido.");
      }
      setItems(response);
    } catch (error) {
      setErrorMessage(error.message || "No se pudo cargar el inventario.");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  async function handleSubmitLoan(loanRequest) {
    setSubmitting(true);
    try {
      const result = await createLoan(loanRequest, token);
      setRequestVisible(false);
      setSelectedItem(null);
      Alert.alert(
        "Solicitud enviada",
        `Préstamo #${result.loanId} registrado con estatus ${result.estatus}.`,
      );
      await loadItems();
    } catch (error) {
      if (error.status !== 403) {
        Alert.alert("No se pudo solicitar el préstamo", error.message);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Inventario deportivo</Text>
        <Button onPress={logout} title="Salir" />
      </View>
      <FlatList
        contentContainerStyle={styles.list}
        data={items}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={() => {
          if (loading) {
            return <ActivityIndicator accessibilityLabel="Cargando inventario" />;
          }
          if (errorMessage) {
            return (
              <View>
                <Text accessibilityRole="alert" style={styles.error}>
                  {errorMessage}
                </Text>
                <Button onPress={loadItems} title="Reintentar" />
              </View>
            );
          }
          return <Text style={styles.empty}>No hay artículos disponibles.</Text>;
        }}
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            onRequest={() => {
              setSelectedItem(item);
              setRequestVisible(true);
            }}
          />
        )}
      />
      <LoanRequestModal
        onClose={() => setRequestVisible(false)}
        onSubmit={handleSubmitLoan}
        item={selectedItem}
        submitting={submitting}
        visible={requestVisible}
      />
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
  error: { color: "#b42318", lineHeight: 22, paddingVertical: 20 },
});
