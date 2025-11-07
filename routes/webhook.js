const express = require('express');
const router = express.Router();
const adapterRegistry = require('../adapters/index');

router.get('/', (req, res) => {
    console.log('📥 Webhook recebido (GET):', req.query);

    const conversion = adapterRegistry.processConversion(req.query);

    if (!conversion) {
        return res.status(400).json({
            success: false,
            message: 'Não foi possível processar a conversão'
        });
    }

    console.log('✅ Conversão processada:', conversion);

    return res.status(200).json({
        success: true,
        message: 'Conversão recebida com sucesso',
        data: conversion
    });
});

router.post('/', (req, res) => {
    console.log('📥 Webhook recebido (POST):', req.body);

    const conversion = adapterRegistry.processConversion(req.body);

    if (!conversion) {
        return res.status(400).json({
            success: false,
            message: 'Não foi possível processar a conversão'
        });
    }

    console.log('✅ Conversão processada:', conversion);

    return res.status(200).json({
        success: true,
        message: 'Conversão recebida com sucesso',
        data: conversion
    });
});

module.exports = router;