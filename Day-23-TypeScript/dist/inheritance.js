"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const student_1 = require("./student");
class ScholarshipStudent extends student_1.Student {
    scholarshipAmount;
    constructor(studentId, studentName, department, email, marks, scholarshipAmount) {
        super(studentId, studentName, department, email, marks);
        this.scholarshipAmount = scholarshipAmount;
    }
    isEligible() {
        return this.marks >= 90;
    }
    displayDetails() {
        super.displayDetails();
        console.log("Scholarship Eligibility:", this.isEligible() ? "Eligible" : "Not Eligible");
        console.log("Scholarship Amount:", this.isEligible() ? this.scholarshipAmount : 0);
    }
}
const student1 = new ScholarshipStudent(103, "Rahul", "CSE", "rahul@example.com", 96, 25000);
const student2 = new ScholarshipStudent(104, "Sneha", "IT", "sneha@example.com", 85, 25000);
console.log("===== SCHOLARSHIP STUDENT 1 =====");
student1.displayDetails();
console.log("\n===== SCHOLARSHIP STUDENT 2 =====");
student2.displayDetails();
