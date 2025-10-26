let questions = require('../data/questions');
const Question = require('../models/Question');

const getNextQuestionId = () => questions.length > 0 ? Math.max(...questions.map(q => q.id)) + 1 : 101;

class QuestionService {
    getAllQuestions() {
        return questions;
    }

    getQuestionById(id) {
        return questions.find(q => q.id === id);
    }

    createQuestion(text, options, correctAnswerIndex) {
        if (!text || !Array.isArray(options) || options.length === 0 || correctAnswerIndex === undefined || correctAnswerIndex < 0 || correctAnswerIndex >= options.length) {
            throw new Error('Validation Failed: Invalid question data.');
        }

        const newId = getNextQuestionId();
        const newQuestion = new Question(newId, text, options, correctAnswerIndex);

        questions.push(newQuestion);
        return newQuestion;
    }

    updateQuestion(id, text, options, correctAnswerIndex) {
        const questionIndex = questions.findIndex(q => q.id === id);

        if (questionIndex === -1) {
            throw new Error('Not Found: Question not found.');
        }
        if (!text || !Array.isArray(options) || options.length === 0 || correctAnswerIndex === undefined || correctAnswerIndex < 0 || correctAnswerIndex >= options.length) {
            throw new Error('Validation Failed: Invalid question data for update.');
        }

        questions[questionIndex] = {
            ...questions[questionIndex],
            text: text,
            options: options,
            correctAnswerIndex: correctAnswerIndex,
            updatedAt: new Date().toISOString()
        };

        return questions[questionIndex];
    }

    deleteQuestion(id) {
        const initialLength = questions.length;
        questions = questions.filter(q => q.id !== id);

        if (questions.length === initialLength) {
            throw new Error('Not Found: Question not found for deletion.');
        }
        return true;
    }
}

module.exports = new QuestionService();