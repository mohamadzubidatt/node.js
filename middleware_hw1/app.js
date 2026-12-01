//tarek bdrea
//mohamad zubidat
//Majd Yassin

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// the server must not start without its HTML files
// __dirname so the files are found no matter which folder you start node from
const usersPath = path.join(__dirname, 'users.html');
const otherPath = path.join(__dirname, 'other.html');

if (!fs.existsSync(usersPath) || !fs.existsSync(otherPath)) {
  console.error('Server not started: users.html and other.html must be in the folder');
  process.exit(1);
}

const usersHtml = fs.readFileSync(usersPath, 'utf-8');
const otherHtml = fs.readFileSync(otherPath, 'utf-8');

// middleware 1: runs for every path
app.use((req, res, next) => {
  res.type('html'); // headers go out with the first write, so set the type here
  res.write('<h1>Hello1</h1>');
  next();
});

// middleware 2: runs for every path
app.use((req, res, next) => {
  res.write('<h1>Hello2</h1>');
  next();
});

// middleware for every path that starts with /users (/users, /users/5, /users/a/b ...)
app.use('/users', (req, res) => {
  res.end(usersHtml);
});

// middleware for every other path
app.use((req, res) => {
  res.end(otherHtml);
});

app.listen(port, () => {
  console.log(`The application is running on port ${port}`);
});
