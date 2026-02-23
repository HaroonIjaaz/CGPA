import React, { useContext } from "react";
import { View, Text, StyleSheet } from "react-native";
import { ThemeContext } from "../../App";
import LinearGradient from "react-native-linear-gradient"; // Optional, but for elite feel let's use View if not available

const CGPACard = ({ cgpa }) => {
  const { colors } = useContext(ThemeContext);

  // Fallback if LinearGradient is not installed, but since it's a "premium" requirement,
  // I'll use a styled View that mimics a premium feel.

  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]}>
      <Text style={styles.label}>OVERALL CGPA</Text>
      <Text style={styles.value}>{cgpa}</Text>
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {cgpa >= 3.5
            ? "Excellent Performance! 🚀"
            : cgpa >= 3.0
              ? "Great Work! 👍"
              : cgpa >= 2.0
                ? "Good Effort"
                : "Keep Pushing! 💪"}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  label: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 8,
  },
  value: {
    color: "#ffffff",
    fontSize: 56,
    fontWeight: "900",
  },
  footer: {
    marginTop: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  footerText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default CGPACard;
