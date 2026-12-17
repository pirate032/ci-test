const express = require('express');
const app = express();

app.get('/', (req, res) => {
  let msg = 'Works on my machine.';
  //const msg = 'Works on my machine.';
  //res.send(msg);
  res.send('Works on my machine.')
});

module.exports = app;
