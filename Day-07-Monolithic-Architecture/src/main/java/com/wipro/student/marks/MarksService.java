package com.wipro.student.marks;

import com.wipro.student.course.CourseService;
import com.wipro.student.department.Department;
import com.wipro.student.department.DepartmentService;
import com.wipro.student.student.Student;
import com.wipro.student.student.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    @Autowired
    private MarksRepository marksRepository;

    // DEPENDENCIES: Marks module -> Student, Course and Department modules
    @Autowired
    private StudentService studentService;

    @Autowired
    private CourseService courseService;

    @Autowired
    private DepartmentService departmentService;

    public Marks addMarks(Marks marks) {
        // The student and the course must exist (plain Java method calls)
        studentService.getStudentById(marks.getStudentId());
        courseService.getCourseById(marks.getCourseId());
        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public List<Marks> getMarksByStudent(int studentId) {
        studentService.getStudentById(studentId);
        return marksRepository.findByStudentId(studentId);
    }

    // Combines data from 4 modules in ONE method. Easy in a monolith.
    public StudentReport getStudentReport(int studentId) {
        Student student = studentService.getStudentById(studentId);
        Department department = departmentService.getDepartmentById(student.getDepartmentId());

        List<CourseMark> courseMarks = marksRepository.findByStudentId(studentId).stream()
                .map(m -> new CourseMark(
                        courseService.getCourseById(m.getCourseId()).getCourseName(),
                        m.getMarksObtained()))
                .toList();

        double average = courseMarks.stream()
                .mapToDouble(CourseMark::marksObtained)
                .average()
                .orElse(0);

        return new StudentReport(student.getStudentId(), student.getStudentName(),
                department.getDeptName(), courseMarks, average);
    }
}