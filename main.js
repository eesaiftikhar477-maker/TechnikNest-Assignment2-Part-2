// main.js
import {
    calculateAverage,
    getGrade,
    fetchStudentScores
} from "./grades.js";
async function showStudentResult() {
    try {
        const scores = await fetchStudentScores(101);
        const average = calculateAverage(scores);
        const grade = getGrade(average);
        console.log(`Student 101 — Average: ${average.toFixed(1)} — Grade: ${grade}`);
    }
    catch (error) {
        console.log("Something went wrong.");
        console.log(error.message);
    }
}
showStudentResult();
