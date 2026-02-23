import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import DocumentPicker from "react-native-document-picker";
import PdfToText from "react-native-pdf-to-text";
import { ThemeContext } from "../../App";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { extractStudentDataFromText } from "../utils/pdfParser";

const UploadScreen = ({ navigation }) => {
  const { colors } = useContext(ThemeContext);
  const [file, setFile] = useState(null);
  const [rollNumber, setRollNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handlePickDocument = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf],
      });
      setFile(res[0]);
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        Alert.alert("Error", "Failed to pick document");
      }
    }
  };

  const handleProcessPdf = async () => {
    if (!file) {
      Alert.alert("Required", "Please select a PDF file first.");
      return;
    }
    if (!rollNumber.trim()) {
      Alert.alert("Required", "Please enter your Roll Number.");
      return;
    }

    setIsLoading(true);
    try {
      // PDF to Text extraction
      const text = await PdfToText(file.uri);

      // If text is empty, it might be a scanned image
      if (!text || text.trim().length === 0) {
        throw new Error("Scanned PDF not supported. Please use manual entry.");
      }

      const extractedData = extractStudentDataFromText(text, rollNumber.trim());

      navigation.navigate("Results", {
        data: extractedData,
        mode: "auto",
      });
    } catch (error) {
      Alert.alert(
        "Extraction Error",
        error.message || "An unexpected error occurred.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { backgroundColor: colors.background },
        ]}
      >
        <View style={styles.card}>
          <Text style={[styles.label, { color: colors.text }]}>
            1. Upload Result PDF
          </Text>
          <TouchableOpacity
            style={[
              styles.uploadBox,
              { borderColor: colors.primary, backgroundColor: colors.surface },
            ]}
            onPress={handlePickDocument}
          >
            {file ? (
              <View style={styles.fileInfo}>
                <Icon name="file-check" size={40} color={colors.secondary} />
                <Text style={[styles.fileName, { color: colors.text }]}>
                  {file.name}
                </Text>
                <Text
                  style={[styles.fileSize, { color: colors.textSecondary }]}
                >
                  {(file.size / 1024).toFixed(2)} KB
                </Text>
              </View>
            ) : (
              <View style={styles.uploadPlaceholder}>
                <Icon
                  name="cloud-upload-outline"
                  size={50}
                  color={colors.primary}
                />
                <Text
                  style={[styles.uploadText, { color: colors.textSecondary }]}
                >
                  Tap to select PDF
                </Text>
              </View>
            )}
          </TouchableOpacity>

          <Text style={[styles.label, { color: colors.text, marginTop: 24 }]}>
            2. Enter Roll Number
          </Text>
          <View
            style={[
              styles.inputContainer,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Icon
              name="account-search"
              size={24}
              color={colors.primary}
              style={styles.inputIcon}
            />
            <TextInput
              style={[styles.input, { color: colors.text }]}
              placeholder="e.g. 2024-CSE-123"
              placeholderTextColor={colors.textSecondary}
              value={rollNumber}
              onChangeText={setRollNumber}
              autoCapitalize="characters"
            />
          </View>

          <TouchableOpacity
            style={[styles.processButton, { backgroundColor: colors.primary }]}
            onPress={handleProcessPdf}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Text style={styles.buttonText}>Extract & Calculate</Text>
                <Icon
                  name="arrow-right"
                  size={20}
                  color="#fff"
                  style={{ marginLeft: 8 }}
                />
              </>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.infoBox}>
          <Icon
            name="information-outline"
            size={20}
            color={colors.textSecondary}
          />
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            For best results, ensure the PDF contains selectable text and is not
            a scanned image.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
  },
  card: {
    padding: 20,
    borderRadius: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },
  uploadBox: {
    height: 180,
    borderWidth: 2,
    borderStyle: "dashed",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  uploadPlaceholder: {
    alignItems: "center",
  },
  uploadText: {
    marginTop: 10,
    fontSize: 14,
  },
  fileInfo: {
    alignItems: "center",
    padding: 10,
  },
  fileName: {
    fontWeight: "bold",
    marginTop: 8,
    textAlign: "center",
  },
  fileSize: {
    fontSize: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
  },
  processButton: {
    height: 56,
    borderRadius: 16,
    marginTop: 32,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    marginTop: 20,
  },
  infoText: {
    fontSize: 13,
    marginLeft: 10,
    flex: 1,
    lineHeight: 18,
  },
});

export default UploadScreen;
