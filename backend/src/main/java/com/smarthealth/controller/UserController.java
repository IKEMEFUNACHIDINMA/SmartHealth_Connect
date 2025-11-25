package com.smarthealth.controller;

import com.smarthealth.model.User;
import com.smarthealth.service.AuthService;
import com.smarthealth.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private AuthService authService;

    @GetMapping("/doctors")
    public ResponseEntity<List<User>> getDoctors(@RequestHeader("Authorization") String token) {
        if (!authService.validateToken(token.replace("Bearer ", ""))) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(userService.getDoctors());
    }

    @GetMapping("/patients")
    public ResponseEntity<List<User>> getPatients(@RequestHeader("Authorization") String token) {
        if (!authService.validateToken(token.replace("Bearer ", ""))) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(userService.getPatients());
    }

    @GetMapping("/online")
    public ResponseEntity<List<User>> getOnlineUsers(@RequestHeader("Authorization") String token) {
        if (!authService.validateToken(token.replace("Bearer ", ""))) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(userService.getOnlineUsers());
    }

    @PostMapping("/{userId}/online")
    public ResponseEntity<?> updateOnlineStatus(
            @PathVariable String userId,
            @RequestParam boolean isOnline,
            @RequestHeader("Authorization") String token) {
        if (!authService.validateToken(token.replace("Bearer ", ""))) {
            return ResponseEntity.status(401).build();
        }
        userService.updateOnlineStatus(userId, isOnline);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/me")
    public ResponseEntity<User> getCurrentUser(@RequestHeader("Authorization") String token) {
        String cleanToken = token.replace("Bearer ", "");
        if (!authService.validateToken(cleanToken)) {
            return ResponseEntity.status(401).build();
        }
        String userId = authService.getUserIdFromToken(cleanToken);
        return userService.findById(userId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

