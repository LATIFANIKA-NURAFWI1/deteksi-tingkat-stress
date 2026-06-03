/* =========================================================
   FuzzyStress — app.js
   Berisi: Dataset (200 mahasiswa), Logika Fuzzy Tsukamoto,
   Fuzzifikasi, 81 Rules, Inferensi, Defuzzifikasi,
   Tab Navigation, Dataset Table + Filter + Pagination,
   SVG Curve Indicator, Progress Ring
   ========================================================= */

'use strict';

/* =========================================================
   1. DATASET (200 mahasiswa)
   ========================================================= */
const DATASET = [
  { id: 1, gender: "Male", age: 28, academicPressure: 2.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 9, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 2, gender: "Male", age: 28, academicPressure: 4.0, studySatisfaction: 5.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 7, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 3, gender: "Male", age: 25, academicPressure: 1.0, studySatisfaction: 3.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 10, financialStress: 4, familyHistory: "No", depression: "Yes" },
  { id: 4, gender: "Male", age: 23, academicPressure: 1.0, studySatisfaction: 4.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 7, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 5, gender: "Female", age: 31, academicPressure: 1.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 4, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 6, gender: "Male", age: 19, academicPressure: 4.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 1, financialStress: 4, familyHistory: "Yes", depression: "Yes" },
  { id: 7, gender: "Female", age: 34, academicPressure: 4.0, studySatisfaction: 2.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 6, financialStress: 2, familyHistory: "No", depression: "Yes" },
  { id: 8, gender: "Female", age: 20, academicPressure: 4.0, studySatisfaction: 1.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 3, financialStress: 4, familyHistory: "Yes", depression: "Yes" },
  { id: 9, gender: "Female", age: 33, academicPressure: 1.0, studySatisfaction: 4.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 10, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 10, gender: "Male", age: 33, academicPressure: 4.0, studySatisfaction: 3.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 10, financialStress: 1, familyHistory: "No", depression: "Yes" },
  { id: 11, gender: "Female", age: 31, academicPressure: 5.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 6, financialStress: 4, familyHistory: "No", depression: "Yes" },
  { id: 12, gender: "Male", age: 24, academicPressure: 2.0, studySatisfaction: 1.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 11, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 13, gender: "Female", age: 23, academicPressure: 5.0, studySatisfaction: 5.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 2, financialStress: 1, familyHistory: "Yes", depression: "Yes" },
  { id: 14, gender: "Male", age: 25, academicPressure: 1.0, studySatisfaction: 1.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 12, financialStress: 3, familyHistory: "Yes", depression: "Yes" },
  { id: 15, gender: "Male", age: 21, academicPressure: 5.0, studySatisfaction: 1.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 3, financialStress: 5, familyHistory: "Yes", depression: "Yes" },
  { id: 16, gender: "Male", age: 28, academicPressure: 5.0, studySatisfaction: 3.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 8, financialStress: 3, familyHistory: "Yes", depression: "Yes" },
  { id: 17, gender: "Male", age: 23, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 10, financialStress: 4, familyHistory: "No", depression: "Yes" },
  { id: 18, gender: "Female", age: 23, academicPressure: 1.0, studySatisfaction: 3.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 0, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 19, gender: "Female", age: 20, academicPressure: 5.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 2, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 20, gender: "Male", age: 29, academicPressure: 4.0, studySatisfaction: 3.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 1, financialStress: 3, familyHistory: "No", depression: "Yes" },
  { id: 21, gender: "Male", age: 31, academicPressure: 2.0, studySatisfaction: 3.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 3, financialStress: 3, familyHistory: "Yes", depression: "No" },
  { id: 22, gender: "Male", age: 24, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 1, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 23, gender: "Male", age: 31, academicPressure: 2.0, studySatisfaction: 4.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 10, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 24, gender: "Female", age: 33, academicPressure: 3.0, studySatisfaction: 2.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 11, financialStress: 5, familyHistory: "Yes", depression: "No" },
  { id: 25, gender: "Female", age: 33, academicPressure: 2.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 12, financialStress: 5, familyHistory: "Yes", depression: "Yes" },
  { id: 26, gender: "Male", age: 31, academicPressure: 2.0, studySatisfaction: 2.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 2, financialStress: 4, familyHistory: "Yes", depression: "No" },
  { id: 27, gender: "Male", age: 30, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 0, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 28, gender: "Male", age: 21, academicPressure: 5.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 6, financialStress: 4, familyHistory: "Yes", depression: "Yes" },
  { id: 29, gender: "Female", age: 29, academicPressure: 3.0, studySatisfaction: 5.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 4, financialStress: 3, familyHistory: "Yes", depression: "Yes" },
  { id: 30, gender: "Female", age: 34, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 12, financialStress: 1, familyHistory: "Yes", depression: "Yes" },
  { id: 31, gender: "Female", age: 20, academicPressure: 3.0, studySatisfaction: 2.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 2, financialStress: 2, familyHistory: "No", depression: "No" },
  { id: 32, gender: "Female", age: 33, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 3, financialStress: 3, familyHistory: "Yes", depression: "No" },
  { id: 33, gender: "Male", age: 32, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 12, financialStress: 3, familyHistory: "No", depression: "Yes" },
  { id: 34, gender: "Female", age: 21, academicPressure: 5.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 9, financialStress: 2, familyHistory: "No", depression: "Yes" },
  { id: 35, gender: "Male", age: 26, academicPressure: 5.0, studySatisfaction: 1.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 10, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 36, gender: "Male", age: 26, academicPressure: 5.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 3, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 37, gender: "Female", age: 22, academicPressure: 1.0, studySatisfaction: 1.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 2, financialStress: 2, familyHistory: "No", depression: "No" },
  { id: 38, gender: "Male", age: 26, academicPressure: 4.0, studySatisfaction: 5.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 4, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 39, gender: "Male", age: 25, academicPressure: 1.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 8, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 40, gender: "Female", age: 21, academicPressure: 3.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 8, financialStress: 5, familyHistory: "Yes", depression: "Yes" },
  { id: 41, gender: "Male", age: 29, academicPressure: 1.0, studySatisfaction: 1.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 6, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 42, gender: "Male", age: 22, academicPressure: 1.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 6, financialStress: 4, familyHistory: "No", depression: "No" },
  { id: 43, gender: "Male", age: 21, academicPressure: 3.0, studySatisfaction: 2.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 1, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 44, gender: "Male", age: 31, academicPressure: 5.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 12, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 45, gender: "Female", age: 24, academicPressure: 1.0, studySatisfaction: 3.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 3, financialStress: 5, familyHistory: "No", depression: "No" },
  { id: 46, gender: "Male", age: 20, academicPressure: 3.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 11, financialStress: 4, familyHistory: "No", depression: "No" },
  { id: 47, gender: "Female", age: 31, academicPressure: 1.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 12, financialStress: 3, familyHistory: "Yes", depression: "No" },
  { id: 48, gender: "Male", age: 21, academicPressure: 1.0, studySatisfaction: 5.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 1, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 49, gender: "Male", age: 24, academicPressure: 2.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 12, financialStress: 4, familyHistory: "Yes", depression: "No" },
  { id: 50, gender: "Male", age: 34, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 8, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 51, gender: "Female", age: 25, academicPressure: 5.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 7, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 52, gender: "Male", age: 27, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 10, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 53, gender: "Female", age: 32, academicPressure: 2.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 10, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 54, gender: "Male", age: 26, academicPressure: 4.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 9, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 55, gender: "Male", age: 23, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 8, financialStress: 5, familyHistory: "No", depression: "No" },
  { id: 56, gender: "Male", age: 22, academicPressure: 1.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 12, financialStress: 4, familyHistory: "No", depression: "No" },
  { id: 57, gender: "Male", age: 29, academicPressure: 3.0, studySatisfaction: 1.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 4, financialStress: 1, familyHistory: "Yes", depression: "Yes" },
  { id: 58, gender: "Male", age: 20, academicPressure: 4.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 5, financialStress: 4, familyHistory: "Yes", depression: "Yes" },
  { id: 59, gender: "Male", age: 28, academicPressure: 2.0, studySatisfaction: 2.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 1, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 60, gender: "Female", age: 30, academicPressure: 5.0, studySatisfaction: 3.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 6, financialStress: 2, familyHistory: "No", depression: "Yes" },
  { id: 61, gender: "Female", age: 29, academicPressure: 4.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 0, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 62, gender: "Male", age: 29, academicPressure: 4.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 6, financialStress: 2, familyHistory: "No", depression: "Yes" },
  { id: 63, gender: "Male", age: 24, academicPressure: 1.0, studySatisfaction: 3.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 3, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 64, gender: "Male", age: 19, academicPressure: 2.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 5, financialStress: 4, familyHistory: "Yes", depression: "Yes" },
  { id: 65, gender: "Male", age: 29, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 11, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 66, gender: "Female", age: 20, academicPressure: 1.0, studySatisfaction: 5.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 8, financialStress: 5, familyHistory: "No", depression: "No" },
  { id: 67, gender: "Female", age: 31, academicPressure: 2.0, studySatisfaction: 1.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 5, financialStress: 2, familyHistory: "No", depression: "Yes" },
  { id: 68, gender: "Female", age: 27, academicPressure: 3.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 11, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 69, gender: "Female", age: 27, academicPressure: 2.0, studySatisfaction: 3.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 8, financialStress: 3, familyHistory: "Yes", depression: "Yes" },
  { id: 70, gender: "Male", age: 30, academicPressure: 4.0, studySatisfaction: 1.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 8, financialStress: 2, familyHistory: "No", depression: "No" },
  { id: 71, gender: "Male", age: 21, academicPressure: 3.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 5, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 72, gender: "Female", age: 27, academicPressure: 4.0, studySatisfaction: 2.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 0, financialStress: 2, familyHistory: "No", depression: "Yes" },
  { id: 73, gender: "Male", age: 28, academicPressure: 1.0, studySatisfaction: 1.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 8, financialStress: 2, familyHistory: "No", depression: "No" },
  { id: 74, gender: "Male", age: 26, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 11, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 75, gender: "Male", age: 33, academicPressure: 3.0, studySatisfaction: 2.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 8, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 76, gender: "Female", age: 31, academicPressure: 1.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 10, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 77, gender: "Female", age: 32, academicPressure: 4.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 2, financialStress: 2, familyHistory: "No", depression: "No" },
  { id: 78, gender: "Male", age: 28, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 10, financialStress: 2, familyHistory: "No", depression: "Yes" },
  { id: 79, gender: "Male", age: 24, academicPressure: 4.0, studySatisfaction: 3.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 6, financialStress: 4, familyHistory: "Yes", depression: "Yes" },
  { id: 80, gender: "Male", age: 19, academicPressure: 3.0, studySatisfaction: 2.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 3, financialStress: 1, familyHistory: "No", depression: "Yes" },
  { id: 81, gender: "Male", age: 31, academicPressure: 1.0, studySatisfaction: 2.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 8, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 82, gender: "Female", age: 22, academicPressure: 3.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 7, financialStress: 4, familyHistory: "No", depression: "Yes" },
  { id: 83, gender: "Female", age: 24, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 3, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 84, gender: "Female", age: 33, academicPressure: 2.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 10, financialStress: 3, familyHistory: "Yes", depression: "Yes" },
  { id: 85, gender: "Female", age: 34, academicPressure: 3.0, studySatisfaction: 2.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 0, financialStress: 4, familyHistory: "Yes", depression: "Yes" },
  { id: 86, gender: "Male", age: 18, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 9, financialStress: 3, familyHistory: "Yes", depression: "Yes" },
  { id: 87, gender: "Female", age: 32, academicPressure: 5.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 3, financialStress: 3, familyHistory: "No", depression: "Yes" },
  { id: 88, gender: "Female", age: 18, academicPressure: 2.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 9, financialStress: 2, familyHistory: "No", depression: "No" },
  { id: 89, gender: "Male", age: 30, academicPressure: 1.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 10, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 90, gender: "Male", age: 25, academicPressure: 3.0, studySatisfaction: 2.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 4, financialStress: 4, familyHistory: "No", depression: "Yes" },
  { id: 91, gender: "Male", age: 33, academicPressure: 4.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 7, financialStress: 5, familyHistory: "Yes", depression: "Yes" },
  { id: 92, gender: "Female", age: 22, academicPressure: 1.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 7, financialStress: 5, familyHistory: "Yes", depression: "No" },
  { id: 93, gender: "Female", age: 23, academicPressure: 4.0, studySatisfaction: 1.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 8, financialStress: 4, familyHistory: "No", depression: "Yes" },
  { id: 94, gender: "Female", age: 26, academicPressure: 3.0, studySatisfaction: 3.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 10, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 95, gender: "Female", age: 27, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 5, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 96, gender: "Female", age: 32, academicPressure: 1.0, studySatisfaction: 4.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 0, financialStress: 2, familyHistory: "No", depression: "No" },
  { id: 97, gender: "Male", age: 26, academicPressure: 1.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 7, financialStress: 5, familyHistory: "Yes", depression: "No" },
  { id: 98, gender: "Male", age: 33, academicPressure: 4.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 11, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 99, gender: "Male", age: 21, academicPressure: 3.0, studySatisfaction: 5.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 5, financialStress: 2, familyHistory: "No", depression: "No" },
  { id: 100, gender: "Male", age: 30, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 0, financialStress: 2, familyHistory: "No", depression: "Yes" },
  { id: 101, gender: "Female", age: 24, academicPressure: 5.0, studySatisfaction: 1.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 8, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 102, gender: "Female", age: 26, academicPressure: 4.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 7, financialStress: 4, familyHistory: "Yes", depression: "No" },
  { id: 103, gender: "Female", age: 20, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 4, financialStress: 2, familyHistory: "No", depression: "No" },
  { id: 104, gender: "Female", age: 29, academicPressure: 3.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 5, financialStress: 5, familyHistory: "Yes", depression: "Yes" },
  { id: 105, gender: "Male", age: 19, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 9, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 106, gender: "Female", age: 19, academicPressure: 1.0, studySatisfaction: 1.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 10, financialStress: 3, familyHistory: "No", depression: "Yes" },
  { id: 107, gender: "Female", age: 25, academicPressure: 2.0, studySatisfaction: 2.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 11, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 108, gender: "Male", age: 18, academicPressure: 5.0, studySatisfaction: 5.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 3, financialStress: 4, familyHistory: "No", depression: "Yes" },
  { id: 109, gender: "Female", age: 22, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 7, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 110, gender: "Male", age: 18, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 9, financialStress: 1, familyHistory: "No", depression: "Yes" },
  { id: 111, gender: "Female", age: 20, academicPressure: 1.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 0, financialStress: 5, familyHistory: "No", depression: "No" },
  { id: 112, gender: "Male", age: 28, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 4, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 113, gender: "Female", age: 21, academicPressure: 1.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 8, financialStress: 5, familyHistory: "Yes", depression: "No" },
  { id: 114, gender: "Female", age: 20, academicPressure: 1.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 2, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 115, gender: "Female", age: 30, academicPressure: 4.0, studySatisfaction: 3.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 8, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 116, gender: "Male", age: 31, academicPressure: 3.0, studySatisfaction: 5.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 10, financialStress: 4, familyHistory: "No", depression: "Yes" },
  { id: 117, gender: "Male", age: 22, academicPressure: 4.0, studySatisfaction: 2.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 10, financialStress: 1, familyHistory: "Yes", depression: "Yes" },
  { id: 118, gender: "Male", age: 25, academicPressure: 3.0, studySatisfaction: 5.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 2, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 119, gender: "Male", age: 30, academicPressure: 5.0, studySatisfaction: 1.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 2, financialStress: 5, familyHistory: "Yes", depression: "Yes" },
  { id: 120, gender: "Male", age: 30, academicPressure: 1.0, studySatisfaction: 5.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 0, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 121, gender: "Female", age: 26, academicPressure: 4.0, studySatisfaction: 1.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 0, financialStress: 1, familyHistory: "No", depression: "Yes" },
  { id: 122, gender: "Male", age: 28, academicPressure: 3.0, studySatisfaction: 3.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 6, financialStress: 3, familyHistory: "Yes", depression: "Yes" },
  { id: 123, gender: "Female", age: 30, academicPressure: 3.0, studySatisfaction: 5.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 10, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 124, gender: "Female", age: 26, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 10, financialStress: 4, familyHistory: "Yes", depression: "Yes" },
  { id: 125, gender: "Female", age: 29, academicPressure: 5.0, studySatisfaction: 5.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 6, financialStress: 2, familyHistory: "Yes", depression: "Yes" },
  { id: 126, gender: "Female", age: 28, academicPressure: 1.0, studySatisfaction: 2.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 3, financialStress: 4, familyHistory: "Yes", depression: "No" },
  { id: 127, gender: "Male", age: 20, academicPressure: 4.0, studySatisfaction: 1.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 4, financialStress: 4, familyHistory: "Yes", depression: "Yes" },
  { id: 128, gender: "Male", age: 34, academicPressure: 5.0, studySatisfaction: 3.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 11, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 129, gender: "Female", age: 33, academicPressure: 4.0, studySatisfaction: 1.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 12, financialStress: 1, familyHistory: "No", depression: "Yes" },
  { id: 130, gender: "Female", age: 19, academicPressure: 4.0, studySatisfaction: 3.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 5, financialStress: 2, familyHistory: "Yes", depression: "Yes" },
  { id: 131, gender: "Male", age: 27, academicPressure: 4.0, studySatisfaction: 2.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 4, financialStress: 3, familyHistory: "No", depression: "Yes" },
  { id: 132, gender: "Female", age: 22, academicPressure: 3.0, studySatisfaction: 5.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 7, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 133, gender: "Male", age: 25, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 9, financialStress: 1, familyHistory: "Yes", depression: "Yes" },
  { id: 134, gender: "Female", age: 20, academicPressure: 2.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 0, financialStress: 3, familyHistory: "Yes", depression: "Yes" },
  { id: 135, gender: "Female", age: 29, academicPressure: 2.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 12, financialStress: 1, familyHistory: "No", depression: "Yes" },
  { id: 136, gender: "Female", age: 34, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 6, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 137, gender: "Male", age: 27, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 12, financialStress: 3, familyHistory: "Yes", depression: "Yes" },
  { id: 138, gender: "Female", age: 26, academicPressure: 3.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 6, financialStress: 5, familyHistory: "Yes", depression: "Yes" },
  { id: 139, gender: "Male", age: 34, academicPressure: 1.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 12, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 140, gender: "Female", age: 24, academicPressure: 2.0, studySatisfaction: 2.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 5, financialStress: 3, familyHistory: "No", depression: "Yes" },
  { id: 141, gender: "Male", age: 18, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 9, financialStress: 1, familyHistory: "No", depression: "Yes" },
  { id: 142, gender: "Female", age: 28, academicPressure: 2.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 2, financialStress: 4, familyHistory: "Yes", depression: "No" },
  { id: 143, gender: "Male", age: 18, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 8, financialStress: 2, familyHistory: "Yes", depression: "Yes" },
  { id: 144, gender: "Male", age: 19, academicPressure: 5.0, studySatisfaction: 1.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 2, financialStress: 3, familyHistory: "No", depression: "Yes" },
  { id: 145, gender: "Male", age: 33, academicPressure: 1.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 1, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 146, gender: "Male", age: 20, academicPressure: 4.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 11, financialStress: 2, familyHistory: "Yes", depression: "Yes" },
  { id: 147, gender: "Male", age: 29, academicPressure: 5.0, studySatisfaction: 3.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 11, financialStress: 2, familyHistory: "Yes", depression: "Yes" },
  { id: 148, gender: "Female", age: 33, academicPressure: 5.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 12, financialStress: 3, familyHistory: "No", depression: "Yes" },
  { id: 149, gender: "Male", age: 34, academicPressure: 1.0, studySatisfaction: 3.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 8, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 150, gender: "Female", age: 24, academicPressure: 2.0, studySatisfaction: 3.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 0, financialStress: 5, familyHistory: "Yes", depression: "Yes" },
  { id: 151, gender: "Female", age: 24, academicPressure: 4.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 8, financialStress: 5, familyHistory: "Yes", depression: "Yes" },
  { id: 152, gender: "Female", age: 25, academicPressure: 3.0, studySatisfaction: 2.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 0, financialStress: 4, familyHistory: "Yes", depression: "No" },
  { id: 153, gender: "Female", age: 28, academicPressure: 4.0, studySatisfaction: 5.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 3, financialStress: 4, familyHistory: "No", depression: "No" },
  { id: 154, gender: "Male", age: 30, academicPressure: 1.0, studySatisfaction: 5.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 10, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 155, gender: "Female", age: 28, academicPressure: 4.0, studySatisfaction: 3.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 12, financialStress: 5, familyHistory: "Yes", depression: "Yes" },
  { id: 156, gender: "Female", age: 29, academicPressure: 3.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 5, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 157, gender: "Female", age: 34, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 8, financialStress: 3, familyHistory: "Yes", depression: "No" },
  { id: 158, gender: "Female", age: 32, academicPressure: 2.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 6, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 159, gender: "Male", age: 24, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 4, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 160, gender: "Male", age: 29, academicPressure: 5.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 4, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 161, gender: "Female", age: 26, academicPressure: 2.0, studySatisfaction: 3.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 12, financialStress: 5, familyHistory: "No", depression: "No" },
  { id: 162, gender: "Male", age: 29, academicPressure: 4.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 6, financialStress: 2, familyHistory: "No", depression: "No" },
  { id: 163, gender: "Female", age: 25, academicPressure: 4.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 1, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 164, gender: "Female", age: 28, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 3, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 165, gender: "Female", age: 19, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 1, financialStress: 3, familyHistory: "Yes", depression: "No" },
  { id: 166, gender: "Male", age: 24, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 5, financialStress: 4, familyHistory: "No", depression: "Yes" },
  { id: 167, gender: "Female", age: 20, academicPressure: 3.0, studySatisfaction: 2.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 10, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 168, gender: "Male", age: 33, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 0, financialStress: 1, familyHistory: "Yes", depression: "No" },
  { id: 169, gender: "Male", age: 27, academicPressure: 3.0, studySatisfaction: 1.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 9, financialStress: 5, familyHistory: "Yes", depression: "Yes" },
  { id: 170, gender: "Male", age: 24, academicPressure: 4.0, studySatisfaction: 2.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 12, financialStress: 2, familyHistory: "No", depression: "Yes" },
  { id: 171, gender: "Male", age: 32, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 7, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 172, gender: "Male", age: 33, academicPressure: 2.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 12, financialStress: 4, familyHistory: "Yes", depression: "Yes" },
  { id: 173, gender: "Male", age: 27, academicPressure: 1.0, studySatisfaction: 2.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 12, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 174, gender: "Male", age: 25, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 4, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 175, gender: "Male", age: 21, academicPressure: 1.0, studySatisfaction: 5.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 2, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 176, gender: "Male", age: 20, academicPressure: 2.0, studySatisfaction: 3.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 3, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 177, gender: "Male", age: 33, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 7, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 178, gender: "Male", age: 27, academicPressure: 2.0, studySatisfaction: 5.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 2, financialStress: 5, familyHistory: "Yes", depression: "No" },
  { id: 179, gender: "Female", age: 31, academicPressure: 1.0, studySatisfaction: 2.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 9, financialStress: 4, familyHistory: "No", depression: "No" },
  { id: 180, gender: "Male", age: 26, academicPressure: 2.0, studySatisfaction: 1.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 8, financialStress: 3, familyHistory: "Yes", depression: "No" },
  { id: 181, gender: "Female", age: 33, academicPressure: 5.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 6, financialStress: 3, familyHistory: "Yes", depression: "No" },
  { id: 182, gender: "Female", age: 18, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 2, financialStress: 3, familyHistory: "Yes", depression: "Yes" },
  { id: 183, gender: "Male", age: 22, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "Yes", studyHours: 12, financialStress: 4, familyHistory: "No", depression: "Yes" },
  { id: 184, gender: "Female", age: 19, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 10, financialStress: 2, familyHistory: "No", depression: "Yes" },
  { id: 185, gender: "Male", age: 22, academicPressure: 2.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 3, financialStress: 3, familyHistory: "No", depression: "No" },
  { id: 186, gender: "Male", age: 34, academicPressure: 4.0, studySatisfaction: 5.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 3, financialStress: 2, familyHistory: "Yes", depression: "No" },
  { id: 187, gender: "Male", age: 33, academicPressure: 5.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 0, financialStress: 5, familyHistory: "No", depression: "Yes" },
  { id: 188, gender: "Male", age: 20, academicPressure: 2.0, studySatisfaction: 3.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 0, financialStress: 3, familyHistory: "Yes", depression: "No" },
  { id: 189, gender: "Male", age: 22, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 11, financialStress: 2, familyHistory: "Yes", depression: "Yes" },
  { id: 190, gender: "Female", age: 29, academicPressure: 5.0, studySatisfaction: 2.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "Yes", studyHours: 8, financialStress: 4, familyHistory: "No", depression: "Yes" },
  { id: 191, gender: "Female", age: 27, academicPressure: 2.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 3, financialStress: 4, familyHistory: "No", depression: "No" },
  { id: 192, gender: "Female", age: 28, academicPressure: 4.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 2, financialStress: 1, familyHistory: "No", depression: "No" },
  { id: 193, gender: "Female", age: 30, academicPressure: 2.0, studySatisfaction: 2.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 10, financialStress: 4, familyHistory: "No", depression: "No" },
  { id: 194, gender: "Male", age: 34, academicPressure: 2.0, studySatisfaction: 3.0, sleepDurationText: "5-6 hours", sleepDurationHours: 5.5, dietaryHabits: "Moderate", suicidalThoughts: "No", studyHours: 12, financialStress: 2, familyHistory: "No", depression: "No" },
  { id: 195, gender: "Female", age: 18, academicPressure: 4.0, studySatisfaction: 1.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 10, financialStress: 1, familyHistory: "Yes", depression: "Yes" },
  { id: 196, gender: "Male", age: 20, academicPressure: 3.0, studySatisfaction: 4.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 3, financialStress: 3, familyHistory: "Yes", depression: "No" },
  { id: 197, gender: "Male", age: 19, academicPressure: 5.0, studySatisfaction: 1.0, sleepDurationText: "Less than 5 hours", sleepDurationHours: 3.0, dietaryHabits: "Healthy", suicidalThoughts: "Yes", studyHours: 7, financialStress: 3, familyHistory: "No", depression: "Yes" },
  { id: 198, gender: "Male", age: 26, academicPressure: 4.0, studySatisfaction: 3.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 5, financialStress: 4, familyHistory: "Yes", depression: "No" },
  { id: 199, gender: "Female", age: 25, academicPressure: 3.0, studySatisfaction: 5.0, sleepDurationText: "7-8 hours", sleepDurationHours: 7.5, dietaryHabits: "Unhealthy", suicidalThoughts: "No", studyHours: 9, financialStress: 5, familyHistory: "No", depression: "No" },
  { id: 200, gender: "Male", age: 32, academicPressure: 5.0, studySatisfaction: 1.0, sleepDurationText: "More than 8 hours", sleepDurationHours: 9.0, dietaryHabits: "Healthy", suicidalThoughts: "No", studyHours: 2, financialStress: 3, familyHistory: "Yes", depression: "No" }
];

