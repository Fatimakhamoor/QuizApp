package com.quizapp.service;

import com.quizapp.dto.QuestionCreateRequest;
import com.quizapp.dto.QuestionDTO;
import com.quizapp.entity.Question;
import com.quizapp.entity.Quiz;
import com.quizapp.exception.ResourceNotFoundException;
import com.quizapp.repository.QuestionRepository;
import com.quizapp.repository.QuizRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QuestionService {

    private final QuestionRepository questionRepository;
    private final QuizRepository quizRepository;

    /** Admin view - includes the correct option so it can be edited/verified. */
    public List<QuestionDTO> getQuestionsForQuiz(Long quizId) {
        return questionRepository.findByQuizId(quizId).stream()
                .map(q -> QuestionDTO.builder()
                        .id(q.getId())
                        .questionText(q.getQuestionText())
                        .optionA(q.getOptionA())
                        .optionB(q.getOptionB())
                        .optionC(q.getOptionC())
                        .optionD(q.getOptionD())
                        .correctOption(q.getCorrectOption().name())
                        .build())
                .collect(Collectors.toList());
    }

    @Transactional
    public QuestionDTO addQuestion(Long quizId, QuestionCreateRequest request) {
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found with id: " + quizId));

        Question question = Question.builder()
                .quiz(quiz)
                .questionText(request.getQuestionText())
                .optionA(request.getOptionA())
                .optionB(request.getOptionB())
                .optionC(request.getOptionC())
                .optionD(request.getOptionD())
                .correctOption(Question.OptionLetter.valueOf(request.getCorrectOption()))
                .build();

        Question saved = questionRepository.save(question);

        return QuestionDTO.builder()
                .id(saved.getId())
                .questionText(saved.getQuestionText())
                .optionA(saved.getOptionA())
                .optionB(saved.getOptionB())
                .optionC(saved.getOptionC())
                .optionD(saved.getOptionD())
                .correctOption(saved.getCorrectOption().name())
                .build();
    }

    @Transactional
    public void deleteQuestion(Long questionId) {
        if (!questionRepository.existsById(questionId)) {
            throw new ResourceNotFoundException("Question not found with id: " + questionId);
        }
        questionRepository.deleteById(questionId);
    }
}
