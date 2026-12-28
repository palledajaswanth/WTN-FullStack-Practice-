export {};

interface StudentInfo {
    studentId: number;
    studentName: string;
    department: string;
    email: string;
    marks: number;
    phone?: string;
}

interface StudentOperations {
    displayDetails(): void;
    getResult(): string;
}

class StudentRecord implements StudentInfo, StudentOperations {
    studentId: number;
    studentName: string;
    department: string;
    email: string;
    marks: number;

    constructor(student: StudentInfo) {
        this.studentId = student.studentId;
        this.studentName = student.studentName;
        this.department = student.department;
        this.email = student.email;
        this.marks = student.marks;
    }

    getResult(): string {
        return this.marks >= 40 ? "PASS" : "FAIL";
    }

    displayDetails(): void {
        console.log("Student ID:", this.studentId);
        console.log("Student Name:", this.studentName);
        console.log("Department:", this.department);
        console.log("Email:", this.email);
        console.log("Marks:", this.marks);
        console.log("Result:", this.getResult());
    }
}

const studentData: StudentInfo = {
    studentId: 105,
    studentName: "Arjun",
    department: "CSE",
    email: "arjun@example.com",
    marks: 92
};

const student = new StudentRecord(studentData);

console.log("===== INTERFACE IMPLEMENTATION =====");

student.displayDetails();