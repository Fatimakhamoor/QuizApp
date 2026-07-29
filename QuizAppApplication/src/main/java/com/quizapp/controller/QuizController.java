package com.quizapp.controller;

import com.quizapp.dto.QuizCreateRequest;
import com.quizapp.dto.QuizDetailDTO;
import com.quizapp.dto.QuizSummaryDTO;
import com.quizapp.service.QuizService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quizzes")
@RequiredArgsConstructor
public class QuizController {

    private final QuizService quizService;
    
    
    /** Dashboard grid - available quizzes for any authenticated user. */
    @GetMapping
    public ResponseEntity<List<QuizSummaryDTO>> getAllQuizzes() {
        return ResponseEntity.ok(quizService.getAllQuizzes());
    }

    /** Quiz Room - question payload without correct answers. */
    @GetMapping("/{id}")
    public ResponseEntity<QuizDetailDTO> getQuizById(@PathVariable Long id) {
        return ResponseEntity.ok(quizService.getQuizForAttempt(id));
    }

    /** Admin only - create a quiz with its full question set in one call. */
    @PostMapping
    public ResponseEntity<QuizSummaryDTO> createQuiz(@Valid @RequestBody QuizCreateRequest request,
                                                      Authentication authentication) {
        QuizSummaryDTO created = quizService.createQuiz(request, authentication.getName());
        return ResponseEntity.ok(created);
    }

    /** Admin only - remove a quiz and cascade its questions/attempts. */
    @DeleteMapping("/admin/{id}")
    public ResponseEntity<Void> deleteQuiz(@PathVariable Long id) {
        quizService.deleteQuiz(id);
        return ResponseEntity.noContent().build();
    }
}
