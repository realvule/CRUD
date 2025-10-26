let faqs = require('../data/faqs');
const Faq = require('../models/Faq');

const getNextFaqId = () => faqs.length > 0 ? Math.max(...faqs.map(f => f.id)) + 1 : 1;

exports.getAllFaqs = (req, res) => {
    res.status(200).json(faqs);
};

exports.getFaqById = (req, res) => {
    const id = parseInt(req.params.id);
    const faq = faqs.find(f => f.id === id);

    if (faq) {
        res.status(200).json(faq);
    } else {
        res.status(404).json({ message: 'FAQ không tìm thấy' });
    }
};

exports.createFaq = (req, res) => {
    const { question, answer } = req.body;

    if (!question || !answer) {
        return res.status(400).json({ message: 'Vui lòng cung cấp đầy đủ câu hỏi và câu trả lời' });
    }

    const newId = getNextFaqId();
    const newFaq = new Faq(newId, question, answer);

    faqs.push(newFaq);
    res.status(201).json(newFaq);
};

exports.updateFaq = (req, res) => {
    const id = parseInt(req.params.id);
    const { question, answer } = req.body;
    let faqIndex = faqs.findIndex(f => f.id === id);

    if (faqIndex === -1) {
        return res.status(404).json({ message: 'FAQ không tìm thấy để cập nhật' });
    }

    if (!question || !answer) {
        return res.status(400).json({ message: 'Vui lòng cung cấp đầy đủ câu hỏi và câu trả lời' });
    }

    faqs[faqIndex] = {
        ...faqs[faqIndex],
        question: question,
        answer: answer,
        updatedAt: new Date().toISOString()
    };

    res.status(200).json(faqs[faqIndex]);
};

exports.deleteFaq = (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = faqs.length;

    faqs = faqs.filter(f => f.id !== id);

    if (faqs.length === initialLength) {
        return res.status(404).json({ message: 'FAQ không tìm thấy để xóa' });
    }

    res.status(204).send();
};