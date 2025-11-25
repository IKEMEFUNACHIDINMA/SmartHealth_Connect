package com.smarthealth.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    @Id
    private String id;
    private String username;
    private String email;
    private String password;
    private String role; // "ADMIN" (Doctor) or "USER" (Patient)
    private String fullName;
    private String specialization; // For doctors
    private boolean online;
    private LocalDateTime lastSeen;
    private LocalDateTime createdAt;
}

