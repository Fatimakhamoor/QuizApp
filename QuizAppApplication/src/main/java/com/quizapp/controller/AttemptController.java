package com.quizapp.controller;

import com.quizapp.dto.AttemptHistoryDTO;
import com.quizapp.dto.QuizSubmitRequest;
import com.quizapp.dto.ResultDTO;
import com.quizapp.service.AttemptService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attempts")
@RequiredArgsConstructor
public class AttemptController {

    private final AttemptService attemptService;

    /** Submits answers for a quiz; score is calculated server-side. */
    @PostMapping("/quiz/{quizId}/submit")
    public ResponseEntity<ResultDTO> submitQuiz(@PathVariable Long quizId,
                                                 @Valid @RequestBody QuizSubmitRequest request,
                                                 Authentication authentication) {
        ResultDTO result = attemptService.submitQuiz(quizId, request, authentication.getName());
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{attemptId}")
    public ResponseEntity<ResultDTO> getAttemptResult(@PathVariable Long attemptId,
                                                       Authentication authentication) {
        return ResponseEntity.ok(attemptService.getAttemptResult(attemptId, authentication.getName()));
    }

    @GetMapping("/history")
    public ResponseEntity<List<AttemptHistoryDTO>> getHistory(Authentication authentication) {
        return ResponseEntity.ok(attemptService.getUserHistory(authentication.getName()));
    }
}
