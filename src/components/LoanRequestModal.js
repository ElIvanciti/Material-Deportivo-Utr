import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function LoanRequestModal({
  visible,
  onClose,
  item,
  onSubmit,
  submitting,
}) {
  const [quantity, setQuantity] = useState("1");
  const [canchaOActividad, setCanchaOActividad] = useState("");
  const [validationMessage, setValidationMessage] = useState("");
  const available = Number(item?.disponibles) || 0;

  useEffect(() => {
    if (visible) {
      setQuantity("1");
      setCanchaOActividad("");
      setValidationMessage("");
    }
  }, [item?.id, visible]);

  function handleSubmit() {
    const requestedQuantity = Number(quantity);
    if (!item) {
      setValidationMessage("Selecciona un artículo para solicitar.");
      return;
    }
    if (!Number.isInteger(requestedQuantity) || requestedQuantity < 1) {
      setValidationMessage("La cantidad debe ser un número entero mayor que cero.");
      return;
    }
    if (requestedQuantity > available) {
      setValidationMessage(
        `Solo hay ${available} unidades disponibles de este artículo.`,
      );
      return;
    }
    if (!canchaOActividad.trim()) {
      setValidationMessage("Indica la cancha o actividad.");
      return;
    }

    setValidationMessage("");
    onSubmit({
      itemId: item.id,
      cantidad: requestedQuantity,
      canchaOActividad: canchaOActividad.trim(),
    });
  }

  return (
    <Modal
      animationType="slide"
      onRequestClose={() => {
        if (!submitting) onClose();
      }}
      transparent
      visible={visible}
    >
      <View style={styles.backdrop}>
        <View style={styles.modal}>
          <Text style={styles.title}>Solicitar préstamo</Text>
          <Text style={styles.itemName}>{item?.nombre || "Artículo"}</Text>
          <Text style={styles.available}>Disponibles: {available}</Text>
          <TextInput
            accessibilityLabel="Cantidad"
            editable={!submitting}
            keyboardType="number-pad"
            onChangeText={(value) => {
              setQuantity(value.replace(/\D/g, ""));
              setValidationMessage("");
            }}
            placeholder="Cantidad"
            style={styles.input}
            value={quantity}
          />
          <TextInput
            accessibilityLabel="Cancha o actividad"
            editable={!submitting}
            onChangeText={(value) => {
              setCanchaOActividad(value);
              setValidationMessage("");
            }}
            placeholder="Cancha o actividad"
            style={styles.input}
            value={canchaOActividad}
          />
          {validationMessage ? (
            <Text accessibilityRole="alert" style={styles.error}>
              {validationMessage}
            </Text>
          ) : null}
          <Pressable
            accessibilityRole="button"
            disabled={submitting || available < 1}
            onPress={handleSubmit}
            style={[
              styles.button,
              (submitting || available < 1) && styles.disabledButton,
            ]}
          >
            {submitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Enviar solicitud</Text>
            )}
          </Pressable>
          <Pressable
            accessibilityRole="button"
            disabled={submitting}
            onPress={onClose}
            style={styles.closeButton}
          >
            <Text style={styles.closeButtonText}>Cerrar</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    backgroundColor: "rgba(0,0,0,0.4)",
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  modal: { backgroundColor: "#fff", borderRadius: 16, padding: 20 },
  title: { color: "#17212b", fontSize: 20, fontWeight: "700", marginBottom: 16 },
  itemName: { color: "#17212b", fontWeight: "600" },
  available: { color: "#657381", marginTop: 4, marginBottom: 12 },
  input: {
    borderColor: "#d5dce3",
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 10,
    padding: 12,
  },
  error: { color: "#b42318", lineHeight: 20, marginTop: 10 },
  button: {
    alignItems: "center",
    backgroundColor: "#2457a7",
    borderRadius: 8,
    marginTop: 18,
    padding: 12,
  },
  disabledButton: { opacity: 0.6 },
  buttonText: { color: "#fff", fontWeight: "700" },
  closeButton: { alignItems: "center", marginTop: 14, padding: 10 },
  closeButtonText: { color: "#2457a7", fontWeight: "600" },
});
