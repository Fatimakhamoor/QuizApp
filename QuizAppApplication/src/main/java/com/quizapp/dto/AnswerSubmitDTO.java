package com.quizapp.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class AnswerSubmitDTO {

    @NotNull
    private Long questionId;

    /** Nullable - a question can be left unanswered when the timer runs out. */
    @Pattern(regexp = "[ABCD]", message = "selectedOption must be one of A, B, C, D")
    private String selectedOption;
}