/* =========================================================
   2–5. FUZZY LOGIC (dipindahkan ke app.py / Flask Backend)
   Fungsi fuzzifyAP, fuzzifySS, fuzzifySD, fuzzifySH,
   calculateZ, generateRules, dan inferensiTsukamoto
   sekarang berjalan di server Python.
   Client hanya memanggil endpoint /api/inferensi via fetch.
   ========================================================= */

/* =========================================================
   6. APP STATE
   ========================================================= */

let state = {
  ap: 3.0, ss: 3.0, sd: 6.5, sh: 6.0,
  activeTab: 'kalkulator',
  searchQuery: '',
  filterGender: 'All',
  filterDepression: 'All',
  currentPage: 1,
  pageSize: 10
};

/* =========================================================
   7. TAB NAVIGATION
   ========================================================= */

function switchTab(tab) {
  state.activeTab = tab;
  // Hide all tabs
  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
  document.getElementById('tab-' + tab).classList.remove('hidden');
  // Update nav buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    const isActive = btn.dataset.tab === tab;
    btn.className = btn.className.replace(/bg-indigo-600 text-white shadow-sm|text-slate-600 hover:text-slate-900 hover:bg-slate-200\/60/g, '').trim();
    if (isActive) {
      btn.classList.add('bg-indigo-600', 'text-white', 'shadow-sm');
    } else {
      btn.classList.add('text-slate-600', 'hover:text-slate-900', 'hover:bg-slate-200/60');
    }
  });
  // Re-trigger animation
  const content = document.getElementById('tab-' + tab);
  content.classList.remove('animate-fade-in');
  void content.offsetWidth;
  content.classList.add('animate-fade-in');
  updateAll();
}

