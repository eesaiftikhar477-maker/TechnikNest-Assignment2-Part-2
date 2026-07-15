// Calculate average of scores
export function calculateAverage(scores) {
    const total = scores.reduce((sum, score) => sum + score, 0);
    return total / scores.length;
}
// Return grade based on average
export function getGrade(average) {
    if (average >= 80) {
        return "A";
    }
    else if (average >= 60) {
        return "B";
    }
    else if (average >= 50) {
        return "C";
    }
    else {
        return "F";
    }
}
// Simulate API call
export async function fetchStudentScores(studentId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([70, 75, 80, 73]);
        }, 1000);
    });
}