import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { useAuth } from "../../context/AuthContext";

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin() {
    setSubmitting(true);
    try {
      await login({ email, password });
    } catch (error) {
      if (error.status !== 403) {
        Alert.alert("No se pudo iniciar sesión", error.message);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Material Deportivo</Text>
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
        disabled={submitting || !email || !password}
        onPress={handleLogin}
        title={submitting ? "Ingresando..." : "Iniciar sesión"}
      />
      <View style={styles.link}>
        <Button
          onPress={() => navigation.navigate("Register")}
          title="Crear una cuenta"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24 },
  title: {
    color: "#17212b",
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 28,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#fff",
    borderColor: "#d5dce3",
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 14,
    padding: 14,
  },
  link: { marginTop: 12 },
});
