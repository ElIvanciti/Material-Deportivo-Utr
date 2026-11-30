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
import UserCard from "../UserCard";
import { getUsers, updateUserRole } from "../../services/usersService";
import { USER_ROLES } from "../../utils/constants";

export default function UserManagementSection({ token }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingUserId, setSavingUserId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const response = await getUsers(token);
      if (!Array.isArray(response)) {
        throw new Error("La API devolvió usuarios con formato inválido.");
      }
      setUsers(response);
    } catch (error) {
      setErrorMessage(error.message || "No se pudieron cargar los usuarios.");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  async function saveRole(user, role) {
    setSavingUserId(user.id);
    try {
      const response = await updateUserRole(user.id, role, token);
      if (!response?.user) {
        throw new Error("La API no devolvió el usuario actualizado.");
      }
      const updatedUser = response.user;
      setUsers((currentUsers) =>
        currentUsers.map((current) =>
          String(current.id) === String(updatedUser.id) ? updatedUser : current,
        ),
      );
      Alert.alert(
        "Rol actualizado",
        `${updatedUser.nombre || user.nombre} ahora tiene el rol ${
          updatedUser.rol || role
        }.`,
      );
    } catch (error) {
      if (error.status !== 403) {
        Alert.alert("No se pudo cambiar el rol", error.message);
      }
    } finally {
      setSavingUserId(null);
    }
  }

  function confirmRoleChange(user, role) {
    const currentRole = user.rol || user.role;
    if (role === currentRole) return;
    Alert.alert(
      "Confirmar cambio de rol",
      `¿Cambiar a ${user.nombre || user.name} de ${currentRole} a ${role}?`,
      [
        { text: "Cancelar", style: "cancel" },
        { text: `Cambiar a ${role}`, onPress: () => saveRole(user, role) },
      ],
    );
  }

  const normalizedSearch = search.trim().toLocaleLowerCase();
  const filteredUsers = users.filter((user) =>
    [user.nombre, user.matricula, user.name]
      .filter(Boolean)
      .some((value) => value.toLocaleLowerCase().includes(normalizedSearch)),
  );

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>Gestión de usuarios y roles</Text>
      <TextInput
        onChangeText={setSearch}
        placeholder="Buscar por nombre o matrícula"
        style={styles.input}
        value={search}
      />
      {loading ? <ActivityIndicator accessibilityLabel="Cargando usuarios" /> : null}
      {errorMessage ? (
        <View>
          <Text accessibilityRole="alert" style={styles.error}>
            {errorMessage}
          </Text>
          <Button onPress={loadUsers} title="Reintentar" />
        </View>
      ) : null}
      {!loading && !errorMessage && filteredUsers.length === 0 ? (
        <Text style={styles.helper}>
          {users.length ? "No hay usuarios que coincidan." : "No hay usuarios registrados."}
        </Text>
      ) : null}
      {filteredUsers.map((user) => (
        <View key={user.id} style={styles.user}>
          <UserCard user={user} />
          <View style={styles.roleActions}>
            {USER_ROLES.map((role) => (
              <Pressable
                accessibilityRole="button"
                disabled={
                  savingUserId !== null ||
                  (user.rol || user.role) === role
                }
                key={role}
                onPress={() => confirmRoleChange(user, role)}
                style={[
                  styles.roleButton,
                  (user.rol || user.role) === role && styles.currentRole,
                ]}
              >
                <Text style={styles.roleButtonText}>
                  {(user.rol || user.role) === role
                    ? `Rol actual: ${role}`
                    : `Cambiar a ${role}`}
                </Text>
              </Pressable>
            ))}
          </View>
          {savingUserId === user.id ? (
            <ActivityIndicator accessibilityLabel="Actualizando rol" />
          ) : null}
        </View>
      ))}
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
  input: {
    backgroundColor: "#fff",
    borderColor: "#d5dce3",
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    padding: 12,
  },
  error: { color: "#b42318", lineHeight: 20, marginBottom: 8 },
  helper: { color: "#657381", lineHeight: 20, marginVertical: 10 },
  user: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 10,
    padding: 8,
  },
  roleActions: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: 8 },
  roleButton: {
    backgroundColor: "#2457a7",
    borderRadius: 8,
    marginBottom: 8,
    marginRight: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  currentRole: { backgroundColor: "#657381" },
  roleButtonText: { color: "#fff", fontSize: 12, fontWeight: "700" },
});
