// Express is a web framework for Node.js that allows you to create web applications and APIs.
const express = require('express');
// Body parser is a middleware that allows you to parse the body of the request.
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// When a request is received, the server will log the request body and send a 200 status code.
app.post('/webhook', (req, res) => {
    console.log('Received webhook:', req.body);
    res.sendStatus(200);
});

// The server will listen on the port specified in the PORT environment variable or 3000 if not specified.
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

app.get('/', (req, res) => {
    res.send('Hello World!');
    res.sendStatus(200);
});