package com.burakdemirci.starter;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@EntityScan(basePackages = {"com.burakdemirci"})
@ComponentScan(basePackages = {"com.burakdemirci"})
@EnableJpaRepositories(basePackages = {"com.burakdemirci"})
@SpringBootApplication
public class FinalProjectStarter {

    public static void main(String[] args) {
        SpringApplication.run(FinalProjectStarter.class, args);
    }
}