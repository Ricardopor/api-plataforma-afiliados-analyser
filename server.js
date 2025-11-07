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
        message: 'API de Rastreamento Multi-Plataforma',
        status: 'online',
        endpoints: {
            webhook: '/webhook'
        }
    });
});

app.use('/webhook', webhookRoutes);

// ✅ Correto:
const HOST = '0.0.0.0';
const PORT = process.env.PORT || 3000;

app.listen(PORT, HOST, () => {
    console.log(`🚀 Servidor rodando em http://${HOST}:${PORT}`);
    console.log('📍 Webhook endpoint: /webhook');
});
