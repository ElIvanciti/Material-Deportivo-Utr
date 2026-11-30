import { useState } from "react";
import { Alert, Button, StyleSheet, TextInput, View } from "react-native";
import { register } from "../../services/authService";

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleRegister() {
    setSubmitting(true);
    try {
      await register({ name, email, password });
      Alert.alert("Cuenta creada", "Ya puedes iniciar sesión.");
      navigation.navigate("Login");
    } catch (error) {
      if (error.status !== 403) {
        Alert.alert("No se pudo crear la cuenta", error.message);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        autoComplete="name"
        onChangeText={setName}
        placeholder="Nombre completo"
        style={styles.input}
        value={name}
      />
      <TextInput
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        onChangeText={setEmail}
        placeholder="Correo electrónico"
        style={styles.input}
        value={email}
      />
      <TextInput
        onChangeText={setPassword}
        placeholder="Contraseña"
        secureTextEntry
        style={styles.input}
        value={password}
      />
      <Button
        disabled={submitting || !name || !email || !password}
        onPress={handleRegister}
        title={submitting ? "Creando cuenta..." : "Registrarme"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24 },
  input: {
    backgroundColor: "#fff",
    borderColor: "#d5dce3",
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 14,
    padding: 14,
  },
});
