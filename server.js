const app = require('./app');

app.listen(8000, (err) => {
    if (err) {
        console.log({ error: err });
    }

    console.log('Server is running on port 8000');
});