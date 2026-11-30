import { ActivityIndicator, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuth } from "../context/AuthContext";
import AdminPanelScreen from "../screens/admin/AdminPanelScreen";
import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen";
import InventoryScreen from "../screens/user/InventoryScreen";
import MyLoansScreen from "../screens/user/MyLoansScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  const { role } = useAuth();

  return (
    <Tab.Navigator>
      <Tab.Screen name="Inventario" component={InventoryScreen} />
      <Tab.Screen name="Préstamos" component={MyLoansScreen} />
      {role === "ADMIN" && (
        <Tab.Screen name="Administración" component={AdminPanelScreen} />
      )}
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { token, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ alignItems: "center", flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {token ? (
          <Stack.Screen
            component={MainTabs}
            name="Inicio"
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              component={LoginScreen}
              name="Login"
              options={{ title: "Iniciar sesión" }}
            />
            <Stack.Screen
              component={RegisterScreen}
              name="Register"
              options={{ title: "Crear cuenta" }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
