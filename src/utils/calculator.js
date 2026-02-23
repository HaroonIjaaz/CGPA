/**
 * Grade mapping based on common university standards
 * Adjust these values if the user's institution uses a different scale.
 */
export const getGradePoints = (marks) => {
  if (marks >= 85) return 4.0; // A
  if (marks >= 80) return 3.7; // A-
  if (marks >= 75) return 3.3; // B+
  if (marks >= 70) return 3.0; // B
  if (marks >= 65) return 2.7; // B-
  if (marks >= 61) return 2.3; // C+
  if (marks >= 58) return 2.0; // C
  if (marks >= 55) return 1.7; // C-
  if (marks >= 50) return 1.0; // D
  return 0.0; // F
};

/**
 * Calculates GPA for a single semester
 * @param {Array} subjects - List of subjects with marks and creditHours
 */
export const calculateSemesterGPA = (subjects) => {
  if (!subjects || subjects.length === 0) return 0;

  let totalPoints = 0;
  let totalCredits = 0;

  subjects.forEach((subject) => {
    const points = getGradePoints(parseFloat(subject.marks));
    const credits = parseFloat(subject.creditHours);
    totalPoints += points * credits;
    totalCredits += credits;
  });

  return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 0;
};

/**
 * Calculates overall CGPA
 * @param {Array} semesters - List of semesters with their subjects
 */
export const calculateCGPA = (semesters) => {
  if (!semesters || semesters.length === 0) return 0;

  let totalWeightedGPA = 0;
  let totalCreditsAcrossSemesters = 0;

  semesters.forEach((semester) => {
    const semGPA = parseFloat(calculateSemesterGPA(semester.subjects));
    const semCredits = semester.subjects.reduce(
      (sum, sub) => sum + parseFloat(sub.creditHours),
      0,
    );

    totalWeightedGPA += semGPA * semCredits;
    totalCreditsAcrossSemesters += semCredits;
  });

  return totalCreditsAcrossSemesters > 0
    ? (totalWeightedGPA / totalCreditsAcrossSemesters).toFixed(2)
    : 0;
};
