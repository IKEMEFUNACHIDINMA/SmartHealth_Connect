package com.smarthealth.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessageDto {
    private String id;
    private String senderId;
    private String receiverId;
    private String senderName;
    private String receiverName;
    private String content;
    private LocalDateTime timestamp;
    private boolean read;
}

