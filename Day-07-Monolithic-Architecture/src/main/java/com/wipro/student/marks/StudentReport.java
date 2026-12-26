package com.wipro.student.marks;

import java.util.List;

// The combined report. It needs data from FOUR modules.
public record StudentReport(int studentId,
                            String studentName,
                            String departmentName,
                            List<CourseMark> courses,
                            double averageMarks) {
}