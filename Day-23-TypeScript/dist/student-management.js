"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const student_1 = require("./student");
const students = [
    new student_1.Student(101, "Rahul", "CSE", "rahul@example.com", 95),
    new student_1.Student(102, "Priya", "ECE", "priya@example.com", 89),
    new student_1.Student(103, "Arjun", "CSE", "arjun@example.com", 92),
    new student_1.Student(104, "Sneha", "IT", "sneha@example.com", 87),
    new student_1.Student(105, "Karthik", "CSE", "karthik@example.com", 96)
];
function displayStudents(records) {
    console.table(records.map(student => ({
        ID: student.studentId,
        Name: student.studentName,
        Department: student.department,
        Marks: student.marks,
        Grade: student.getGrade(),
        Result: student.getResult()
    })));
}
function addStudent(student) {
    const exists = students.some(record => record.studentId === student.studentId);
    if (exists) {
        console.log("Student ID already exists");
        return;
    }
    students.push(student);
    console.log("Student added successfully");
}
function searchStudent(id) {
    return students.find(student => student.studentId === id);
}
function filterByDepartment(department) {
    return students.filter(student => student.department.toLowerCase() ===
        department.toLowerCase());
}
function updateMarks(id, marks) {
    const student = searchStudent(id);
    if (!student) {
        console.log("Student not found");
        return;
    }
    if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
        console.log("Invalid marks");
        return;
    }
    student.marks = marks;
    console.log("Student marks updated successfully");
}
function deleteStudent(id) {
    const index = students.findIndex(student => student.studentId === id);
    if (index === -1) {
        console.log("Student not found");
        return;
    }
    students.splice(index, 1);
    console.log("Student deleted successfully");
}
function displayStatistics() {
    const total = students.length;
    const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
    const average = total > 0 ? totalMarks / total : 0;
    const passed = students.filter(student => student.getResult() === "PASS").length;
    console.log("Total Students:", total);
    console.log("Average Marks:", average.toFixed(2));
    console.log("Passed Students:", passed);
    console.log("Failed Students:", total - passed);
}
console.log("===== ALL STUDENTS =====");
displayStudents(students);
console.log("\n===== ADD STUDENT =====");
addStudent(new student_1.Student(106, "Azaad", "CSE", "azaad@example.com", 98));
displayStudents(students);
console.log("\n===== SEARCH STUDENT =====");
const found = searchStudent(106);
if (found) {
    found.displayDetails();
}
else {
    console.log("Student not found");
}
console.log("\n===== FILTER CSE STUDENTS =====");
displayStudents(filterByDepartment("CSE"));
console.log("\n===== UPDATE STUDENT =====");
updateMarks(106, 99);
displayStudents(students);
console.log("\n===== DELETE STUDENT =====");
deleteStudent(102);
displayStudents(students);
console.log("\n===== STUDENT STATISTICS =====");
displayStatistics();
