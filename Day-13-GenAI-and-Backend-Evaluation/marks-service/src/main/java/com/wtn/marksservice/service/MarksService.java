package com.wtn.marksservice.service;

import java.util.List;
import java.util.Map;
import java.util.LinkedHashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.wtn.marksservice.entity.Marks;
import com.wtn.marksservice.repository.MarksRepository;
import com.wtn.marksservice.client.StudentClient;
import com.wtn.marksservice.client.CourseClient;
import com.wtn.marksservice.dto.StudentDTO;
import com.wtn.marksservice.dto.CourseDTO;

import feign.FeignException;

@Service
public class MarksService {

    @Autowired
    private MarksRepository repository;

    @Autowired
    private StudentClient studentClient;

    @Autowired
    private CourseClient courseClient;

    public Marks addMarks(Marks marks) {

        fetchStudent(marks.getStudentId());
        fetchCourse(marks.getCourseId());

        marks.setMarksId(0);

        return repository.save(marks);
    }

    private StudentDTO fetchStudent(int id) {

        try {
            return studentClient.getStudentById(id);
        }
        catch (FeignException.NotFound e) {
            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Student not found with ID: " + id);
        }
        catch (FeignException e) {
            throw new ResponseStatusException(
                HttpStatus.SERVICE_UNAVAILABLE,
                "Student Service unavailable");
        }
    }

    private CourseDTO fetchCourse(int id) {

        try {
            return courseClient.getCourseById(id);
        }
        catch (FeignException.NotFound e) {
            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Course not found with ID: " + id);
        }
        catch (FeignException e) {
            throw new ResponseStatusException(
                HttpStatus.SERVICE_UNAVAILABLE,
                "Course Service unavailable");
        }
    }

    public List<Marks> getAllMarks() {
        return repository.findAll();
    }

    public Marks getMarksById(int id) {

        return repository.findById(id).orElseThrow(
            () -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Marks not found"));
    }

    public List<Marks> getMarksByStudent(int studentId) {
        return repository.findByStudentId(studentId);
    }

    public List<Marks> getMarksByCourse(int courseId) {
        return repository.findByCourseId(courseId);
    }

    public Marks updateMarks(int id, Marks marks) {

        Marks existing = getMarksById(id);

        existing.setMarksObtained(
            marks.getMarksObtained());

        return repository.save(existing);
    }

    public String deleteMarks(int id) {

        repository.delete(getMarksById(id));

        return "Marks deleted successfully";
    }

    public Map<String, Object> getCompleteDetails(int id) {

        Marks marks = getMarksById(id);

        StudentDTO student =
            fetchStudent(marks.getStudentId());

        CourseDTO course =
            fetchCourse(marks.getCourseId());

        Map<String, Object> details =
            new LinkedHashMap<>();

        details.put("marksId", marks.getMarksId());
        details.put("student", student);
        details.put("course", course);
        details.put("marksObtained",
                    marks.getMarksObtained());

        return details;
    }
}