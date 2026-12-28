import { Student } from "./student";

const student1 = new Student(
    101,
    "Azaad",
    "CSE",
    "azaad@example.com",
    95
);

const student2 = new Student(
    102,
    "Priya",
    "ECE",
    "priya@example.com",
    89
);

console.log("===== STUDENT 1 =====");
student1.displayDetails();

console.log("\n===== STUDENT 2 =====");
student2.displayDetails();