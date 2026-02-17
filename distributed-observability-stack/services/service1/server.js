const express = require('express');
const app = express();

const PORT = 3000;

// Simple request logger middleware
app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(
            `${new Date().toISOString()} | ${req.method} ${req.originalUrl} | ${res.statusCode} | ${duration}ms`
        );
    });
    next();
});

// Health endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        service: 'service1'
    });
});

// Random error endpoint
app.get('/error', (req, res) => {
    const shouldFail = Math.random() < 0.5;

    if (shouldFail) {
        return res.status(500).json({
            error: 'Random failure occurred'
        });
    }

    res.status(200).json({
        message: 'Request succeeded'
    });
});

app.listen(PORT, () => {
    console.log(`Service1 running on port ${PORT}`);
});
