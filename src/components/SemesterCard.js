import React, { useContext } from "react";
import { View, Text, StyleSheet } from "react-native";
import { ThemeContext } from "../../App";
import SubjectCard from "./SubjectCard";
import { calculateSemesterGPA } from "../utils/calculator";

const SemesterCard = ({
  semester,
  isEditable,
  onEditSubject,
  onDeleteSubject,
}) => {
  const { colors } = useContext(ThemeContext);
  const gpa = calculateSemesterGPA(semester.subjects);

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          {semester.title}
        </Text>
        <View
          style={[styles.gpaContainer, { backgroundColor: colors.primary }]}
        >
          <Text style={styles.gpaText}>GPA: {gpa}</Text>
        </View>
      </View>

      {semester.subjects.map((subject) => (
        <SubjectCard
          key={subject.id}
          subject={subject}
          isEditable={isEditable}
          onEdit={onEditSubject}
          onDelete={onDeleteSubject}
        />
      ))}

      {semester.subjects.length === 0 && (
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          No subjects added
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    padding: 16,
    borderRadius: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  gpaContainer: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  gpaText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
  emptyText: {
    fontStyle: "italic",
    textAlign: "center",
    marginTop: 10,
  },
});

export default SemesterCard;
