require("dotenv").config();

const http = require("http");

const PORT = process.env.PORT;
const APP_NAME = process.env.APP_NAME;

const server = http.createServer((req, res) => {
    res.end(`Welcome to ${APP_NAME}`);
});

server.listen(PORT, () => {
    console.log(`${APP_NAME} running on port ${PORT}`);
});