/* =========================================================
   8. SLIDER HANDLERS & PRESET
   ========================================================= */

function onSliderChange() {
  state.ap = parseFloat(document.getElementById('ap-slider').value);
  state.ss = parseFloat(document.getElementById('ss-slider').value);
  state.sd = parseFloat(document.getElementById('sd-slider').value);
  state.sh = parseFloat(document.getElementById('sh-slider').value);
  updateAll();
}

function applyPreset(preset) {
  if (preset === 'sehat') { state.ap=1.5; state.ss=4.5; state.sd=8.5; state.sh=2.5; }
  else if (preset === 'sedang') { state.ap=3.0; state.ss=3.0; state.sd=6.5; state.sh=6.0; }
  else if (preset === 'parah') { state.ap=4.8; state.ss=1.5; state.sd=3.5; state.sh=10.5; }
  document.getElementById('ap-slider').value = state.ap;
  document.getElementById('ss-slider').value = state.ss;
  document.getElementById('sd-slider').value = state.sd;
  document.getElementById('sh-slider').value = state.sh;
  updateAll();
}

function loadStudentData(student) {
  state.ap = student.academicPressure;
  state.ss = student.studySatisfaction;
  state.sd = student.sleepDurationHours;
  state.sh = student.studyHours;
  document.getElementById('ap-slider').value = state.ap;
  document.getElementById('ss-slider').value = state.ss;
  document.getElementById('sd-slider').value = state.sd;
  document.getElementById('sh-slider').value = state.sh;
  switchTab('kalkulator');
}

