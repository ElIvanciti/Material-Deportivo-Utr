import { FlatList, StyleSheet, Text, View } from "react-native";
import LoanCard from "../../components/LoanCard";

export default function MyLoansScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis préstamos</Text>
      <FlatList
        contentContainerStyle={styles.list}
        data={[]}
        keyExtractor={(loan) => String(loan.id)}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Tus préstamos activos e historial aparecerán aquí.
          </Text>
        }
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
});
