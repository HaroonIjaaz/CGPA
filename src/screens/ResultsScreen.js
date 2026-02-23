import React, { useContext, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Share,
  Alert,
} from "react-native";
import { ThemeContext } from "../../App";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import SemesterCard from "../components/SemesterCard";
import CGPACard from "../components/CGPACard";
import { calculateCGPA } from "../utils/calculator";

const ResultsScreen = ({ route, navigation }) => {
  const { colors } = useContext(ThemeContext);
  const { data } = route.params;

  const finalCgpa = useMemo(
    () => calculateCGPA(data.semesters),
    [data.semesters],
  );

  const handleShare = async () => {
    try {
      const result = await Share.share({
        message: `Academic Performance Result\nName: ${data.name}\nRoll No: ${data.rollNumber || "N/A"}\nOverall CGPA: ${finalCgpa}\nCalculated via CGPAFinderApp`,
      });
    } catch (error) {
      Alert.alert("Error", "Could not share results");
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
          <View
            style={[styles.avatar, { backgroundColor: colors.primary + "20" }]}
          >
            <Text style={[styles.avatarText, { color: colors.primary }]}>
              {data.name.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.studentName, { color: colors.text }]}>
              {data.name}
            </Text>
            {data.rollNumber && (
              <Text style={[styles.rollNo, { color: colors.textSecondary }]}>
                Roll No: {data.rollNumber}
              </Text>
            )}
          </View>
          <TouchableOpacity onPress={handleShare}>
            <Icon name="share-variant" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* CGPA Summary */}
        <CGPACard cgpa={finalCgpa} />

        {/* Semester Details */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Semester Breakdown
        </Text>
        {data.semesters.map((sem) => (
          <SemesterCard key={sem.id} semester={sem} isEditable={false} />
        ))}

        <TouchableOpacity
          style={[styles.homeBtn, { backgroundColor: colors.primary + "10" }]}
          onPress={() => navigation.popToTop()}
        >
          <Text style={[styles.homeBtnText, { color: colors.primary }]}>
            Back to Home
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20 },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 20,
    marginBottom: 10,
    elevation: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { fontSize: 24, fontWeight: "bold" },
  profileInfo: { flex: 1, marginLeft: 16 },
  studentName: { fontSize: 18, fontWeight: "bold" },
  rollNo: { fontSize: 14, marginTop: 2 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginTop: 20,
    marginBottom: 10,
  },
  homeBtn: {
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 20,
  },
  homeBtnText: { fontWeight: "bold", fontSize: 16 },
});

export default ResultsScreen;
