package com.quizapp.service;

import com.quizapp.dto.UserProfileDTO;
import com.quizapp.entity.User;
import com.quizapp.entity.UserAttempt;
import com.quizapp.exception.ResourceNotFoundException;
import com.quizapp.repository.UserAttemptRepository;
import com.quizapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final UserAttemptRepository userAttemptRepository;

    public UserProfileDTO getProfile(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        List<UserAttempt> attempts = userAttemptRepository.findByUserIdOrderByCompletedAtDesc(user.getId());

        double averageScore = attempts.isEmpty() ? 0.0 : attempts.stream()
                .mapToDouble(a -> a.getTotalQuestions() == 0 ? 0.0 : (a.getScore() * 100.0) / a.getTotalQuestions())
                .average()
                .orElse(0.0);

        return UserProfileDTO.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .role(user.getRole().name())
                .totalAttempts(attempts.size())
                .averageScore(Math.round(averageScore * 100.0) / 100.0)
                .build();
    }
}
