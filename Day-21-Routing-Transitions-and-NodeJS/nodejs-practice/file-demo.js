const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(
    __dirname,
    "data",
    "students.json"
);

const outputPath = path.join(
    __dirname,
    "data",
    "report.txt"
);

const data = fs.readFileSync(filePath, "utf8");

const students = JSON.parse(data);

console.log("Student Records:");

students.forEach(student => {
    console.log(
        student.studentId,
        student.studentName,
        student.department,
        student.marks
    );
});

fs.writeFileSync(
    outputPath,
    "Total Students: " + students.length
);

fs.appendFileSync(
    outputPath,
    "\nReport generated successfully."
);

console.log("Report created successfully.");

console.log(
    fs.readFileSync(outputPath, "utf8")
);