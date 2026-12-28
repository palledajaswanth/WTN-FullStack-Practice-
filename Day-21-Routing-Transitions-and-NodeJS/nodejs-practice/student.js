function getStudent() {
    return {
        studentId: 101,
        studentName: "Rahul",
        department: "CSE",
        marks: 95
    };
}

function calculateResult(marks) {
    return marks >= 40 ? "PASS" : "FAIL";
}

module.exports = {
    getStudent,
    calculateResult
};