const {
    getStudent,
    calculateResult
} = require("./student");

const student = getStudent();

console.log("Student ID:", student.studentId);
console.log("Student Name:", student.studentName);
console.log("Department:", student.department);
console.log("Marks:", student.marks);
console.log("Result:", calculateResult(student.marks));