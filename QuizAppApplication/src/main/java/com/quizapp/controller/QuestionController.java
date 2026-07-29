package com.quizapp.controller;

import com.quizapp.dto.QuestionCreateRequest;
import com.quizapp.dto.QuestionDTO;
import com.quizapp.service.QuestionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
@RequiredArgsConstructor
public class QuestionController {

    private final QuestionService questionService;

    /** Admin view of a quiz's questions, including correct answers, for editing. */
    @GetMapping("/quiz/{quizId}")
    public ResponseEntity<List<QuestionDTO>> getQuestionsForQuiz(@PathVariable Long quizId) {
        return ResponseEntity.ok(questionService.getQuestionsForQuiz(quizId));
    }

    @PostMapping("/quiz/{quizId}")
    public ResponseEntity<QuestionDTO> addQuestion(@PathVariable Long quizId,
                                                    @Valid @RequestBody QuestionCreateRequest request) {
        return ResponseEntity.ok(questionService.addQuestion(quizId, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteQuestion(@PathVariable Long id) {
        questionService.deleteQuestion(id);
        return ResponseEntity.noContent().build();
    }
}
