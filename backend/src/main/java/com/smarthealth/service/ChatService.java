package com.smarthealth.service;

import com.smarthealth.dto.ChatMessageDto;
import com.smarthealth.model.ChatMessage;
import com.smarthealth.model.User;
import com.smarthealth.repository.ChatMessageRepository;
import com.smarthealth.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ChatService {
    @Autowired
    private ChatMessageRepository chatMessageRepository;

    @Autowired
    private UserRepository userRepository;

    public ChatMessage saveMessage(String senderId, String receiverId, String content) {
        ChatMessage message = new ChatMessage();
        message.setSenderId(senderId);
        message.setReceiverId(receiverId);
        message.setContent(content);
        message.setTimestamp(LocalDateTime.now());
        message.setRead(false);
        return chatMessageRepository.save(message);
    }

    public List<ChatMessageDto> getChatHistory(String userId1, String userId2) {
        List<ChatMessage> messages = chatMessageRepository
                .findBySenderIdAndReceiverIdOrSenderIdAndReceiverIdOrderByTimestampAsc(
                        userId1, userId2, userId2, userId1);

        return messages.stream().map(msg -> {
            ChatMessageDto dto = new ChatMessageDto();
            dto.setId(msg.getId());
            dto.setSenderId(msg.getSenderId());
            dto.setReceiverId(msg.getReceiverId());
            dto.setContent(msg.getContent());
            dto.setTimestamp(msg.getTimestamp());
            dto.setRead(msg.isRead());

            User sender = userRepository.findById(msg.getSenderId()).orElse(null);
            User receiver = userRepository.findById(msg.getReceiverId()).orElse(null);

            if (sender != null) dto.setSenderName(sender.getFullName());
            if (receiver != null) dto.setReceiverName(receiver.getFullName());

            return dto;
        }).collect(Collectors.toList());
    }
}

