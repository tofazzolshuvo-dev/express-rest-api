const express = require('express');
const app = express();
const taskRouter = require('./routers/taskRouter');

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        status: true,
        message: 'App is running'
    })
});

app.use('/task', taskRouter)




module.exports = app;