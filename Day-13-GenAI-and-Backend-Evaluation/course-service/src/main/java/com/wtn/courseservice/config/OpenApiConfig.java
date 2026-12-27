package com.wtn.courseservice.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI courseOpenAPI() {

        return new OpenAPI()
                .info(new Info()
                        .title("Course Service API")
                        .version("1.0")
                        .description("Course Management REST APIs"));
    }
}