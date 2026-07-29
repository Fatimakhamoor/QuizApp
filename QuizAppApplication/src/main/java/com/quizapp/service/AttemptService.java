package com.quizapp.service;

import com.quizapp.dto.*;
import com.quizapp.entity.*;
import com.quizapp.exception.ResourceNotFoundException;
import com.quizapp.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AttemptService {

    private static final double PASS_THRESHOLD_PERCENT = 50.0;

    private final UserAttemptRepository userAttemptRepository;
    private final UserAnswerRepository userAnswerRepository;
    private final QuestionRepository questionRepository;
    private final QuizRepository quizRepository;
    private final UserRepository userRepository;

    @Transactional
    public ResultDTO submitQuiz(Long quizId, QuizSubmitRequest request, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found with id: " + quizId));

        List<Question> questions = questionRepository.findByQuizId(quizId);
        Map<Long, Question> questionById = questions.stream()
                .collect(Collectors.toMap(Question::getId, q -> q));

        // Build a lookup of what the user actually selected per question
        Map<Long, String> selectedByQuestionId = new HashMap<>();
        for (AnswerSubmitDTO answer : request.getAnswers()) {
            selectedByQuestionId.put(answer.getQuestionId(), answer.getSelectedOption());
        }

        int score = 0;
        List<AnswerReviewDTO> reviewList = new java.util.ArrayList<>();

        // Score is calculated server-side from the authoritative question set -
        // the client never has access to correct answers before this point.
        for (Question question : questions) {
            String selected = selectedByQuestionId.get(question.getId());
            boolean isCorrect = selected != null && selected.equalsIgnoreCase(question.getCorrectOption().name());
            if (isCorrect) {
                score++;
            }
            reviewList.add(AnswerReviewDTO.builder()
                    .questionId(question.getId())
                    .questionText(question.getQuestionText())
                    .optionA(question.getOptionA())
                    .optionB(question.getOptionB())
                    .optionC(question.getOptionC())
                    .optionD(question.getOptionD())
                    .correctOption(question.getCorrectOption().name())
                    .selectedOption(selected)
                    .correct(isCorrect)
                    .build());
        }

        UserAttempt attempt = UserAttempt.builder()
                .user(user)
                .quiz(quiz)
                .score(score)
                .totalQuestions(questions.size())
                .build();

        UserAttempt savedAttempt = userAttemptRepository.save(attempt);

        List<UserAnswer> answersToSave = request.getAnswers().stream()
                .filter(a -> questionById.containsKey(a.getQuestionId()))
                .map(a -> UserAnswer.builder()
                        .attempt(savedAttempt)
                        .question(questionById.get(a.getQuestionId()))
                        .selectedOption(a.getSelectedOption() != null
                                ? Question.OptionLetter.valueOf(a.getSelectedOption())
                                : null)
                        .build())
                .collect(Collectors.toList());

        userAnswerRepository.saveAll(answersToSave);

        double percentage = questions.isEmpty() ? 0.0 : (score * 100.0) / questions.size();

        return ResultDTO.builder()
                .attemptId(savedAttempt.getId())
                .quizTitle(quiz.getTitle())
                .score(score)
                .totalQuestions(questions.size())
                .percentage(Math.round(percentage * 100.0) / 100.0)
                .passed(percentage >= PASS_THRESHOLD_PERCENT)
                .completedAt(savedAttempt.getCompletedAt())
                .review(reviewList)
                .build();
    }

    public ResultDTO getAttemptResult(Long attemptId, String username) {
        UserAttempt attempt = userAttemptRepository.findById(attemptId)
                .orElseThrow(() -> new ResourceNotFoundException("Attempt not found with id: " + attemptId));

        if (!attempt.getUser().getUsername().equals(username)) {
            throw new org.springframework.security.access.AccessDeniedException("Not your attempt");
        }

        List<UserAnswer> answers = userAnswerRepository.findByAttemptId(attemptId);

        List<AnswerReviewDTO> review = answers.stream()
                .map(a -> {
                    Question q = a.getQuestion();
                    boolean isCorrect = a.getSelectedOption() != null
                            && a.getSelectedOption() == q.getCorrectOption();
                    return AnswerReviewDTO.builder()
                            .questionId(q.getId())
                            .questionText(q.getQuestionText())
                            .optionA(q.getOptionA())
                            .optionB(q.getOptionB())
                            .optionC(q.getOptionC())
                            .optionD(q.getOptionD())
                            .correctOption(q.getCorrectOption().name())
                            .selectedOption(a.getSelectedOption() != null ? a.getSelectedOption().name() : null)
                            .correct(isCorrect)
                            .build();
                })
                .collect(Collectors.toList());

        double percentage = attempt.getTotalQuestions() == 0 ? 0.0
                : (attempt.getScore() * 100.0) / attempt.getTotalQuestions();

        return ResultDTO.builder()
                .attemptId(attempt.getId())
                .quizTitle(attempt.getQuiz().getTitle())
                .score(attempt.getScore())
                .totalQuestions(attempt.getTotalQuestions())
                .percentage(Math.round(percentage * 100.0) / 100.0)
                .passed(percentage >= PASS_THRESHOLD_PERCENT)
                .completedAt(attempt.getCompletedAt())
                .review(review)
                .build();
    }

    public List<AttemptHistoryDTO> getUserHistory(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        return userAttemptRepository.findByUserIdOrderByCompletedAtDesc(user.getId()).stream()
                .map(attempt -> {
                    double percentage = attempt.getTotalQuestions() == 0 ? 0.0
                            : (attempt.getScore() * 100.0) / attempt.getTotalQuestions();
                    return AttemptHistoryDTO.builder()
                            .attemptId(attempt.getId())
                            .quizTitle(attempt.getQuiz().getTitle())
                            .score(attempt.getScore())
                            .totalQuestions(attempt.getTotalQuestions())
                            .percentage(Math.round(percentage * 100.0) / 100.0)
                            .passed(percentage >= PASS_THRESHOLD_PERCENT)
                            .completedAt(attempt.getCompletedAt())
                            .build();
                })
                .collect(Collectors.toList());
    }
}
