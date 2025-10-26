class Faq {
    constructor(id, question, answer) {
        this.id = id;
        this.question = question;
        this.answer = answer;
        this.createdAt = new Date().toISOString();
        this.updatedAt = new Date().toISOString();
    }
}

module.exports = Faq;