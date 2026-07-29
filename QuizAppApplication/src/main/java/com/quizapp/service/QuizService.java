package com.quizapp.service;

import com.quizapp.dto.*;
import com.quizapp.entity.Question;
import com.quizapp.entity.Quiz;
import com.quizapp.entity.User;
import com.quizapp.exception.ResourceNotFoundException;
import com.quizapp.repository.QuestionRepository;
import com.quizapp.repository.QuizRepository;
import com.quizapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;
    private final UserRepository userRepository;

    public List<QuizSummaryDTO> getAllQuizzes() {
        return quizRepository.findAllOrderByCreatedAtDesc().stream()
                .map(quiz -> QuizSummaryDTO.builder()
                        .id(quiz.getId())
                        .title(quiz.getTitle())
                        .description(quiz.getDescription())
                        .timeLimit(quiz.getTimeLimit())
                        .questionCount(questionRepository.countByQuizId(quiz.getId()))
                        .build())
                .collect(Collectors.toList());
    }

    /** Quiz payload for taking the quiz - correctOption is intentionally omitted. */
    public QuizDetailDTO getQuizForAttempt(Long quizId) {
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found with id: " + quizId));

        List<QuestionDTO> questions = questionRepository.findByQuizId(quizId).stream()
                .map(q -> QuestionDTO.builder()
                        .id(q.getId())
                        .questionText(q.getQuestionText())
                        .optionA(q.getOptionA())
                        .optionB(q.getOptionB())
                        .optionC(q.getOptionC())
                        .optionD(q.getOptionD())
                        .correctOption(null) // never leak the answer before submission
                        .build())
                .collect(Collectors.toList());

        return QuizDetailDTO.builder()
                .id(quiz.getId())
                .title(quiz.getTitle())
                .description(quiz.getDescription())
                .timeLimit(quiz.getTimeLimit())
                .questions(questions)
                .build();
    }

    @Transactional
    public QuizSummaryDTO createQuiz(QuizCreateRequest request, String adminUsername) {
        User admin = userRepository.findByUsername(adminUsername)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + adminUsername));

        Quiz quiz = Quiz.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .timeLimit(request.getTimeLimit())
                .createdBy(admin)
                .build();

        Quiz savedQuiz = quizRepository.save(quiz);

        List<Question> questions = request.getQuestions().stream()
                .map(q -> Question.builder()
                        .quiz(savedQuiz)
                        .questionText(q.getQuestionText())
                        .optionA(q.getOptionA())
                        .optionB(q.getOptionB())
                        .optionC(q.getOptionC())
                        .optionD(q.getOptionD())
                        .correctOption(Question.OptionLetter.valueOf(q.getCorrectOption()))
                        .build())
                .collect(Collectors.toList());

        questionRepository.saveAll(questions);

        return QuizSummaryDTO.builder()
                .id(savedQuiz.getId())
                .title(savedQuiz.getTitle())
                .description(savedQuiz.getDescription())
                .timeLimit(savedQuiz.getTimeLimit())
                .questionCount(questions.size())
                .build();
    }

    @Transactional
    public void deleteQuiz(Long quizId) {
        if (!quizRepository.existsById(quizId)) {
            throw new ResourceNotFoundException("Quiz not found with id: " + quizId);
        }
        quizRepository.deleteById(quizId);
    }
}
