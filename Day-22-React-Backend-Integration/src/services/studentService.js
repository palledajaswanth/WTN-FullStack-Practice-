import { apiRequest } from "./api";

export function getStudents(signal) {
    return apiRequest("/students", { signal });
}

export function getStudentById(id, signal) {
    return apiRequest(`/students/${id}`, { signal });
}

export function addStudent(student) {
    return apiRequest("/students", {
        method: "POST",
        body: JSON.stringify(student)
    });
}

export function updateStudent(id, student) {
    return apiRequest(`/students/${id}`, {
        method: "PUT",
        body: JSON.stringify(student)
    });
}

export function deleteStudent(id) {
    return apiRequest(`/students/${id}`, {
        method: "DELETE"
    });
}