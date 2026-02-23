import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { ThemeContext } from "../../App";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { getGradePoints } from "../utils/calculator";

const SubjectCard = ({ subject, onDelete, onEdit, isEditable = false }) => {
  const { colors } = useContext(ThemeContext);
  const gp = getGradePoints(parseFloat(subject.marks));

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
          {subject.name}
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Marks: {subject.marks} | Credits: {subject.creditHours} | GP: {gp}
        </Text>
      </View>

      {isEditable ? (
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onEdit(subject)}>
            <Icon
              name="pencil"
              size={20}
              color={colors.primary}
              style={styles.icon}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete(subject.id)}>
            <Icon
              name="delete"
              size={20}
              color={colors.error}
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <View
          style={[
            styles.badge,
            {
              backgroundColor:
                gp >= 2 ? colors.secondary + "20" : colors.error + "20",
            },
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              { color: gp >= 2 ? colors.secondary : colors.error },
            ]}
          >
            {gp >= 3.7 ? "A" : gp >= 3.0 ? "B" : gp >= 2.0 ? "C" : "F"}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
  },
  actions: {
    flexDirection: "row",
  },
  icon: {
    marginLeft: 12,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontWeight: "bold",
    fontSize: 14,
  },
});

export default SubjectCard;
