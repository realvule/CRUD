const faqRepository = require('../repository/faqRepository');

class FaqService {
    searchFaqs(query) {
        const allFaqs = faqRepository.findAll();
        if (!query) return allFaqs;
        const lowerCaseQuery = query.toLowerCase();

        return allFaqs.filter(f =>
            f.question.toLowerCase().includes(lowerCaseQuery) ||
            f.answer.toLowerCase().includes(lowerCaseQuery)
        );
    }

    getAllFaqs() {
        return faqRepository.findAll();
    }

    getFaqById(id) {
        return faqRepository.findById(id);
    }

    createFaq(question, answer) {
        if (!question || !answer) {
            throw new Error('Validation Failed: Question and answer are required.');
        }
        return faqRepository.save(question, answer);
    }

    updateFaq(id, question, answer) {
        const existingFaq = faqRepository.findById(id);
        if (!existingFaq) {
            throw new Error('Not Found: FAQ not found.');
        }
        if (!question || !answer) {
            throw new Error('Validation Failed: Question and answer are required for update.');
        }

        return faqRepository.update(id, { question, answer });
    }

    deleteFaq(id) {
        const success = faqRepository.delete(id);
        if (!success) {
            throw new Error('Not Found: FAQ not found for deletion.');
        }
        return true;
    }
}

module.exports = new FaqService();