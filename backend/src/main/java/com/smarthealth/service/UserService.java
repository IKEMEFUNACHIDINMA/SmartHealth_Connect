package com.smarthealth.service;

import com.smarthealth.dto.RegisterRequest;
import com.smarthealth.model.User;
import com.smarthealth.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public User register(RegisterRequest request) {
        // Determine role based on email
        String role = request.getEmail().endsWith("@doctor.com") ? "ADMIN" : "USER";

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);
        user.setFullName(request.getFullName());
        user.setSpecialization(request.getSpecialization());
        user.setOnline(false);
        user.setCreatedAt(LocalDateTime.now());
        user.setLastSeen(LocalDateTime.now());

        return userRepository.save(user);
    }

    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public Optional<User> findById(String id) {
        return userRepository.findById(id);
    }

    public List<User> getDoctors() {
        return userRepository.findByRole("ADMIN");
    }

    public List<User> getPatients() {
        return userRepository.findByRole("USER");
    }

    public void updateOnlineStatus(String userId, boolean isOnline) {
        userRepository.findById(userId).ifPresent(user -> {
            user.setOnline(isOnline);
            user.setLastSeen(LocalDateTime.now());
            userRepository.save(user);
        });
    }

    public List<User> getOnlineUsers() {
        return userRepository.findByOnlineTrue();
    }
}

