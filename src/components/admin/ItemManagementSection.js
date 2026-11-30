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
import { PHYSICAL_CONDITIONS, SPORTS } from "../../utils/constants";
import { createItem, getItems, updateItem } from "../../services/sportsService";

const emptyForm = {
  codigo: "",
  nombre: "",
  deporte: SPORTS[0],
  estadoFisico: PHYSICAL_CONDITIONS[0],
  cantidadTotal: "",
};

export default function ItemManagementSection({ token }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function beginEdit(item) {
    setEditingItem(item);
    setForm({
      codigo: item.codigo,
      nombre: item.nombre,
      deporte: item.deporte,
      estadoFisico: item.estadoFisico,
      cantidadTotal:
        item.cantidadTotal === undefined ? "" : String(item.cantidadTotal),
    });
  }

  function resetForm() {
    setEditingItem(null);
    setForm(emptyForm);
  }

  async function handleSave() {
    const total = Number(form.cantidadTotal);
    if (
      (!editingItem && (!form.codigo.trim() || !form.nombre.trim())) ||
      !form.deporte.trim()
    ) {
      Alert.alert("Faltan datos", "Completa código, nombre y deporte.");
      return;
    }
    if (!Number.isInteger(total) || total < 1) {
      Alert.alert(
        "Cantidad inválida",
        "La cantidad total debe ser un número entero mayor que cero.",
      );
      return;
    }

    setSaving(true);
    try {
      if (editingItem) {
        await updateItem(
          editingItem.id,
          { estadoFisico: form.estadoFisico, cantidadTotal: total },
          token,
        );
        Alert.alert("Ítem actualizado", `${form.nombre} se actualizó correctamente.`);
      } else {
        await createItem(
          {
            codigo: form.codigo.trim(),
            nombre: form.nombre.trim(),
            deporte: form.deporte.trim(),
            estadoFisico: form.estadoFisico,
            cantidadTotal: total,
          },
          token,
        );
        Alert.alert("Ítem creado", `${form.nombre} se agregó al inventario.`);
      }
      resetForm();
      await loadItems();
    } catch (error) {
      if (error.status !== 403) {
        Alert.alert("No se pudo guardar el ítem", error.message);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>
        {editingItem ? "Editar ítem" : "Alta de material"}
      </Text>
      {editingItem ? (
        <Text style={styles.helper}>
          El código, nombre y deporte no se pueden editar con el contrato PATCH
          actual.
        </Text>
      ) : null}
      <TextInput
        editable={!editingItem && !saving}
        onChangeText={(value) => updateForm("codigo", value)}
        placeholder="Código"
        style={[styles.input, editingItem && styles.readOnly]}
        value={form.codigo}
      />
      <TextInput
        editable={!editingItem && !saving}
        onChangeText={(value) => updateForm("nombre", value)}
        placeholder="Nombre del material"
        style={[styles.input, editingItem && styles.readOnly]}
        value={form.nombre}
      />
      <Text style={styles.label}>Deporte</Text>
      <View style={styles.options}>
        {SPORTS.map((sport) => (
          <Pressable
            accessibilityRole="button"
            disabled={Boolean(editingItem) || saving}
            key={sport}
            onPress={() => updateForm("deporte", sport)}
            style={[
              styles.option,
              form.deporte === sport && styles.selectedOption,
              editingItem && styles.readOnly,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                form.deporte === sport && styles.selectedOptionText,
              ]}
            >
              {sport}
            </Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.label}>Estado físico</Text>
      <View style={styles.options}>
        {PHYSICAL_CONDITIONS.map((condition) => (
          <Pressable
            accessibilityRole="button"
            disabled={saving}
            key={condition}
            onPress={() => updateForm("estadoFisico", condition)}
            style={[
              styles.option,
              form.estadoFisico === condition && styles.selectedOption,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                form.estadoFisico === condition && styles.selectedOptionText,
              ]}
            >
              {condition}
            </Text>
          </Pressable>
        ))}
      </View>
      <TextInput
        editable={!saving}
        keyboardType="number-pad"
        onChangeText={(value) =>
          updateForm("cantidadTotal", value.replace(/\D/g, ""))
        }
        placeholder={
          editingItem ? "Nueva cantidad total (obligatoria)" : "Cantidad total"
        }
        style={styles.input}
        value={form.cantidadTotal}
      />
      {editingItem && !editingItem.cantidadTotal ? (
        <Text style={styles.helper}>
          La API no devuelve cantidadTotal en el listado; ingresa el nuevo total
          para guardar la edición.
        </Text>
      ) : null}
      <View style={styles.actions}>
        <Button
          disabled={saving}
          onPress={handleSave}
          title={saving ? "Guardando..." : editingItem ? "Guardar cambios" : "Agregar ítem"}
        />
        {editingItem ? (
          <Button disabled={saving} onPress={resetForm} title="Cancelar edición" />
        ) : null}
      </View>

      <Text style={styles.heading}>Inventario</Text>
      {loading ? <ActivityIndicator accessibilityLabel="Cargando material" /> : null}
      {errorMessage ? (
        <View>
          <Text accessibilityRole="alert" style={styles.error}>
            {errorMessage}
          </Text>
          <Button onPress={loadItems} title="Reintentar" />
        </View>
      ) : null}
      {!loading && !errorMessage && items.length === 0 ? (
        <Text style={styles.helper}>No hay artículos registrados.</Text>
      ) : null}
      {items.map((item) => (
        <Pressable
          accessibilityRole="button"
          key={item.id}
          onPress={() => beginEdit(item)}
          style={styles.item}
        >
          <View style={styles.itemText}>
            <Text style={styles.itemName}>{item.nombre}</Text>
            <Text style={styles.helper}>
              {item.codigo} · {item.deporte} · {item.estadoFisico} · Disponibles:{" "}
              {item.disponibles}
            </Text>
          </View>
          <Text style={styles.edit}>Editar</Text>
        </Pressable>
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
  label: { color: "#334155", fontWeight: "600", marginBottom: 6, marginTop: 8 },
  helper: { color: "#657381", lineHeight: 20, marginBottom: 8 },
  input: {
    backgroundColor: "#fff",
    borderColor: "#d5dce3",
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 10,
    padding: 12,
  },
  readOnly: { opacity: 0.6 },
  options: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 },
  option: {
    backgroundColor: "#fff",
    borderColor: "#ccd5df",
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 6,
    marginRight: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  selectedOption: { backgroundColor: "#2457a7", borderColor: "#2457a7" },
  optionText: { color: "#334155", fontSize: 12 },
  selectedOptionText: { color: "#fff", fontWeight: "700" },
  actions: { gap: 8, marginBottom: 16, marginTop: 4 },
  item: {
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    padding: 12,
  },
  itemText: { flex: 1, paddingRight: 10 },
  itemName: { color: "#17212b", fontWeight: "700" },
  edit: { color: "#2457a7", fontWeight: "700" },
  error: { color: "#b42318", lineHeight: 20, marginBottom: 8 },
});
