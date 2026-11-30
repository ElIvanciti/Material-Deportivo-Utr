import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import LoanCard from "../../components/LoanCard";
import { useAuth } from "../../context/AuthContext";
import { getLoans } from "../../services/sportsService";

export default function MyLoansScreen() {
  const { token } = useAuth();
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadLoans = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const response = await getLoans(token);
      if (!Array.isArray(response)) {
        throw new Error("La API devolvió un historial con formato inválido.");
      }
      setLoans(response);
    } catch (error) {
      setErrorMessage(error.message || "No se pudieron cargar tus préstamos.");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadLoans();
  }, [loadLoans]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis préstamos</Text>
      <FlatList
        contentContainerStyle={styles.list}
        data={loans}
        keyExtractor={(loan) => String(loan.loanId)}
        ListEmptyComponent={() => {
          if (loading) {
            return <ActivityIndicator accessibilityLabel="Cargando préstamos" />;
          }
          if (errorMessage) {
            return (
              <View>
                <Text accessibilityRole="alert" style={styles.error}>
                  {errorMessage}
                </Text>
                <Button onPress={loadLoans} title="Reintentar" />
              </View>
            );
          }
          return <Text style={styles.empty}>Todavía no tienes préstamos.</Text>;
        }}
        renderItem={({ item }) => <LoanCard loan={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#f3f6f8", flex: 1, padding: 16 },
  title: {
    color: "#17212b",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },
  list: { flexGrow: 1 },
  empty: { color: "#657381", lineHeight: 22, paddingVertical: 20 },
  error: { color: "#b42318", lineHeight: 22, paddingVertical: 20 },
});
