const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.get('/hello', (request, response) => {
    return response.send('Hello world 27.11.2026');
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});