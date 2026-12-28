import { Student } from "./student";

class ScholarshipStudent extends Student {
    scholarshipAmount: number;

    constructor(
        studentId: number,
        studentName: string,
        department: string,
        email: string,
        marks: number,
        scholarshipAmount: number
    ) {
        super(
            studentId,
            studentName,
            department,
            email,
            marks
        );

        this.scholarshipAmount = scholarshipAmount;
    }

    isEligible(): boolean {
        return this.marks >= 90;
    }

    override displayDetails(): void {
        super.displayDetails();

        console.log(
            "Scholarship Eligibility:",
            this.isEligible() ? "Eligible" : "Not Eligible"
        );

        console.log(
            "Scholarship Amount:",
            this.isEligible() ? this.scholarshipAmount : 0
        );
    }
}

const student1 = new ScholarshipStudent(
    103,
    "Rahul",
    "CSE",
    "rahul@example.com",
    96,
    25000
);

const student2 = new ScholarshipStudent(
    104,
    "Sneha",
    "IT",
    "sneha@example.com",
    85,
    25000
);

console.log("===== SCHOLARSHIP STUDENT 1 =====");
student1.displayDetails();

console.log("\n===== SCHOLARSHIP STUDENT 2 =====");
student2.displayDetails();