let questions = require('../data/questions');
const Question = require('../models/Question');

const getNextQuestionId = () => questions.length > 0 ? Math.max(...questions.map(q => q.id)) + 1 : 101;

exports.getAllQuestions = (req, res) => {
    res.status(200).json(questions);
};

exports.getQuestionById = (req, res) => {
    const id = parseInt(req.params.id);
    const question = questions.find(q => q.id === id);

    if (question) {
        res.status(200).json(question);
    } else {
        res.status(404).json({ message: 'Câu hỏi không tìm thấy' });
    }
};

exports.createQuestion = (req, res) => {
    const { text, options, correctAnswerIndex } = req.body;

    if (!text || !Array.isArray(options) || options.length === 0 || correctAnswerIndex === undefined || correctAnswerIndex < 0 || correctAnswerIndex >= options.length) {
        return res.status(400).json({ message: 'Dữ liệu câu hỏi không hợp lệ (text, options, correctAnswerIndex là bắt buộc)' });
    }

    const newId = getNextQuestionId();
    const newQuestion = new Question(newId, text, options, correctAnswerIndex);

    questions.push(newQuestion);
    res.status(201).json(newQuestion);
};

exports.updateQuestion = (req, res) => {
    const id = parseInt(req.params.id);
    const { text, options, correctAnswerIndex } = req.body;
    let questionIndex = questions.findIndex(q => q.id === id);

    if (questionIndex === -1) {
        return res.status(404).json({ message: 'Câu hỏi không tìm thấy để cập nhật' });
    }

    if (!text || !Array.isArray(options) || options.length === 0 || correctAnswerIndex === undefined || correctAnswerIndex < 0 || correctAnswerIndex >= options.length) {
        return res.status(400).json({ message: 'Dữ liệu cập nhật câu hỏi không hợp lệ' });
    }

    questions[questionIndex] = {
        ...questions[questionIndex],
        text: text,
        options: options,
        correctAnswerIndex: correctAnswerIndex,
        updatedAt: new Date().toISOString()
    };

    res.status(200).json(questions[questionIndex]);
};

exports.deleteQuestion = (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = questions.length;

    questions = questions.filter(q => q.id !== id);

    if (questions.length === initialLength) {
        return res.status(404).json({ message: 'Câu hỏi không tìm thấy để xóa' });
    }

    res.status(204).send();
};