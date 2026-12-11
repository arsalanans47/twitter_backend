const express = require('express');
const connect = require('./config/database');
const app = express();

// const { TweetRepository } = require('./repository/index');
// const TweetService = require('./service/tweet-service');

app.listen(3000, async () => {
  console.log("Server is running on port 3000");
  await connect();
  console.log("Database connected successfully");
});  