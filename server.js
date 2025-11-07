require('dotenv').config();
const express = require('express');
const cors = require('cors');
const webhookRoutes = require('./routes/webhook');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.json({
        message: 'API de Rastreamento - Dr. Cash',
        status: 'online',
        endpoints: {
            webhook: '/webhook'
        }
    });
});

app.use('/webhook', webhookRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log('🚀 Servidor rodando em http://localhost:' + PORT);
    console.log('📍 Webhook endpoint: http://localhost:' + PORT + '/webhook');
});