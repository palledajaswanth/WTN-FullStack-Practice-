"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class StudentRecord {
    studentId;
    studentName;
    department;
    email;
    marks;
    constructor(student) {
        this.studentId = student.studentId;
        this.studentName = student.studentName;
        this.department = student.department;
        this.email = student.email;
        this.marks = student.marks;
    }
    getResult() {
        return this.marks >= 40 ? "PASS" : "FAIL";
    }
    displayDetails() {
        console.log("Student ID:", this.studentId);
        console.log("Student Name:", this.studentName);
        console.log("Department:", this.department);
        console.log("Email:", this.email);
        console.log("Marks:", this.marks);
        console.log("Result:", this.getResult());
    }
}
const studentData = {
    studentId: 105,
    studentName: "Arjun",
    department: "CSE",
    email: "arjun@example.com",
    marks: 92
};
const student = new StudentRecord(studentData);
console.log("===== INTERFACE IMPLEMENTATION =====");
student.displayDetails();
