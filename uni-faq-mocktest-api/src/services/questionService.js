const questionRepository = require('../repository/questionRepository');

class QuestionService {
    scoreAnswer(questionId, submittedAnswerIndex) {
        const question = questionRepository.findById(questionId);

        if (!question) {
            throw new Error('Not Found: Question not found for scoring.');
        }
        if (submittedAnswerIndex === undefined || submittedAnswerIndex === null) {
            throw new Error('Validation Failed: Submitted answer index is required.');
        }

        const isCorrect = question.correctAnswerIndex === submittedAnswerIndex;
        return {
            questionId: questionId,
            submittedAnswer: submittedAnswerIndex,
            correctAnswer: question.correctAnswerIndex,
            isCorrect: isCorrect,
            score: isCorrect ? 1 : 0
        };
    }

    getAllQuestions() {
        return questionRepository.findAll();
    }

    getQuestionById(id) {
        return questionRepository.findById(id);
    }

    createQuestion(text, options, correctAnswerIndex) {
        if (!text || !Array.isArray(options) || options.length === 0 || correctAnswerIndex === undefined || correctAnswerIndex < 0 || correctAnswerIndex >= options.length) {
            throw new Error('Validation Failed: Invalid question data.');
        }
        return questionRepository.save(text, options, correctAnswerIndex);
    }

    updateQuestion(id, text, options, correctAnswerIndex) {
        const existingQuestion = questionRepository.findById(id);
        if (!existingQuestion) {
            throw new Error('Not Found: Question not found.');
        }
        if (!text || !Array.isArray(options) || options.length === 0 || correctAnswerIndex === undefined || correctAnswerIndex < 0 || correctAnswerIndex >= options.length) {
            throw new Error('Validation Failed: Invalid question data for update.');
        }

        return questionRepository.update(id, { text, options, correctAnswerIndex });
    }

    deleteQuestion(id) {
        const success = questionRepository.delete(id);
        if (!success) {
            throw new Error('Not Found: Question not found for deletion.');
        }
        return true;
    }
}

module.exports = new QuestionService();