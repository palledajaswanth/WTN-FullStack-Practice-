"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let studentId = 101;
let studentName = "Azaad";
let department = "CSE";
let isRegistered = true;
console.log("===== STUDENT INFORMATION =====");
console.log("Student ID:", studentId);
console.log("Student Name:", studentName);
console.log("Department:", department);
console.log("Registered:", isRegistered);
const university = "KL University";
console.log("University:", university);
let subjects = [
    "Java",
    "Database Management",
    "Web Development"
];
let marks = [95, 89, 96];
let student = [
    101,
    "Azaad",
    "CSE"
];
console.log("\n===== ARRAYS =====");
console.log("Subjects:", subjects);
console.log("Marks:", marks);
console.log("Student Tuple:", student);
function calculateTotal(values) {
    let total = 0;
    for (let value of values) {
        total += value;
    }
    return total;
}
function calculateAverage(values) {
    return calculateTotal(values) / values.length;
}
function getGrade(average) {
    if (average >= 90) {
        return "A+";
    }
    else if (average >= 80) {
        return "A";
    }
    else if (average >= 70) {
        return "B";
    }
    else if (average >= 60) {
        return "C";
    }
    else if (average >= 40) {
        return "D";
    }
    else {
        return "F";
    }
}
console.log("\n===== SUBJECT DETAILS =====");
for (let i = 0; i < subjects.length; i++) {
    console.log(subjects[i] + ": " + marks[i]);
}
let total = calculateTotal(marks);
let average = calculateAverage(marks);
console.log("\n===== STUDENT RESULT =====");
console.log("Total:", total);
console.log("Average:", average.toFixed(2));
console.log("Grade:", getGrade(average));
if (marks.every(mark => mark >= 40)) {
    console.log("Result: PASS");
}
else {
    console.log("Result: FAIL");
}
console.log("\n===== WHILE LOOP =====");
let count = 1;
while (count <= 5) {
    console.log(count);
    count++;
}
let testMarks = 90;
