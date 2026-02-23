import React, { useState, useMemo } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { StatusBar, useColorScheme } from "react-native";
import AppNavigator from "./src/navigation/AppNavigator";

// Define Theme Context or simple theme object
export const ThemeContext = React.createContext();

const App = () => {
  const isDarkMode = useColorScheme() === "dark";
  const [themeMode, setThemeMode] = useState(isDarkMode ? "dark" : "light");

  const themeValue = useMemo(
    () => ({
      mode: themeMode,
      toggleTheme: () =>
        setThemeMode((prev) => (prev === "light" ? "dark" : "light")),
      colors:
        themeMode === "light"
          ? {
              primary: "#6200EE",
              secondary: "#03DAC6",
              background: "#F5F5F7",
              surface: "#FFFFFF",
              text: "#000000",
              textSecondary: "#757575",
              error: "#B00020",
              card: "#FFFFFF",
              border: "#E0E0E0",
            }
          : {
              primary: "#BB86FC",
              secondary: "#03DAC6",
              background: "#121212",
              surface: "#1E1E1E",
              text: "#FFFFFF",
              textSecondary: "#B0B0B0",
              error: "#CF6679",
              card: "#1E1E1E",
              border: "#333333",
            },
    }),
    [themeMode],
  );

  return (
    <ThemeContext.Provider value={themeValue}>
      <NavigationContainer>
        <StatusBar
          barStyle={themeMode === "dark" ? "light-content" : "dark-content"}
          backgroundColor={themeValue.colors.background}
        />
        <AppNavigator />
      </NavigationContainer>
    </ThemeContext.Provider>
  );
};

export default App;
