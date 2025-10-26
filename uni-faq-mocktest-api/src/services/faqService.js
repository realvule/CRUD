let faqs = require('../data/faqs');
const Faq = require('../models/Faq');

const getNextFaqId = () => faqs.length > 0 ? Math.max(...faqs.map(f => f.id)) + 1 : 1;

class FaqService {
    getAllFaqs() {
        return faqs;
    }

    getFaqById(id) {
        return faqs.find(f => f.id === id);
    }

    createFaq(question, answer) {
        if (!question || !answer) {
            throw new Error('Validation Failed: Question and answer are required.');
        }
        const newId = getNextFaqId();
        const newFaq = new Faq(newId, question, answer);
        faqs.push(newFaq);
        return newFaq;
    }

    updateFaq(id, question, answer) {
        const faqIndex = faqs.findIndex(f => f.id === id);

        if (faqIndex === -1) {
            throw new Error('Not Found: FAQ not found.');
        }
        if (!question || !answer) {
            throw new Error('Validation Failed: Question and answer are required for update.');
        }

        faqs[faqIndex] = {
            ...faqs[faqIndex],
            question: question,
            answer: answer,
            updatedAt: new Date().toISOString()
        };
        return faqs[faqIndex];
    }

    deleteFaq(id) {
        const initialLength = faqs.length;
        faqs = faqs.filter(f => f.id !== id);

        if (faqs.length === initialLength) {
            throw new Error('Not Found: FAQ not found for deletion.');
        }
        return true;
    }
}

module.exports = new FaqService();