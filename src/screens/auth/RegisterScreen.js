import { useState } from "react";
import {
  Alert,
  Button,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { register } from "../../services/authService";

export default function RegisterScreen({ navigation }) {
  const [nombre, setNombre] = useState("");
  const [matricula, setMatricula] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleRegister() {
    if (
      [nombre, matricula, email, password, confirmPassword].some(
        (value) => !value.trim(),
      )
    ) {
      Alert.alert("Faltan datos", "Completa todos los campos.");
      return;
    }
    if (password.length < 6) {
      Alert.alert(
        "Contraseña inválida",
        "La contraseña debe tener al menos 6 caracteres.",
      );
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Contraseñas distintas", "Las contraseñas no coinciden.");
      return;
    }

    setSubmitting(true);
    try {
      await register({
        nombre: nombre.trim(),
        matricula: matricula.trim(),
        email: email.trim(),
        password,
        rol: "USER",
      });
      Alert.alert("Cuenta creada", "Ya puedes iniciar sesión.");
      navigation.navigate("Login");
    } catch (error) {
      Alert.alert("No se pudo crear la cuenta", error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <TextInput
          autoComplete="name"
          onChangeText={setNombre}
          placeholder="Nombre completo"
          style={styles.input}
          value={nombre}
        />
        <TextInput
          autoCapitalize="characters"
          onChangeText={setMatricula}
          placeholder="Matrícula"
          style={styles.input}
          value={matricula}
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
          autoComplete="new-password"
          onChangeText={setPassword}
          placeholder="Contraseña"
          secureTextEntry
          style={styles.input}
          value={password}
        />
        <TextInput
          autoComplete="new-password"
          onChangeText={setConfirmPassword}
          placeholder="Confirmar contraseña"
          secureTextEntry
          style={styles.input}
          value={confirmPassword}
        />
        <Button
          disabled={submitting}
          onPress={handleRegister}
          title={submitting ? "Creando cuenta..." : "Registrarme"}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flexGrow: 1, justifyContent: "center", padding: 24 },
  input: {
    backgroundColor: "#fff",
    borderColor: "#d5dce3",
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 14,
    padding: 14,
  },
});
