export default function validateStudent(student) {
    const errors = {};

    if (!student.studentName.trim()) {
        errors.studentName = "Student name is required";
    }

    if (!student.rollNumber.trim()) {
        errors.rollNumber = "Roll number is required";
    } else if (
        !/^[0-9]{3,15}$/.test(student.rollNumber.trim())
    ) {
        errors.rollNumber =
            "Roll number must contain 3 to 15 digits";
    }

    if (!student.email.trim()) {
        errors.email = "Email is required";
    } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            student.email.trim()
        )
    ) {
        errors.email = "Enter a valid email address";
    }

    if (!student.department) {
        errors.department = "Select a department";
    }

    if (!student.gender) {
        errors.gender = "Select gender";
    }

    return errors;
}