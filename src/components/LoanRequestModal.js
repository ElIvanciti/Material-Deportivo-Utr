import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

export default function LoanRequestModal({ visible, onClose, children }) {
  return (
    <Modal
      animationType="slide"
      onRequestClose={onClose}
      transparent
      visible={visible}
    >
      <View style={styles.backdrop}>
        <View style={styles.modal}>
          <Text style={styles.title}>Solicitar préstamo</Text>
          {children}
          <Pressable onPress={onClose} style={styles.button}>
            <Text style={styles.buttonText}>Cerrar</Text>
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
  button: {
    alignItems: "center",
    backgroundColor: "#2457a7",
    borderRadius: 8,
    marginTop: 18,
    padding: 12,
  },
  buttonText: { color: "#fff", fontWeight: "700" },
});
