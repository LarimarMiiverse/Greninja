const express = require('express');
const logger = require('./logger');
require('dotenv').config();

const routes = require('./routes');

const port = process.env.PORT || 3007;

const app = express();

app.use(express.static(__dirname + '/public'));

app.use(routes);

app.listen(port, async () => {
    logger.success(`Server is running on port ${port}`);
});