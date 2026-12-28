// Subjects, grading defaults, tutorial text and storage keys.
// Do not rename the storage keys: saved students depend on them.

const STORAGE = {
  secondary: { students: 'ns1_sec_students_by_form_v1', meta: 'ns1_sec_meta_v1' },
  primary: { students: 'ns1_grader_students_by_std_v3', meta: 'ns1_grader_meta_v4' }
};

const SUBJECTS_STD_4_TO_8 = [
  { key: 'chichewa', label: 'Chichewa', short: 'Chich' },
  { key: 'english', label: 'English', short: 'Eng', tieBreaker: true },
  { key: 'expressiveArtsLifeSkills', label: 'Expressive Arts and Life Skills', short: 'EA & LS' },
  { key: 'mathematics', label: 'Mathematics', short: 'Math', tieBreaker: true },
  { key: 'primaryScience', label: 'Primary Science', short: 'Sci', tieBreaker: true },
  { key: 'socialStudiesBK', label: 'Social Studies and BK', short: 'SES & BK' }
];

const SUBJECTS_STD_1_TO_3 = [
  { key: 'bibleKnowledge', label: 'Bible Knowledge', short: 'BK' },
  { key: 'chichewa', label: 'Chichewa', short: 'Chich' },
  { key: 'english', label: 'English', short: 'Eng', tieBreaker: true },
  { key: 'lifeSkills', label: 'Life Skills', short: 'LS' },
  { key: 'mathematics', label: 'Mathematics', short: 'Math', tieBreaker: true },
  { key: 'social', label: 'Social', short: 'Soc' }
];

const PRIMARY_TUTORIAL = [
  { title: '1. Select Standard 1–8', body: 'Use the Standard selector inside the grading card. Records are saved separately per Standard.' },
  { title: '2. Enter Names & Marks', body: 'Type First Name and Surname, then marks (0–100) for all 6 subjects. A blank mark counts as 0.' },
  { title: '3. Ranking & Tie-Breaker', body: 'Highest total ranks first. Equal totals are broken by English + Mathematics + Primary Science (Std 4–8) or English + Mathematics (Std 1–3).' },
  { title: '4. Students & Profile', body: 'Open the top-left Menu to view or edit students, set your school name, switch Dark/Light theme and pick a color.' },
  { title: '5. Exports', body: 'PDF export is free. Pick Portrait or Landscape in the Menu first; Portrait is the default. Watermark removal, school logo on PDF, custom colors, Excel and Word are coming soon.' }
];

const SECONDARY_SUBJECTS = [
  { key: 'agriculture', label: 'Agriculture', short: 'Agr' },
  { key: 'bibleKnowledge', label: 'Bible Knowledge', short: 'BK' },
  { key: 'biology', label: 'Biology', short: 'Bio' },
  { key: 'chemistry', label: 'Chemistry', short: 'Chem' },
  { key: 'chichewa', label: 'Chichewa', short: 'Chich' },
  { key: 'computerStudies', label: 'Computer Studies', short: 'Comp' },
  { key: 'english', label: 'English', short: 'Eng', compulsory: true },
  { key: 'geography', label: 'Geography', short: 'Geo' },
  { key: 'history', label: 'History', short: 'Hist' },
  { key: 'lifeSkills', label: 'Life Skills', short: 'LS' },
  { key: 'mathematics', label: 'Mathematics', short: 'Math' },
  { key: 'physics', label: 'Physics', short: 'Phy' },
  { key: 'socialStudies', label: 'Social Studies', short: 'Soc' }
];

const DEFAULT_CUTOFFS = { 1: 75, 2: 70, 3: 65, 4: 60, 5: 55, 6: 50, 7: 45, 8: 40 };

const GRADE_LABELS = {
  1: 'Distinction',
  2: 'Distinction',
  3: 'Strong Credit',
  4: 'Credit',
  5: 'Credit',
  6: 'Weak Credit',
  7: 'Pass',
  8: 'Weak Pass',
  9: 'Fail'
};

const TUTORIAL_STEPS = [
  {
    title: '1. Select Form 1–4',
    body: 'Use the Form selector inside the grading card. Student records are saved separately per Form right on your device.'
  },
  {
    title: '2. Enter Marks (Leave Untaken Blank)',
    body: 'Enter marks (0–100) only for the subjects a student takes. A blank mark means the student does not study that subject. English is compulsory.'
  },
  {
    title: '3. Choose Your Subjects',
    body: 'Open Menu → Choose Subjects, pick a Form and tick what your school teaches. Forms 1–2 usually keep almost all. In Forms 3–4, leave blank what a student does not take.'
  },
  {
    title: '4. Automatic Best 6 & 1–9 Grading',
    body: 'NS1 grader converts each mark to the 1–9 inverted MSCE grade, picks English + the best 5 other subjects, and sums the points (6 = best possible).'
  },
  {
    title: '5. Ranking & Tie-Breaker',
    body: 'Passing students rank first (lowest points on top). Equal points are broken by the higher raw total marks across the Best 6 subjects.'
  },
  {
    title: '6. Settings & Exports',
    body: 'Open the top-left Menu to edit your School Name, change the 1–9 cut-offs, switch Dark/Light theme and export free PDFs. Pick Portrait or Landscape in the Menu before exporting. Paid features are coming soon.'
  }
];
