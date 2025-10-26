const faqService = require('../services/faqService');

exports.getAllFaqs = (req, res) => {
    const { q } = req.query;

    if (q) {
        const results = faqService.searchFaqs(q);
        return res.status(200).json(results);
    }

    const faqs = faqService.getAllFaqs();
    res.status(200).json(faqs);
};

exports.getFaqById = (req, res) => {
    const id = parseInt(req.params.id);
    const faq = faqService.getFaqById(id);

    if (faq) {
        res.status(200).json(faq);
    } else {
        res.status(404).json({ message: 'FAQ không tìm thấy' });
    }
};

exports.createFaq = (req, res) => {
    const { question, answer } = req.body;

    try {
        const newFaq = faqService.createFaq(question, answer);
        res.status(201).json(newFaq);
    } catch (error) {
        if (error.message.startsWith('Validation Failed')) {
            res.status(400).json({ message: error.message });
        } else {
            res.status(500).json({ message: 'Lỗi server' });
        }
    }
};

exports.updateFaq = (req, res) => {
    const id = parseInt(req.params.id);
    const { question, answer } = req.body;

    try {
        const updatedFaq = faqService.updateFaq(id, question, answer);
        res.status(200).json(updatedFaq);
    } catch (error) {
        if (error.message.startsWith('Not Found')) {
            res.status(404).json({ message: 'FAQ không tìm thấy để cập nhật' });
        } else if (error.message.startsWith('Validation Failed')) {
            res.status(400).json({ message: error.message });
        } else {
            res.status(500).json({ message: 'Lỗi server' });
        }
    }
};

exports.deleteFaq = (req, res) => {
    const id = parseInt(req.params.id);

    try {
        faqService.deleteFaq(id);
        res.status(204).send();
    } catch (error) {
        if (error.message.startsWith('Not Found')) {
            res.status(404).json({ message: 'FAQ không tìm thấy để xóa' });
        } else {
            res.status(500).json({ message: 'Lỗi server' });
        }
    }
};