package com.quizapp.repository;

import com.quizapp.entity.UserAttempt;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserAttemptRepository extends JpaRepository<UserAttempt, Long> {
    List<UserAttempt> findByUserIdOrderByCompletedAtDesc(Long userId);
    long countByUserId(Long userId);
}
