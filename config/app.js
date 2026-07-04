const express = require('express');
const db = require('./db'); // ensures db.js runs

const app = express();
app.get('/', (req, res) => res.send('Server is running'));

app.listen(3000, () => console.log('🚀 Server started on port 3000'));
