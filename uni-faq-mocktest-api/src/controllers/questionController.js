const questionService = require('../services/questionService');

exports.getAllQuestions = (req, res) => {
    res.status(200).json(questionService.getAllQuestions());
};

exports.getQuestionById = (req, res) => {
    const id = parseInt(req.params.id);
    const question = questionService.getQuestionById(id);

    if (question) {
        res.status(200).json(question);
    } else {
        res.status(404).json({ message: 'Câu hỏi không tìm thấy' });
    }
};

// HÀM MỚI: Xử lý việc chấm điểm
exports.scoreQuestion = (req, res) => {
    const questionId = parseInt(req.params.id);
    const { submittedAnswerIndex } = req.body;

    try {
        const result = questionService.scoreAnswer(questionId, submittedAnswerIndex);
        res.status(200).json(result);
    } catch (error) {
        if (error.message.startsWith('Not Found')) {
            res.status(404).json({ message: 'Câu hỏi không tìm thấy để chấm điểm' });
        } else if (error.message.startsWith('Validation Failed')) {
            res.status(400).json({ message: error.message });
        } else {
            res.status(500).json({ message: 'Lỗi server' });
        }
    }
};

exports.createQuestion = (req, res) => {
    const { text, options, correctAnswerIndex } = req.body;

    try {
        const newQuestion = questionService.createQuestion(text, options, correctAnswerIndex);
        res.status(201).json(newQuestion);
    } catch (error) {
        if (error.message.startsWith('Validation Failed')) {
            res.status(400).json({ message: error.message });
        } else {
            res.status(500).json({ message: 'Lỗi server' });
        }
    }
};

exports.updateQuestion = (req, res) => {
    const id = parseInt(req.params.id);
    const { text, options, correctAnswerIndex } = req.body;

    try {
        const updatedQuestion = questionService.updateQuestion(id, text, options, correctAnswerIndex);
        res.status(200).json(updatedQuestion);
    } catch (error) {
        if (error.message.startsWith('Not Found')) {
            res.status(404).json({ message: 'Câu hỏi không tìm thấy để cập nhật' });
        } else if (error.message.startsWith('Validation Failed')) {
            res.status(400).json({ message: error.message });
        } else {
            res.status(500).json({ message: 'Lỗi server' });
        }
    }
};

exports.deleteQuestion = (req, res) => {
    const id = parseInt(req.params.id);

    try {
        questionService.deleteQuestion(id);
        res.status(204).send();
    } catch (error) {
        if (error.message.startsWith('Not Found')) {
            res.status(404).json({ message: 'Câu hỏi không tìm thấy để xóa' });
        } else {
            res.status(500).json({ message: 'Lỗi server' });
        }
    }
};