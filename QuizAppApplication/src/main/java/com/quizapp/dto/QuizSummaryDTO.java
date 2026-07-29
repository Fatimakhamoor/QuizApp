package com.quizapp.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** Used on the dashboard grid - lightweight, no question payload. */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuizSummaryDTO {
    private Long id;
    private String title;
    private String description;
    private Integer timeLimit;
    private Integer questionCount;
}