/* =========================================================
   9. DATASET FILTER & PAGINATION
   ========================================================= */

function onFilterChange() {
  state.searchQuery = document.getElementById('search-input').value;
  state.filterGender = document.getElementById('filter-gender').value;
  state.filterDepression = document.getElementById('filter-depression').value;
  state.currentPage = 1;
  renderDataset();
}

function changePage(dir) {
  const filtered = getFilteredDataset();
  const totalPages = Math.ceil(filtered.length / state.pageSize);
  state.currentPage = Math.max(1, Math.min(totalPages, state.currentPage + dir));
  renderDataset();
}

function getFilteredDataset() {
  return DATASET.filter(row => {
    const q = state.searchQuery.trim().toLowerCase();
    const matchesSearch = q === '' ||
      row.id.toString() === q ||
      row.age.toString() === q ||
      row.dietaryHabits.toLowerCase().includes(q);
    const matchesGender = state.filterGender === 'All' || row.gender === state.filterGender;
    const matchesDepression = state.filterDepression === 'All' || row.depression === state.filterDepression;
    return matchesSearch && matchesGender && matchesDepression;
  });
}

function renderDataset() {
  const filtered = getFilteredDataset();
  const totalPages = Math.ceil(filtered.length / state.pageSize);
  const start = (state.currentPage - 1) * state.pageSize;
  const paginated = filtered.slice(start, start + state.pageSize);

  const tbody = document.getElementById('dataset-tbody');
  if (!tbody) return;
  if (paginated.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="text-center py-8 text-slate-400 font-medium">Data mahasiswa tidak ditemukan dengan filter yang dipilih.</td></tr>`;
  } else {
    tbody.innerHTML = paginated.map(row => `
      <tr class="hover:bg-slate-50/80">
        <td class="px-6 py-4 font-bold text-slate-500 font-mono">#${row.id}</td>
        <td class="px-6 py-4">
          <div class="font-bold text-slate-700">${row.gender}</div>
          <div class="text-[10px] text-slate-400 font-medium">${row.age} Tahun</div>
        </td>
        <td class="px-6 py-4 text-center font-bold text-indigo-600 font-mono">${row.academicPressure.toFixed(1)}</td>
        <td class="px-6 py-4 text-center font-bold text-pink-600 font-mono">${row.studySatisfaction.toFixed(1)}</td>
        <td class="px-6 py-4 text-slate-500 font-mono">${row.sleepDurationText} (${row.sleepDurationHours}j)</td>
        <td class="px-6 py-4 text-center text-amber-700 font-mono">${row.studyHours} j/hari</td>
        <td class="px-6 py-4">
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase ${
            row.depression === 'Yes'
              ? 'bg-rose-50 text-rose-600 border border-rose-100'
              : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
          }">
            ${row.depression === 'Yes' ? 'YA' : 'TIDAK'}
          </span>
        </td>
        <td class="px-6 py-4 text-right">
          <button onclick='loadStudentData(${JSON.stringify(row)})'
            class="text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3.5 py-1.5 rounded-xl transition shadow-sm flex items-center gap-1 ml-auto">
            Uji di FIS <i data-lucide="chevron-right" class="h-3 w-3"></i>
          </button>
        </td>
      </tr>`).join('');
  }

  // Pagination UI
  const paginationFooter = document.getElementById('pagination-footer');
  if (totalPages <= 1) {
    paginationFooter.classList.add('hidden');
  } else {
    paginationFooter.classList.remove('hidden');
    document.getElementById('pagination-info').textContent =
      `Menampilkan ${paginated.length} dari ${filtered.length} Mahasiswa`;
    document.getElementById('page-indicator').textContent =
      `Halaman ${state.currentPage} dari ${totalPages}`;
    document.getElementById('btn-prev').disabled = state.currentPage === 1;
    document.getElementById('btn-next').disabled = state.currentPage === totalPages;
  }

  // Re-create Lucide icons inside new rows
  if (window.lucide) lucide.createIcons();
}

/* =========================================================
   10. UPDATE KALKULATOR TAB DOM
   ========================================================= */

function updateKalkulator(result) {
  const { ap, ss, sd, sh } = state;
  const skor = result.skorStress;

  // Display slider values
  document.getElementById('ap-display').textContent = ap.toFixed(1) + ' / 5.0';
  document.getElementById('ss-display').textContent = ss.toFixed(1) + ' / 5.0';
  document.getElementById('sd-display').textContent = sd.toFixed(1) + ' Jam';
  document.getElementById('sh-display').textContent = sh.toFixed(1) + ' Jam';

  // Score + ring
  document.getElementById('score-value').textContent = skor;
  const circumference = 440;
  const offset = circumference - (skor / 100) * circumference;
  document.getElementById('progress-ring-circle').setAttribute('stroke-dashoffset', offset);

  // Status badge & gradient bar
  const badge = document.getElementById('result-badge');
  const gradBar = document.getElementById('result-gradient-bar');
  badge.textContent = result.status;
  if (skor <= 35) {
    badge.className = 'px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border-emerald-200';
    gradBar.className = 'h-1.5 bg-gradient-to-r from-emerald-500 to-teal-500';
  } else if (skor <= 60) {
    badge.className = 'px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider bg-sky-50 text-sky-700 border-sky-200';
    gradBar.className = 'h-1.5 bg-gradient-to-r from-sky-500 to-indigo-500';
  } else {
    badge.className = 'px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border-rose-200';
    gradBar.className = 'h-1.5 bg-gradient-to-r from-rose-500 to-red-500';
  }

  // Description
  document.getElementById('desc-main').innerHTML =
    `Tingkat stress terhitung sebesar <strong class="text-slate-800 font-mono">${skor}%</strong>. Berdasarkan aturan logika fuzzy Tsukamoto, parameter Anda dikategorikan sebagai <strong class="text-indigo-600 font-semibold">${result.status}</strong>.`;

  // Factor identification
  let factors = [];
  if (ap >= 4.0) factors.push("Kontribusi Academic Pressure sangat tinggi, menimbulkan beban mental berat.");
  if (ss <= 2.0) factors.push("Kepuasan belajar (Study Satisfaction) Anda sangat rendah, memicu demotivasi.");
  if (sd <= 5.0) factors.push("Waktu tidur Anda tidak aman (kuantitas di bawah standar tubuh minimal < 5 jam).");
  if (sh >= 9.0) factors.push("Jam belajar harian Anda sangat intens, tingkatkan istirahat berkala.");
  if (factors.length === 0) {
    if (ap < 3.0 && ss > 3.0 && sd > 6.0 && sh < 8.0)
      factors.push("Seluruh parameter mahasiswa terlihat sangat kondusif dan dalam ritme yang sangat sehat.");
    else
      factors.push("Beban kerja sedang, pastikan kualitas istirahat dipertahankan seimbang.");
  }
  document.getElementById('factor-text').textContent = factors.join(' ');
  document.getElementById('active-rules-count').innerHTML =
    `<i data-lucide="sliders-horizontal" class="h-3 w-3 text-indigo-500"></i> ${result.activeRules.length} Aturan Aktif`;

  // Stress scale pin
  document.getElementById('stress-indicator').style.left = Math.min(99, skor) + '%';

  // Fuzzifikasi bars
  const setBar = (id, val) => {
    document.getElementById('mu-' + id).textContent = val.toFixed(3);
    document.getElementById('bar-' + id).style.width = (val * 100) + '%';
  };
  setBar('ap-rendah', result.muAP.rendah);
  setBar('ap-sedang', result.muAP.sedang);
  setBar('ap-tinggi', result.muAP.tinggi);
  setBar('ss-rendah', result.muSS.rendah);
  setBar('ss-sedang', result.muSS.sedang);
  setBar('ss-tinggi', result.muSS.tinggi);
  setBar('sd-kurang', result.muSD.kurang);
  setBar('sd-cukup', result.muSD.cukup);
  setBar('sd-lebih', result.muSD.lebih);
  setBar('sh-sedikit', result.muSH.sedikit);
  setBar('sh-sedang', result.muSH.sedang);
  setBar('sh-banyak', result.muSH.banyak);

  if (window.lucide) lucide.createIcons();
}

/* =========================================================
   11. UPDATE METODOLOGI TAB (Kurva + Defuzzifikasi)
   ========================================================= */

function updateMetodologi(result) {
  const { ap, ss, sd, sh } = state;

  // Curve labels
  document.getElementById('curve-ap-label').textContent = 'Input: ' + ap.toFixed(1);
  document.getElementById('curve-ss-label').textContent = 'Input: ' + ss.toFixed(1);
  document.getElementById('curve-sd-label').textContent = 'Input: ' + sd.toFixed(1) + ' Jam';
  document.getElementById('curve-sh-label').textContent = 'Input: ' + sh.toFixed(1) + ' Jam';

  // SVG indicator positions
  const apX  = ((ap - 1) / 4) * 400;
  const ssX  = ((ss - 1) / 4) * 400;
  const sdX  = (sd / 10) * 400;
  const shX  = (sh / 12) * 400;

  const setCurveIndicator = (lineId, circleId, xVal) => {
    document.getElementById(lineId).setAttribute('x1', xVal);
    document.getElementById(lineId).setAttribute('x2', xVal);
    document.getElementById(circleId).setAttribute('cx', xVal);
  };
  setCurveIndicator('ap-curve-line', 'ap-curve-circle', apX);
  setCurveIndicator('ss-curve-line', 'ss-curve-circle', ssX);
  setCurveIndicator('sd-curve-line', 'sd-curve-circle', sdX);
  setCurveIndicator('sh-curve-line', 'sh-curve-circle', shX);

  // Defuzzifikasi formula
  const ar = result.activeRules;
  const numeratorStr = ar.length > 0
    ? '(' + ar.map(r => `(${r.alpha.toFixed(2)} × ${r.z.toFixed(1)})`).join(' + ') + ')'
    : '(kosong)';
  const divisorStr = ar.length > 0
    ? ar.map(r => r.alpha.toFixed(2)).join(' + ')
    : '0';

  document.getElementById('formula-numerator').textContent =
    `z* = ${numeratorStr} / (${divisorStr})`;
  document.getElementById('formula-result').innerHTML =
    `z* = ${result.weightedSum.toFixed(2)} / ${result.divisor.toFixed(2)} = <span class="font-bold text-lg text-slate-900 underline" id="formula-score">${result.skorStress}</span>`;

  // Active rules list
  const rulesList = document.getElementById('active-rules-list');
  if (ar.length === 0) {
    rulesList.innerHTML = '<p class="text-xs text-slate-400 col-span-2">Tidak ada aturan aktif.</p>';
  } else {
    rulesList.innerHTML = ar.map((ar, idx) => `
      <div class="p-4 bg-slate-50/50 rounded-xl border border-slate-200/60 flex flex-col justify-between text-xs gap-3">
        <div class="text-slate-600">
          <span class="font-bold text-indigo-700 text-[10px] bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded mr-1">R-ID: ${ar.rule.id}</span>
          IF AP is <strong class="text-slate-800">${ar.rule.ap}</strong> AND SS is <strong class="text-slate-800">${ar.rule.ss}</strong> AND SD is <strong class="text-slate-800">${ar.rule.sd}</strong> AND SH is <strong class="text-slate-800">${ar.rule.sh}</strong>
        </div>
        <div class="flex flex-wrap justify-between items-center bg-white p-2 rounded-lg text-[10.5px] font-mono border border-slate-200 gap-1">
          <span class="text-slate-500">Consequent: <strong class="text-indigo-600">${ar.rule.output}</strong></span>
          <span>α-predikat: <strong class="text-amber-700">${ar.alpha.toFixed(3)}</strong></span>
          <span>z-value: <strong class="text-emerald-700">${ar.z.toFixed(1)}</strong></span>
        </div>
      </div>`).join('');
  }
}

/* =========================================================
   12. DATASET STATS (Runs once)
   ========================================================= */

function renderDatasetStats() {
  const statAvgSleep = document.getElementById('stat-avg-sleep');
  if (!statAvgSleep) return;
  const total = DATASET.length;
  const avgSleep = (DATASET.reduce((s, d) => s + d.sleepDurationHours, 0) / total).toFixed(1);
  const avgStudy = (DATASET.reduce((s, d) => s + d.studyHours, 0) / total).toFixed(1);
  const avgPress = (DATASET.reduce((s, d) => s + d.academicPressure, 0) / total).toFixed(1);
  statAvgSleep.textContent = avgSleep + ' Jam';
  document.getElementById('stat-avg-study').textContent = avgStudy + ' Jam';
  document.getElementById('stat-avg-press').textContent = avgPress + ' / 5';
}

/* =========================================================
   13. MAIN UPDATE FUNCTION (called on every state change)
   ========================================================= */

async function updateAll() {
  // Kirim parameter ke Flask backend dan tunggu hasil inferensi
  try {
    const response = await fetch('/api/inferensi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ap: state.ap,
        ss: state.ss,
        sd: state.sd,
        sh: state.sh
      })
    });

    if (!response.ok) {
      console.error('API Error:', response.status, await response.text());
      return;
    }

    const result = await response.json();

    if (state.activeTab === 'kalkulator') updateKalkulator(result);
    if (state.activeTab === 'metodologi') updateMetodologi(result);
    if (state.activeTab === 'data') renderDataset();
  } catch (err) {
    console.error('Fetch /api/inferensi gagal:', err);
  }
}

/* =========================================================
   14. INIT
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (window.lucide) lucide.createIcons();

  // Render initial dataset stats
  renderDatasetStats();

  // Initial full render
  updateAll();

  // Initial dataset render (for when switching later)
  renderDataset();
});