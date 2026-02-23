import React, { useContext } from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { ThemeContext } from "../../App";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const ThemeToggle = () => {
  const { mode, toggleTheme, colors } = useContext(ThemeContext);

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.surface }]}
      onPress={toggleTheme}
      activeOpacity={0.7}
    >
      <Icon
        name={mode === "light" ? "weather-night" : "weather-sunny"}
        size={24}
        color={colors.primary}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderRadius: 50,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});

export default ThemeToggle;
