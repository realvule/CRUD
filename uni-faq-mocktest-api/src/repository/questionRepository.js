let questions = require('../data/questions');
const Question = require('../models/Question');

const getNextQuestionId = () => questions.length > 0 ? Math.max(...questions.map(q => q.id)) + 1 : 101;

class QuestionRepository {
    findAll() {
        return questions;
    }

    findById(id) {
        return questions.find(q => q.id === id);
    }

    save(text, options, correctAnswerIndex) {
        const newId = getNextQuestionId();
        const newQuestion = new Question(newId, text, options, correctAnswerIndex);
        questions.push(newQuestion);
        return newQuestion;
    }

    update(id, updatedFields) {
        const questionIndex = questions.findIndex(q => q.id === id);
        if (questionIndex === -1) return null;

        questions[questionIndex] = {
            ...questions[questionIndex],
            ...updatedFields,
            updatedAt: new Date().toISOString()
        };
        return questions[questionIndex];
    }

    delete(id) {
        const initialLength = questions.length;
        questions = questions.filter(q => q.id !== id);
        return questions.length !== initialLength;
    }
}

module.exports = new QuestionRepository();