package com.vtu.studentcoursereg.controller;

import java.util.Arrays;
import java.util.List;

import org.bson.Document;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.mongodb.client.model.Filters;
import com.mongodb.client.model.UpdateOptions;
import com.mongodb.client.model.Updates;

@RestController
public class RegistrationController {

    private final MongoClient mongoClient;
    private final String databaseName;

    public RegistrationController(MongoClient mongoClient,
                                  @Value("${app.mongodb.database}") String databaseName) {
        this.mongoClient = mongoClient;
        this.databaseName = databaseName;
    }

    @GetMapping(value = "/register", produces = MediaType.TEXT_PLAIN_VALUE)
    public String getRegister() {
        return "GET WORKING";
    }

    @PostMapping(value = "/register", produces = MediaType.TEXT_PLAIN_VALUE)
    public String register(
            @RequestParam("usn") String usn,
            @RequestParam("name") String name,
            @RequestParam("branch") String branch,
            @RequestParam(value = "course_code") String[] courseCodes
    ) {
        MongoDatabase database = mongoClient.getDatabase(databaseName);
        MongoCollection<Document> studentCollection = database.getCollection("student");
        MongoCollection<Document> registrationCollection = database.getCollection("registration");

        studentCollection.updateOne(
                Filters.eq("usn", usn),
                Updates.combine(
                        Updates.set("name", name),
                        Updates.set("branch", branch)
                ),
                new UpdateOptions().upsert(true)
        );

        List<String> codes = Arrays.asList(courseCodes);
        for (String code : codes) {
            registrationCollection.updateOne(
                    Filters.and(
                            Filters.eq("usn", usn),
                            Filters.eq("course_code", code)
                    ),
                    Updates.combine(
                            Updates.set("usn", usn),
                            Updates.set("course_code", code)
                    ),
                    new UpdateOptions().upsert(true)
            );
        }

        return "Registration successful";
    }
}

