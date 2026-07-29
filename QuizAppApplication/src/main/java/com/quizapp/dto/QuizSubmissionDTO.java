package com.quizapp.dto;

import lombok.Data;
import java.util.List;

@Data
public class QuizSubmissionDTO {
    private List<AnswerDTO> answers;

    @Data
    public static class AnswerDTO {
        private Long questionId;
        private String selectedOption; // "A", "B", "C", or "D"
    }
}