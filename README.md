# Node.js Webhook Practice

A simple Node.js webhook server built with Express.

## Overview

This project implements a basic webhook endpoint that receives POST requests and logs the payload. The implementation is based on the tutorial from [Reintech](https://reintech.io/blog/how-to-use-node-js-to-create-a-webhook).

## index.js

The `index.js` file sets up an Express server with a single POST endpoint at `/webhook`. When a request is received:
- The request body is parsed as JSON using body-parser middleware
- The payload is logged to the console
- A 200 status code is returned

The server listens on port 3000 (or the port specified in the `PORT` environment variable).

## Usage

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
node index.js
```

3. Send a POST request to `http://localhost:3000/webhook`:
```bash
curl -X POST -H "Content-Type: application/json" -d '{"event": "test", "data": "example"}' http://localhost:3000/webhook
```

