const express = require('express');
const faqRoutes = require('./routes/faqRoutes');
const questionRoutes = require('./routes/questionRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api/faqs', faqRoutes);
app.use('/api/questions', questionRoutes);

app.get('/', (req, res) => {
    res.send('Chào mừng đến với UniFAQ & MockTest API!');
});

app.use((req, res) => {
    res.status(404).json({ message: 'Không tìm thấy endpoint này' });
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
    console.log('Sử dụng Ctrl+C để dừng server.');
});