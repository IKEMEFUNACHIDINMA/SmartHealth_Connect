package com.smarthealth.controller;

import com.smarthealth.model.Appointment;
import com.smarthealth.repository.AppointmentRepository;
import com.smarthealth.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/video")
@CrossOrigin(origins = "http://localhost:3000")
public class VideoCallController {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private AuthService authService;

    @PostMapping("/create-room")
    public ResponseEntity<Map<String, String>> createVideoRoom(
            @RequestParam String patientId,
            @RequestParam String doctorId,
            @RequestHeader("Authorization") String token) {
        if (!authService.validateToken(token.replace("Bearer ", ""))) {
            return ResponseEntity.status(401).build();
        }

        String roomId = UUID.randomUUID().toString();

        Appointment appointment = new Appointment();
        appointment.setPatientId(patientId);
        appointment.setDoctorId(doctorId);
        appointment.setVideoCallRoomId(roomId);
        appointment.setStatus("ACTIVE");
        appointment.setScheduledTime(LocalDateTime.now());
        appointment.setCreatedAt(LocalDateTime.now());
        appointmentRepository.save(appointment);

        Map<String, String> response = new HashMap<>();
        response.put("roomId", roomId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/room/{roomId}")
    public ResponseEntity<Appointment> getRoomDetails(
            @PathVariable String roomId,
            @RequestHeader("Authorization") String token) {
        if (!authService.validateToken(token.replace("Bearer ", ""))) {
            return ResponseEntity.status(401).build();
        }

        return appointmentRepository.findById(roomId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

