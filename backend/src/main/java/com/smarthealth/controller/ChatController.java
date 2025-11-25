package com.smarthealth.controller;

import com.smarthealth.dto.ChatMessageDto;
import com.smarthealth.model.ChatMessage;
import com.smarthealth.service.AuthService;
import com.smarthealth.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "http://localhost:3000")
public class ChatController {

    @Autowired
    private ChatService chatService;

    @Autowired
    private AuthService authService;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @GetMapping("/history")
    public ResponseEntity<List<ChatMessageDto>> getChatHistory(
            @RequestParam String userId1,
            @RequestParam String userId2,
            @RequestHeader("Authorization") String token) {
        if (!authService.validateToken(token.replace("Bearer ", ""))) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(chatService.getChatHistory(userId1, userId2));
    }

    @MessageMapping("/chat.send")
    @SendTo("/topic/public")
    public ChatMessage sendMessage(@Payload Map<String, String> message) {
        ChatMessage savedMessage = chatService.saveMessage(
                message.get("senderId"),
                message.get("receiverId"),
                message.get("content")
        );

        // Send to specific user
        messagingTemplate.convertAndSend("/queue/messages/" + message.get("receiverId"), savedMessage);
        messagingTemplate.convertAndSend("/queue/messages/" + message.get("senderId"), savedMessage);

        return savedMessage;
    }
}

