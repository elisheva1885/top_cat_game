const express = require('express');
const path = require('path');
const cors = require('cors')
const http = require('http');
require("./db/mongoConnect")
const {config} = require('./config/secret');
const usersRouter = require('./routes/userRoutes');
const app = express();
app.use(express.json())
app.use(cors({
    origin: 'https://top-cat-game-lbfe.onrender.com'
}))
app.use(express.static(path.join(__dirname,"public")))
app.use("/users", usersRouter);
const server = http.createServer(app);

let port = config.port || "3001"
server.listen(port);