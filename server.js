const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let orders = [];

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/admin.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.post('/api/order', (req, res) => {
    const { playerId, server, packageItem, price, transactionId } = req.body;
    if (!playerId || !packageItem) {
        return res.status(400).json({ success: false, message: 'សូមបំពេញព័ត៌មានឱ្យបានគ្រប់គ្រាន់!' });
    }
    const newOrder = {
        id: 'ORD-' + Date.now(),
        playerId,
        server: server || 'SG',
        packageItem,
        price,
        transactionId: transactionId || 'មិនបានបញ្ជាក់',
        status: 'រង់ចាំពិនិត្យ (Pending)',
        createdAt: new Date().toLocaleString('km-KH')
    };
    orders.unshift(newOrder);
    res.json({ success: true, order: newOrder });
});

app.get('/api/orders', (req, res) => {
    res.json(orders);
});

app.post('/api/orders/:id/status', (req, res) => {
    const order = orders.find(o => o.id === req.params.id);
    if (order) {
        order.status = req.body.status;
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
