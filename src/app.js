//app.js
const express = require('express');
const app = express();

// middlewares
app.use(express.json());

const projectRoutes = require('./routes/project.routes');

// Routes 
app.use('/projects', projectRoutes); 

app.get('/health', (req, res) => { 
    res.json({ status: 'Ok', message: 'servidor corriendo' });
});

module.exports = app;