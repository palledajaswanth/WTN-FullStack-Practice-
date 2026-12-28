"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
class Student {
    studentId;
    studentName;
    department;
    email;
    marks;
    constructor(studentId, studentName, department, email, marks) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
    }
    getResult() {
        return this.marks >= 40 ? "PASS" : "FAIL";
    }
    getGrade() {
        if (this.marks >= 90) {
            return "A+";
        }
        else if (this.marks >= 80) {
            return "A";
        }
        else if (this.marks >= 70) {
            return "B";
        }
        else if (this.marks >= 60) {
            return "C";
        }
        else if (this.marks >= 40) {
            return "D";
        }
        else {
            return "F";
        }
    }
    displayDetails() {
        console.log("Student ID:", this.studentId);
        console.log("Student Name:", this.studentName);
        console.log("Department:", this.department);
        console.log("Email:", this.email);
        console.log("Marks:", this.marks);
        console.log("Grade:", this.getGrade());
        console.log("Result:", this.getResult());
    }
}
exports.Student = Student;
