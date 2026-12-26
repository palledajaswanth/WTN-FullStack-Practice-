package com.wipro.student.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

// Exercise 3: the title and description shown at the top of the Swagger page
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI studentOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Student Management API")
                        .version("1.0")
                        .description("REST API to add, view, update and delete students.")
                        .contact(new Contact()
                                .name("PALLEDA JASWANTH")                 // CHANGE to your name
                                .email("jaswanthjashu043@gmail.com")));  // CHANGE to your email
    }
}