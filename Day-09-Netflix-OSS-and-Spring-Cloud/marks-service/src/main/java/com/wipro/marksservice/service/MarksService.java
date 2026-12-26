package com.wipro.marksservice.service;

import com.wipro.marksservice.client.CourseClient;
import com.wipro.marksservice.client.StudentClient;
import com.wipro.marksservice.exception.ResourceNotFoundException;
import com.wipro.marksservice.model.Marks;
import com.wipro.marksservice.repository.MarksRepository;
import feign.FeignException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    @Autowired
    private MarksRepository marksRepository;

    @Autowired
    private StudentClient studentClient;

    @Autowired
    private CourseClient courseClient;

    // Check the student and the course in their own services before saving
    public Marks addMarks(Marks marks) {
        try {
            studentClient.getStudentById(marks.getStudentId());
        } catch (FeignException.NotFound e) {
            throw new ResourceNotFoundException("Student not found with id " + marks.getStudentId());
        }

        try {
            courseClient.getCourseById(marks.getCourseId());
        } catch (FeignException.NotFound e) {
            throw new ResourceNotFoundException("Course not found with id " + marks.getCourseId());
        }

        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public Marks getMarksById(int id) {
        return marksRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Marks not found with id " + id));
    }

    public List<Marks> getMarksByStudent(int studentId) {
        return marksRepository.findByStudentId(studentId);
    }

    public List<Marks> getMarksByCourse(int courseId) {
        return marksRepository.findByCourseId(courseId);
    }

    public void deleteMarks(int id) {
        marksRepository.delete(getMarksById(id));
    }
}