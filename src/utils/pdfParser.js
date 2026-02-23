/**
 * Extracts student data from raw PDF text based on roll number.
 * This is a heuristic-based parser. In a real-world app, you'd tailor this
 * to the specific format of the university's result sheets.
 *
 * @param {string} text - Raw extracted text from PDF
 * @param {string} rollNumber - The roll number to search for
 */
export const extractStudentDataFromText = (text, rollNumber) => {
  // Check if roll number exists in text
  if (!text.includes(rollNumber)) {
    throw new Error("Roll Number not found in the uploaded document.");
  }

  // Basic structure extraction
  // Note: This regex logic is generalized.
  // It assumes the text contains semester sections and subject marks.

  const studentData = {
    name: "Student Name Found", // Placeholder - usually found near roll number
    rollNumber: rollNumber,
    semesters: [],
  };

  // Try to find Name near Roll Number
  const nameRegex = new RegExp(
    `(?:Name|NAME)[:\\s]+([^\\n\\r]+)(?=[\\s\\n\\r]+.*${rollNumber})`,
    "i",
  );
  const nameMatch = text.match(nameRegex);
  if (nameMatch) {
    studentData.name = nameMatch[1].trim();
  } else {
    // Fallback search after roll number
    const nameRegexAfter = new RegExp(
      `${rollNumber}[\\s\\n\\r]+(?:Name|NAME)[:\\s]+([^\\n\\r]+)`,
      "i",
    );
    const nameMatchAfter = text.match(nameRegexAfter);
    if (nameMatchAfter) studentData.name = nameMatchAfter[1].trim();
  }

  // Splitting text into semester blocks if possible
  // Many PDFs have "Semester: X" or "1st Semester"
  const semesterBlocks = text.split(
    /(?=Semester|SEMESTER|\d[snrt][tdh]\sSemester)/i,
  );

  semesterBlocks.forEach((block, index) => {
    if (index === 0 && !block.toLowerCase().includes("semester")) return;

    const subjects = [];
    // Looking for lines like "SubjectName 85 3" or "SubjectName ... 85 ... 3"
    // Regex looking for: Subject Name (letters/spaces) followed by marks (digits) and credit hours (1-5)
    const subjectLines = block.matchAll(
      /([A-Za-z\s]{3,})\s*(?:\.{3,}|[-_]{2,}|:)?\s*(\d{1,3})\s+(\d)/g,
    );

    for (const match of subjectLines) {
      subjects.push({
        id: Math.random().toString(36).substr(2, 9),
        name: match[1].trim(),
        marks: match[2],
        creditHours: match[3],
      });
    }

    if (subjects.length > 0) {
      studentData.semesters.push({
        id: Math.random().toString(36).substr(2, 9),
        title: `Semester ${studentData.semesters.length + 1}`,
        subjects: subjects,
      });
    }
  });

  if (studentData.semesters.length === 0) {
    throw new Error(
      "Could not find semester data. PDF might be in an unsupported format or a scanned image.",
    );
  }

  return studentData;
};
