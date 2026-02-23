import React, { useContext } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { ThemeContext } from "../../App";

import HomeScreen from "../screens/HomeScreen";
import UploadScreen from "../screens/UploadScreen";
import ManualEntryScreen from "../screens/ManualEntryScreen";
import ResultsScreen from "../screens/ResultsScreen";

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { colors } = useContext(ThemeContext);

  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 0,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 20,
        },
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Upload"
        component={UploadScreen}
        options={{ title: "Auto Mode" }}
      />
      <Stack.Screen
        name="ManualEntry"
        component={ManualEntryScreen}
        options={{ title: "Manual Entry" }}
      />
      <Stack.Screen
        name="Results"
        component={ResultsScreen}
        options={{ title: "Calculation Results" }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
