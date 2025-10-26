let faqs = require('../data/faqs');
const Faq = require('../models/Faq');

const getNextFaqId = () => faqs.length > 0 ? Math.max(...faqs.map(f => f.id)) + 1 : 1;

class FaqRepository {
    findAll() {
        return faqs;
    }

    findById(id) {
        return faqs.find(f => f.id === id);
    }

    save(question, answer) {
        const newId = getNextFaqId();
        const newFaq = new Faq(newId, question, answer);
        faqs.push(newFaq);
        return newFaq;
    }

    update(id, updatedFields) {
        const faqIndex = faqs.findIndex(f => f.id === id);
        if (faqIndex === -1) return null;

        faqs[faqIndex] = {
            ...faqs[faqIndex],
            ...updatedFields,
            updatedAt: new Date().toISOString()
        };
        return faqs[faqIndex];
    }

    delete(id) {
        const initialLength = faqs.length;
        faqs = faqs.filter(f => f.id !== id);
        return faqs.length !== initialLength;
    }
}

module.exports = new FaqRepository();