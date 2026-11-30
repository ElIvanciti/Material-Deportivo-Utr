import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { getLoans, returnLoan } from "../../services/sportsService";

const returnConditions = ["BUENO", "DANADO"];

export default function LoanReturnSection({ token }) {
  const [loans, setLoans] = useState([]);
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [estadoDevolucion, setEstadoDevolucion] = useState("BUENO");
  const [notas, setNotas] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadLoans = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const response = await getLoans(token);
      if (!Array.isArray(response)) {
        throw new Error("La API devolvió préstamos con formato inválido.");
      }
      setLoans(response);
      setSelectedLoan((current) =>
        current
          ? response.find((loan) => loan.loanId === current.loanId) || null
          : null,
      );
    } catch (error) {
      setErrorMessage(error.message || "No se pudieron cargar los préstamos.");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadLoans();
  }, [loadLoans]);

  const activeLoans = loans.filter((loan) => loan.estatus === "ACTIVO");

  async function handleReturn() {
    setSaving(true);
    try {
      const response = await returnLoan(
        selectedLoan.loanId,
        { estadoDevolucion, notas: notas.trim() },
        token,
      );
      if (response?.estatus !== "FINALIZADO") {
        throw new Error("La API no confirmó la finalización del préstamo.");
      }
      Alert.alert(
        "Devolución registrada",
        `El préstamo #${response.loanId} quedó finalizado.`,
      );
      setSelectedLoan(null);
      setNotas("");
      setEstadoDevolucion("BUENO");
      await loadLoans();
    } catch (error) {
      if (error.status !== 403) {
        Alert.alert("No se pudo registrar la devolución", error.message);
      }
    } finally {
      setSaving(false);
    }
  }

  function confirmReturn() {
    if (!selectedLoan) return;
    Alert.alert(
      "Confirmar devolución",
      `¿Registrar la devolución del préstamo #${selectedLoan.loanId} como ${estadoDevolucion}?`,
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Recibir material", onPress: handleReturn },
      ],
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>Recepción de material</Text>
      {loading ? <ActivityIndicator accessibilityLabel="Cargando préstamos activos" /> : null}
      {errorMessage ? (
        <View>
          <Text accessibilityRole="alert" style={styles.error}>
            {errorMessage}
          </Text>
          <Button onPress={loadLoans} title="Reintentar" />
        </View>
      ) : null}
      {!loading && !errorMessage && activeLoans.length === 0 ? (
        <Text style={styles.helper}>No hay préstamos activos por recibir.</Text>
      ) : null}
      {activeLoans.map((loan) => (
        <Pressable
          accessibilityRole="button"
          key={loan.loanId}
          onPress={() => setSelectedLoan(loan)}
          style={[
            styles.loan,
            selectedLoan?.loanId === loan.loanId && styles.selectedLoan,
          ]}
        >
          <Text style={styles.loanTitle}>
            {loan.item} · Préstamo #{loan.loanId}
          </Text>
          <Text style={styles.helper}>
            Usuario: {loan.usuario || "No especificado"} · Cantidad: {loan.cantidad}
          </Text>
          <Text style={styles.helper}>
            Cancha o actividad: {loan.canchaOActividad || "No especificada"}
          </Text>
        </Pressable>
      ))}

      {selectedLoan ? (
        <View style={styles.form}>
          <Text style={styles.label}>Estado de devolución</Text>
          <View style={styles.options}>
            {returnConditions.map((condition) => (
              <Pressable
                accessibilityRole="radio"
                accessibilityState={{ selected: estadoDevolucion === condition }}
                disabled={saving}
                key={condition}
                onPress={() => setEstadoDevolucion(condition)}
                style={[
                  styles.option,
                  estadoDevolucion === condition && styles.selectedOption,
                ]}
              >
                <Text
                  style={[
                    styles.optionText,
                    estadoDevolucion === condition && styles.selectedOptionText,
                  ]}
                >
                  {condition}
                </Text>
              </Pressable>
            ))}
          </View>
          <TextInput
            editable={!saving}
            multiline
            onChangeText={setNotas}
            placeholder="Notas de devolución (opcional)"
            style={[styles.input, styles.notes]}
            value={notas}
          />
          <Button
            disabled={saving}
            onPress={confirmReturn}
            title={saving ? "Registrando devolución..." : "Recibir material"}
          />
          {saving ? <ActivityIndicator accessibilityLabel="Registrando devolución" /> : null}
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: 30 },
  heading: {
    color: "#17212b",
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 12,
    marginTop: 8,
  },
  helper: { color: "#657381", lineHeight: 20, marginTop: 5 },
  error: { color: "#b42318", lineHeight: 20, marginBottom: 8 },
  loan: {
    backgroundColor: "#fff",
    borderColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
    padding: 12,
  },
  selectedLoan: { borderColor: "#2457a7" },
  loanTitle: { color: "#17212b", fontWeight: "700" },
  form: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginTop: 12,
    padding: 14,
  },
  label: { color: "#334155", fontWeight: "600", marginBottom: 8 },
  options: { flexDirection: "row", marginBottom: 10 },
  option: {
    borderColor: "#ccd5df",
    borderRadius: 16,
    borderWidth: 1,
    marginRight: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  selectedOption: { backgroundColor: "#2457a7", borderColor: "#2457a7" },
  optionText: { color: "#334155" },
  selectedOptionText: { color: "#fff", fontWeight: "700" },
  input: {
    borderColor: "#d5dce3",
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    padding: 12,
  },
  notes: { minHeight: 84, textAlignVertical: "top" },
});
