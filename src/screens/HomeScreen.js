import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from "react-native";
import { ThemeContext } from "../../App";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import ThemeToggle from "../components/ThemeToggle";

const { width } = Dimensions.get("window");

const HomeScreen = ({ navigation }) => {
  const { colors } = useContext(ThemeContext);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <ThemeToggle />
      </View>

      <View style={styles.content}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: colors.primary + "20" },
          ]}
        >
          <Icon name="calculator-variant" size={80} color={colors.primary} />
        </View>

        <Text style={[styles.title, { color: colors.text }]}>CGPA Finder</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Calculate your academic performance with ease. Choose a method to get
          started.
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.modeButton, { backgroundColor: colors.primary }]}
            onPress={() => navigation.navigate("Upload")}
          >
            <Icon name="file-pdf-box" size={30} color="#fff" />
            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonTitle}>Auto Mode</Text>
              <Text style={styles.buttonDesc}>Extract data from PDF</Text>
            </View>
            <Icon name="chevron-right" size={24} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.modeButton,
              {
                backgroundColor: colors.surface,
                borderColor: colors.primary,
                borderWidth: 1,
              },
            ]}
            onPress={() => navigation.navigate("ManualEntry")}
          >
            <Icon name="keyboard-outline" size={30} color={colors.primary} />
            <View style={styles.buttonTextContainer}>
              <Text style={[styles.buttonTitle, { color: colors.primary }]}>
                Manual Entry
              </Text>
              <Text
                style={[styles.buttonDesc, { color: colors.textSecondary }]}
              >
                Enter subjects manually
              </Text>
            </View>
            <Icon name="chevron-right" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          v1.0.0 • Works Offline
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: "flex-end",
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 30,
    justifyContent: "center",
  },
  iconContainer: {
    padding: 20,
    borderRadius: 30,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "900",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 22,
  },
  buttonContainer: {
    width: "100%",
  },
  modeButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  buttonTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonDesc: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
  },
  footer: {
    padding: 20,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    fontWeight: "500",
  },
});

export default HomeScreen;
