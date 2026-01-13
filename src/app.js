const express = require('express');
const optimizerRoutes = require('./routes/optimizer.routes');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

app.use(express.json({ limit: '1mb' }));

app.get('/healthz', (req, res) => res.json({ status: 'ok' }));

app.use('/api/v1/load-optimizer', optimizerRoutes);

app.use(errorMiddleware);

module.exports = app;
