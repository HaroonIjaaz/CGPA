import React, { useState, useContext, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  SafeAreaView,
} from "react-native";
import { ThemeContext } from "../../App";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import SemesterCard from "../components/SemesterCard";
import { calculateCGPA } from "../utils/calculator";

const ManualEntryScreen = ({ navigation }) => {
  const { colors } = useContext(ThemeContext);
  const [semesters, setSemesters] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentSemesterId, setCurrentSemesterId] = useState(null);

  // Subject form state
  const [subjectName, setSubjectName] = useState("");
  const [marks, setMarks] = useState("");
  const [creditHours, setCreditHours] = useState("");
  const [editingSubjectId, setEditingSubjectId] = useState(null);

  const cgpa = useMemo(() => calculateCGPA(semesters), [semesters]);

  const handleAddSemester = () => {
    const newSem = {
      id: Math.random().toString(36).substr(2, 9),
      title: `Semester ${semesters.length + 1}`,
      subjects: [],
    };
    setSemesters([...semesters, newSem]);
  };

  const openSubjectModal = (semId, subject = null) => {
    setCurrentSemesterId(semId);
    if (subject) {
      setSubjectName(subject.name);
      setMarks(subject.marks.toString());
      setCreditHours(subject.creditHours.toString());
      setEditingSubjectId(subject.id);
    } else {
      setSubjectName("");
      setMarks("");
      setCreditHours("");
      setEditingSubjectId(null);
    }
    setIsModalVisible(true);
  };

  const handleSaveSubject = () => {
    if (!subjectName || !marks || !creditHours) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    const marksNum = parseFloat(marks);
    const creditsNum = parseFloat(creditHours);

    if (isNaN(marksNum) || marksNum < 0 || marksNum > 100) {
      Alert.alert("Error", "Invalid marks (0-100)");
      return;
    }
    if (isNaN(creditsNum) || creditsNum < 1 || creditsNum > 6) {
      Alert.alert("Error", "Invalid credit hours (1-6)");
      return;
    }

    const updatedSemesters = semesters.map((sem) => {
      if (sem.id === currentSemesterId) {
        if (editingSubjectId) {
          return {
            ...sem,
            subjects: sem.subjects.map((sub) =>
              sub.id === editingSubjectId
                ? {
                    ...sub,
                    name: subjectName,
                    marks: marks,
                    creditHours: creditHours,
                  }
                : sub,
            ),
          };
        } else {
          return {
            ...sem,
            subjects: [
              ...sem.subjects,
              {
                id: Math.random().toString(36).substr(2, 9),
                name: subjectName,
                marks: marks,
                creditHours: creditHours,
              },
            ],
          };
        }
      }
      return sem;
    });

    setSemesters(updatedSemesters);
    setIsModalVisible(false);
  };

  const handleDeleteSubject = (semId, subId) => {
    setSemesters(
      semesters.map((sem) => {
        if (sem.id === semId) {
          return {
            ...sem,
            subjects: sem.subjects.filter((s) => s.id !== subId),
          };
        }
        return sem;
      }),
    );
  };

  const handleResultView = () => {
    if (
      semesters.length === 0 ||
      semesters.every((s) => s.subjects.length === 0)
    ) {
      Alert.alert("Error", "Please add at least one semester with subjects.");
      return;
    }
    navigation.navigate("Results", {
      data: { name: "Manual User", semesters },
      mode: "manual",
    });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View
          style={[
            styles.summaryBox,
            { backgroundColor: colors.primary + "15" },
          ]}
        >
          <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
            LIVE CGPA
          </Text>
          <Text style={[styles.summaryValue, { color: colors.primary }]}>
            {cgpa}
          </Text>
        </View>

        {semesters.map((sem) => (
          <View key={sem.id}>
            <SemesterCard
              semester={sem}
              isEditable={true}
              onEditSubject={(sub) => openSubjectModal(sem.id, sub)}
              onDeleteSubject={(subId) => handleDeleteSubject(sem.id, subId)}
            />
            <TouchableOpacity
              style={[styles.addSubjectBtn, { borderColor: colors.primary }]}
              onPress={() => openSubjectModal(sem.id)}
            >
              <Icon name="plus" size={18} color={colors.primary} />
              <Text style={[styles.addSubjectText, { color: colors.primary }]}>
                Add Subject to {sem.title}
              </Text>
            </TouchableOpacity>
          </View>
        ))}

        <TouchableOpacity
          style={[
            styles.addSemBtn,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
          onPress={handleAddSemester}
        >
          <Icon name="calendar-plus" size={24} color={colors.text} />
          <Text style={[styles.addSemText, { color: colors.text }]}>
            Add Semester
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.surface }]}>
        <TouchableOpacity
          style={styles.resetBtn}
          onPress={() => setSemesters([])}
        >
          <Text style={{ color: colors.error, fontWeight: "bold" }}>
            Reset All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.viewBtn, { backgroundColor: colors.primary }]}
          onPress={handleResultView}
        >
          <Text style={styles.viewBtnText}>View Full Results</Text>
        </TouchableOpacity>
      </View>

      {/* Subject Modal */}
      <Modal visible={isModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View
            style={[styles.modalContent, { backgroundColor: colors.surface }]}
          >
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              {editingSubjectId ? "Edit Subject" : "Add New Subject"}
            </Text>

            <TextInput
              style={[
                styles.modalInput,
                { color: colors.text, borderColor: colors.border },
              ]}
              placeholder="Subject Name"
              placeholderTextColor={colors.textSecondary}
              value={subjectName}
              onChangeText={setSubjectName}
            />
            <View style={styles.row}>
              <TextInput
                style={[
                  styles.modalInput,
                  { flex: 1, color: colors.text, borderColor: colors.border },
                ]}
                placeholder="Marks (0-100)"
                placeholderTextColor={colors.textSecondary}
                keyboardType="numeric"
                value={marks}
                onChangeText={setMarks}
              />
              <View style={{ width: 12 }} />
              <TextInput
                style={[
                  styles.modalInput,
                  { flex: 1, color: colors.text, borderColor: colors.border },
                ]}
                placeholder="Credits"
                placeholderTextColor={colors.textSecondary}
                keyboardType="numeric"
                value={creditHours}
                onChangeText={setCreditHours}
              />
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={() => setIsModalVisible(false)}
                style={styles.cancelBtn}
              >
                <Text style={{ color: colors.textSecondary }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleSaveSubject}
                style={[styles.saveBtn, { backgroundColor: colors.primary }]}
              >
                <Text style={{ color: "#fff", fontWeight: "bold" }}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 100 },
  summaryBox: {
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 20,
  },
  summaryLabel: { fontSize: 12, fontWeight: "700", letterSpacing: 1 },
  summaryValue: { fontSize: 40, fontWeight: "900" },
  addSubjectBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    borderRadius: 12,
    marginVertical: 4,
  },
  addSubjectText: { marginLeft: 8, fontWeight: "600", fontSize: 13 },
  addSemBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderWidth: 1,
    borderRadius: 16,
    marginTop: 20,
  },
  addSemText: { marginLeft: 12, fontSize: 16, fontWeight: "700" },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    alignItems: "center",
  },
  resetBtn: { padding: 10 },
  viewBtn: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 20,
  },
  viewBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modalContent: {
    padding: 24,
    borderRadius: 24,
    elevation: 20,
  },
  modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  modalInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  row: { flexDirection: "row" },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
  },
  cancelBtn: { padding: 12, marginRight: 10 },
  saveBtn: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
});

export default ManualEntryScreen;
