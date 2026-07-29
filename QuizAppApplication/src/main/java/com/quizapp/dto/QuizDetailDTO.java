package com.quizapp.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/** Full quiz payload sent when a user starts a quiz - correctOption is stripped from questions. */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuizDetailDTO {
    private Long id;
    private String title;
    private String description;
    private Integer timeLimit;
    private List<QuestionDTO> questions;
}
