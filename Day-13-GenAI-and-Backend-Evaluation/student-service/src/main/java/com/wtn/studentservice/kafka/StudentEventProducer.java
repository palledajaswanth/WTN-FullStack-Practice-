package com.wtn.studentservice.kafka;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import com.wtn.studentservice.entity.Student;

@Service
public class StudentEventProducer {

    @Autowired
    private KafkaTemplate<String, String> kafkaTemplate;

    public void sendStudentRegistrationEvent(Student student) {

        String message = "STUDENT_REGISTERED"
                + " | Student ID: " + student.getStudentId()
                + " | Name: " + student.getStudentName()
                + " | Department: " + student.getDepartment();

        kafkaTemplate.send(
                "student-events",
                String.valueOf(student.getStudentId()),
                message
        ).whenComplete((result, exception) -> {

            if (exception == null) {

                System.out.println(
                        "Kafka Event Published: " + message);

                System.out.println(
                        "Topic: "
                        + result.getRecordMetadata().topic());

                System.out.println(
                        "Partition: "
                        + result.getRecordMetadata().partition());

                System.out.println(
                        "Offset: "
                        + result.getRecordMetadata().offset());

            } else {

                System.err.println(
                        "Kafka Event Publishing Failed: "
                        + exception.getMessage());
            }
        });
    }
}