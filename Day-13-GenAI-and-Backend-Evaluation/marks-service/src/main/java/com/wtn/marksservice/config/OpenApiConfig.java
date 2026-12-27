package com.wtn.marksservice.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI marksOpenAPI() {

        return new OpenAPI()
                .info(new Info()
                        .title("Marks Service API")
                        .version("1.0")
                        .description("Marks Management REST APIs"));
    }
}